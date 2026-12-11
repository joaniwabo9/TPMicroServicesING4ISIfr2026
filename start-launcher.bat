@echo off
setlocal
cd /d C:\Users\STI\Desktop\TP1MicroService\launcher-service
start "launcher-service" cmd /k "node server.js"
echo Launcher service starting on http://localhost:9000
pause
