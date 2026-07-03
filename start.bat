@echo off
chcp 65001 >nul
title Crow5 数字人终端

echo.
echo ====================================
echo   Crow5 数字人终端 v2.0
echo   一键启动
echo ====================================
echo.

set ROOT=%~dp0
set BACKEND=%ROOT%project\backend

:: === 检查 Node.js（可选，后端用） ===
set HAS_NODE=0
where node >nul 2>&1
if %errorlevel% equ 0 set HAS_NODE=1

if %HAS_NODE% equ 1 (
  for /f "tokens=1 delims=." %%a in ('node -v') do set NODE_VER=%%a
  if %NODE_VER% lss 18 set HAS_NODE=0
)

:: === 立即打开前端页面 ===
echo [1/3] 正在打开前端页面 ...
start "" "%ROOT%prototype\index.html"
echo       完成！
echo.

:: === 启动后端（如果 Node.js 可用） ===
if %HAS_NODE% equ 0 (
  echo [2/3] 未检测到 Node.js，跳过后端启动。
  echo       前端可独立运行（纯前端模式，回复为模拟）。
  echo.
  echo ====================================
  echo   就绪 - 纯前端模式
  echo ====================================
  echo.
  echo   可用功能：
  echo     - 聊天（模拟回复）
  echo     - 情绪切换（6种）
  echo   需后端支持的功能（环境变量已有 Key）：
  echo     - 真实 LLM 对话
  echo     - AI 头像生成
  echo.
  echo   要启用完整功能：
  echo     1. 安装 Node.js 18+
  echo     2. 再次运行 start.bat
  echo.
  pause
  exit /b 0
)

echo [2/3] 检测到 Node.js，准备后端 ...
cd /d %BACKEND%

if not exist .env (
  copy .env.example .env >nul
  echo       已从模板创建 .env
)

if not exist node_modules (
  echo       首次启动，正在安装依赖（1-3分钟）...
  call npm install >nul 2>&1
  if %errorlevel% neq 0 (
    echo       [警告] npm install 失败，前端仍可独立使用
    pause
    exit /b 0
  )
)

:: 杀掉旧的后端进程
taskkill /f /im node.exe /t >nul 2>&1
timeout /t 1 /nobreak >nul

:: 启动后端（隐藏窗口）
echo [3/3] 后端服务启动中（端口 2001）...
start /min "Crow5-Backend" cmd /c "node server.js"

:: 等待后端就绪（最多 10 秒）
set /a COUNT=0
:WAIT_LOOP
set /a COUNT+=1
timeout /t 1 /nobreak >nul
curl -s http://localhost:2001/api/health >nul 2>&1
if %errorlevel% equ 0 goto READY
if %COUNT% geq 10 goto TIMEOUT
goto WAIT_LOOP

:READY
echo       后端就绪！
echo.
echo ====================================
echo   全部就绪！
echo ====================================
echo.
echo   前端页面:  已打开浏览器
echo   后端接口:  http://localhost:2001
echo   环境变量:  编辑 project\backend\.env
echo.
echo   前端会自动检测后端状态，在线时启用真实 LLM。
echo.
pause
exit /b 0

:TIMEOUT
echo       [警告] 后端未响应，前端仍可独立使用
echo.
echo ====================================
echo   前端就绪 - 后端跳过
echo ====================================
echo.
echo   后端可能有问题，请手动检查：
echo     cd project\backend && node server.js
echo.
pause
exit /b 0
