@echo off
echo Starting MomEase Parenting Zone Services...
echo ======================================

cd /d "C:\Users\PALLAVI\OneDrive\Desktop\MomEase\backend"

echo Starting Python AI Engine...
start "Python AI Engine" cmd /k "python ai_api.py"

timeout /t 5 /nobreak >nul

echo Starting Node.js Server...
start "Node.js Server" cmd /k "npm start"

echo.
echo Services started successfully!
echo.
echo To access the Parenting Zone:
echo 1. Open your browser
echo 2. Go to: file:///C:/Users/PALLAVI/OneDrive/Desktop/MomEase/templates/parenting_standalone.html
echo.
echo Press any key to exit...
pause >nul