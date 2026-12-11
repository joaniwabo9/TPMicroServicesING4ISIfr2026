@echo off
setlocal
set JAVA_HOME=C:\Users\STI\.jdks\ms-17.0.20.1
set PATH=%JAVA_HOME%\bin;%PATH%
set JAVA_TOOL_OPTIONS=-Xmx256m -XX:MaxMetaspaceSize=128m
cd /d C:\Users\STI\Desktop\TP1MicroService

echo Starting discovery-service...
start "discovery-service" cmd /k "cd /d C:\Users\STI\Desktop\TP1MicroService\discovery-service && mvn spring-boot:run"
echo Waiting for Eureka (15s)...
timeout /t 15 /nobreak >nul

echo Starting add-service...
start "add-service" cmd /k "cd /d C:\Users\STI\Desktop\TP1MicroService\add-service && mvn spring-boot:run"
echo Starting sub-service...
start "sub-service" cmd /k "cd /d C:\Users\STI\Desktop\TP1MicroService\sub-service && mvn spring-boot:run"
echo Starting mult-service...
start "mult-service" cmd /k "cd /d C:\Users\STI\Desktop\TP1MicroService\mult-service && mvn spring-boot:run"
echo Starting div-service...
start "div-service" cmd /k "cd /d C:\Users\STI\Desktop\TP1MicroService\div-service && mvn spring-boot:run"
echo Starting composite-service...
start "composite-service" cmd /k "cd /d C:\Users\STI\Desktop\TP1MicroService\composite-service && mvn spring-boot:run"
echo Starting gateway-service...
start "gateway-service" cmd /k "cd /d C:\Users\STI\Desktop\TP1MicroService\gateway-service && mvn spring-boot:run"

echo.
echo All backend services are starting in separate windows.
echo Wait about 30 more seconds, then open http://localhost:8080
pause
