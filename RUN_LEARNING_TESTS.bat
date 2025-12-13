@echo off
echo MomEase Learning Corner - Test Script
echo =====================================

echo.
echo Starting MomEase Backend Server...
echo NOTE: This will run in the background. To stop it, use Task Manager
echo to end the python.exe process when you're done testing.
echo.

cd c:\Users\PALLAVI\OneDrive\Desktop\MomEase\backend
start python combined_server.py

timeout /t 5 /nobreak >nul

echo.
echo Testing Learning API Endpoints...
echo ================================
echo.

python test_learning_endpoints.py

echo.
echo =====================================
echo Test completed. Check the results above.
echo.
echo To view the Learning Corner in your browser:
echo 1. Open your web browser
echo 2. Go to http://localhost:5000/dashboard
echo 3. Click on the "Learning Corner" module
echo.
echo To stop the server, close this window and end the python.exe process
echo in Task Manager.
echo =====================================
echo.
pause