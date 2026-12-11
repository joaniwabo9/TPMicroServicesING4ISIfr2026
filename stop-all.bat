@echo off
setlocal
for %%S in (discovery-service add-service sub-service mult-service div-service composite-service gateway-service) do (
  taskkill /F /T /FI "WINDOWTITLE eq %%S*" >nul 2>&1
)
echo Stopped TP1MicroService backend services.
pause
