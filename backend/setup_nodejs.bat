@echo off
echo Installing Node.js for MomEase backend...
echo.

REM Check if Node.js is already installed
node --version >nul 2>&1
if %errorlevel% == 0 (
    echo Node.js is already installed.
    node --version
    goto install_packages
)

echo Node.js is not installed. Please download and install it from:
echo https://nodejs.org/
echo.
echo After installing Node.js, run this script again.
pause
exit /b

:install_packages
echo.
echo Installing Node.js packages...
npm install
echo.
echo Node.js setup complete!
pause