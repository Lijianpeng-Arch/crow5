@echo off
chcp 65001 >nul
title Crow5 Stop

echo.
echo Stopping Crow5 services ...
echo.

:: 杀 node 进程（即后端）
taskkill /f /im node.exe /t 2>nul
if %errorlevel% equ 0 (
  echo [OK] Backend process stopped
) else (
  echo [INFO] No running backend process
)

echo.
echo Done.
timeout /t 2 /nobreak >nul
exit /b 0
