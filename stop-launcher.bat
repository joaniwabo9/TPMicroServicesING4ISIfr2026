@echo off
setlocal
taskkill /F /T /FI "WINDOWTITLE eq launcher-service*" >nul 2>&1
echo Stopped launcher service.
pause
