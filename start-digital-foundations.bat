@echo off
setlocal EnableExtensions
title Digital Foundations Launcher

rem Always run from the folder containing this batch file
set "DF_DIR=%~dp0"
set "DF_BAT=%~f0"
cd /d "%DF_DIR%" || (
  echo Could not enter project folder: "%DF_DIR%"
  pause
  exit /b 1
)

if /i "%~1"=="--help" goto :Help
if /i "%~1"=="-h" goto :Help
if /i "%~1"=="--shortcut-only" goto :ShortcutOnly

echo.
echo =====================================================
echo   Digital Foundations - Local Launcher
echo =====================================================
echo.

if /i not "%~1"=="--no-shortcut" call :CreateShortcut

where npm >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js / npm was not found on PATH.
  echo         Install Node.js LTS from https://nodejs.org/ and run this file again.
  echo.
  pause
  exit /b 1
)

if not exist "%DF_DIR%node_modules" (
  echo Installing dependencies for the first time. Please wait...
  echo.
  call npm install
  if errorlevel 1 (
    echo [ERROR] npm install failed. Check your internet connection and try again.
    echo.
    pause
    exit /b 1
  )
)

echo Starting Digital Foundations...
echo The app will open in your browser at http://localhost:5173
echo Keep this window open while you use the app. Press Ctrl+C to stop it.
echo.
call npm run dev -- --open
set "DF_EXIT=%ERRORLEVEL%"
if not "%DF_EXIT%"=="0" (
  echo.
  echo [ERROR] The app exited with code %DF_EXIT%.
  pause
)
exit /b %DF_EXIT%

:CreateShortcut
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ErrorActionPreference='Stop'; $ws=New-Object -ComObject WScript.Shell; $p=Join-Path ([Environment]::GetFolderPath('Desktop')) 'Digital Foundations.lnk'; $lnk=$ws.CreateShortcut($p); $lnk.TargetPath=$env:DF_BAT; $lnk.WorkingDirectory=$env:DF_DIR; $lnk.Description='Start Digital Foundations (local digital literacy app)'; $lnk.IconLocation=$env:SystemRoot + '\System32\shell32.dll,13'; $lnk.Save(); Write-Host ('Desktop shortcut ready: ' + $p)"
if errorlevel 1 (
  echo [WARNING] Could not create the desktop shortcut automatically.
)
echo.
goto :eof

:ShortcutOnly
call :CreateShortcut
pause
exit /b 0

:Help
echo Digital Foundations Launcher
echo.
echo Usage: start-digital-foundations.bat [option]
echo.
echo   (no option)       Create/update desktop shortcut, then start the app
echo   --shortcut-only   Only create/update the desktop shortcut
echo   --no-shortcut     Start the app without creating a shortcut
echo   --help            Show this help
echo.
pause
exit /b 0
