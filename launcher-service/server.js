const http = require('http');
const { spawn, execSync } = require('child_process');
const path = require('path');

const PORT = 9000;
const JAVA_HOME = 'C:\\Users\\STI\\.jdks\\ms-17.0.20.1';
const PROJECT_ROOT = 'C:\\Users\\STI\\Desktop\\TP1MicroService';

const SERVICES = [
  'discovery-service',
  'add-service',
  'sub-service',
  'mult-service',
  'div-service',
  'composite-service',
  'gateway-service'
];

const state = {}; // name -> { pid }

function isAlive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (e) {
    return false;
  }
}

function modulePath(name) {
  return path.join(PROJECT_ROOT, name);
}

function startOne(name) {
  return new Promise((resolve) => {
    if (state[name] && isAlive(state[name].pid)) {
      resolve({ name, alreadyRunning: true, pid: state[name].pid });
      return;
    }
    const child = spawn('mvn', ['spring-boot:run'], {
      cwd: modulePath(name),
      env: {
        ...process.env,
        JAVA_HOME: JAVA_HOME,
        JAVA_TOOL_OPTIONS: '-Xmx256m -XX:MaxMetaspaceSize=128m',
        PATH: JAVA_HOME + '\\bin;' + (process.env.PATH || '')
      },
      detached: true,
      stdio: 'ignore',
      shell: true
    });
    child.unref();
    state[name] = { pid: child.pid };
    resolve({ name, started: true, pid: child.pid });
  });
}

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function startAll() {
  if (!state['discovery-service'] || !isAlive(state['discovery-service'].pid)) {
    await startOne('discovery-service');
    await delay(15000);
  }
  for (const name of SERVICES) {
    if (name === 'discovery-service') continue;
    if (!state[name] || !isAlive(state[name].pid)) {
      await startOne(name);
      await delay(2000);
    }
  }
  return status();
}

function stopOne(name) {
  const entry = state[name];
  if (!entry) return { name, wasRunning: false };
  try {
    execSync('taskkill /F /T /PID ' + entry.pid, { stdio: 'ignore' });
  } catch (e) {
    // process may already be gone
  }
  delete state[name];
  return { name, stopped: true };
}

function stopAll() {
  for (const name of SERVICES) {
    stopOne(name);
  }
  return status();
}

function status() {
  const services = {};
  for (const name of SERVICES) {
    const entry = state[name];
    const running = !!entry && isAlive(entry.pid);
    if (entry && !running) delete state[name];
    services[name] = { running, pid: running ? entry.pid : null };
  }
  return { services };
}

function send(res, code, data) {
  res.writeHead(code, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    send(res, 204, {});
    return;
  }
  const url = req.url.split('?')[0];
  if (url === '/status' && req.method === 'GET') {
    send(res, 200, status());
    return;
  }
  if (url === '/start' && req.method === 'POST') {
    const result = await startAll();
    send(res, 200, { message: 'started', ...result });
    return;
  }
  if (url === '/stop' && req.method === 'POST') {
    const result = stopAll();
    send(res, 200, { message: 'stopped', ...result });
    return;
  }
  const m = url.match(/^\/start\/(.+)$/);
  if (m && req.method === 'POST') {
    const name = decodeURIComponent(m[1]);
    if (!SERVICES.includes(name)) { send(res, 404, { error: 'unknown service' }); return; }
    const r = await startOne(name);
    send(res, 200, r);
    return;
  }
  const m2 = url.match(/^\/stop\/(.+)$/);
  if (m2 && req.method === 'POST') {
    const name = decodeURIComponent(m2[1]);
    if (!SERVICES.includes(name)) { send(res, 404, { error: 'unknown service' }); return; }
    const r = stopOne(name);
    send(res, 200, r);
    return;
  }
  send(res, 404, { error: 'not found' });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log('Launcher service listening on http://127.0.0.1:' + PORT);
});
