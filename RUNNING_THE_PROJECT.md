# Running the MomEase Project

## Recommended Way: Using the Local Server

The MomEase project uses relative paths that work best when served through a web server rather than opening HTML files directly in a browser.

### Option 1: Using the Provided Scripts (Windows)

1. Double-click on `start_server.bat` in the MomEase folder
2. The server will start and display a URL (usually http://localhost:8000)
3. Open your browser and go to that URL
4. Navigate to the templates folder to access the poems_stories.html file

### Option 2: Using Python Directly

1. Open Command Prompt or PowerShell
2. Navigate to the MomEase folder:
   ```
   cd C:\Users\PALLAVI\OneDrive\Desktop\MomEase
   ```
3. Run the server:
   ```
   python run_local_server.py
   ```
4. Open your browser and go to http://localhost:8000
5. Navigate to the templates folder to access the poems_stories.html file

## Alternative Method: Direct File Access

If you must open the HTML file directly:

1. In Windows File Explorer, navigate to:
   ```
   C:\Users\PALLAVI\OneDrive\Desktop\MomEase\templates
   ```
2. Right-click on `poems_stories.html`
3. Select "Open with" and choose your browser

Note: When opening files directly, some features may not work correctly due to browser security restrictions on local file access.

## Stopping the Server

To stop the local server:
- Press Ctrl+C in the command prompt/terminal window
- Or close the command prompt/terminal window

## Troubleshooting

If you encounter issues:

1. Make sure Python is installed on your system
2. Ensure the file paths are correct
3. Check that port 8000 is not being used by another application
4. Try refreshing the page in your browser