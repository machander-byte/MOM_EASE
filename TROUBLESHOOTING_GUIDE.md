# MomEase Website Troubleshooting Guide

## Common Issues and Solutions

### 1. **Website Not Displaying at All**

**Problem**: You see a blank page or "file not found" error.

**Solutions**:
- Make sure you're opening the files directly in your browser (not in a text editor)
- Double-click on `index.html` in the MomEase folder to open it in your default browser
- If that doesn't work, right-click on `index.html` → "Open with" → Choose your browser (Chrome, Firefox, Edge)

### 2. **Styling Not Loading (Plain HTML)**

**Problem**: You see the content but without colors, fonts, or layout.

**Solutions**:
- Make sure you have an active internet connection (Bootstrap and Font Awesome are loaded from CDNs)
- Try refreshing the page (Ctrl+F5)
- Try opening in a different browser
- Check if your browser is blocking external content (check browser security settings)

### 3. **Navigation Links Not Working**

**Problem**: Clicking on links like "Enter Portal" or navigation items doesn't take you to the next page.

**Solutions**:
- Make sure all files are in the correct folders:
  - `index.html` should be in the main MomEase folder
  - All template files should be in the `templates` folder
- Try the link test page: Open `link_test.html` to verify all links work
- Make sure you're not opening files from a restricted location (some browsers block local file access)

### 4. **Pages Look Incomplete or Broken**

**Problem**: Pages load but content is missing or looks wrong.

**Solutions**:
- Check that all template files exist in the `templates` folder
- Run the verification script: `python verify_project.py` to check for missing files
- Make sure you haven't moved or renamed any files

## How to Properly View the Website

### Method 1: Direct File Opening (Recommended)
1. Navigate to `C:\Users\PALLAVI\OneDrive\Desktop\MomEase`
2. Double-click on `index.html`
3. This should open your default browser with the MomEase homepage
4. Click "Get Started" or "Enter Portal" to access the main application

### Method 2: Using Link Test Page
1. Navigate to `C:\Users\PALLAVI\OneDrive\Desktop\MomEase`
2. Double-click on `link_test.html`
3. Use the buttons to navigate to different pages

### Method 3: Using React Demo
1. Navigate to `C:\Users\PALLAVI\OneDrive\Desktop\MomEase`
2. Double-click on `react_demo.html`
3. This shows a React-based implementation of the application

## Browser-Specific Issues

### Google Chrome
- If you see security warnings, try typing `thisisnotmalware` in the warning page
- Or try opening in Firefox or Edge instead

### Microsoft Edge
- Should work without issues for local files
- Make sure you're using the latest version

### Firefox
- Generally good support for local HTML files
- May show warnings about local file access, which you can safely ignore

## Network and Security Issues

### No Internet Connection
- The website uses CDN links for Bootstrap and Font Awesome
- Without internet, styling will be minimal but content should still display
- For full styling, connect to the internet and refresh the page

### Browser Security Settings
- Some browsers block local file access for security
- Try adding the site as an exception or use a different browser
- For development, you might want to use a local server (see Advanced Setup below)

## Advanced Setup (Optional)

If you continue to have issues with local file access, you can set up a simple local server:

### Using Python (if installed):
1. Open Command Prompt
2. Navigate to the MomEase folder:
   ```
   cd C:\Users\PALLAVI\OneDrive\Desktop\MomEase
   ```
3. Start a simple server:
   ```
   python -m http.server 8000
   ```
4. Open your browser and go to `http://localhost:8000`

### Using Node.js (if installed):
1. Install live-server globally:
   ```
   npm install -g live-server
   ```
2. Navigate to the MomEase folder
3. Start the server:
   ```
   live-server
   ```

## File Structure Verification

Make sure your folder structure looks like this:
```
MomEase/
├── index.html
├── README.md
├── link_test.html
├── react_demo.html
├── templates/
│   ├── home.html
│   ├── dashboard.html
│   ├── routine.html
│   ├── poems_stories.html
│   └── ... (other template files)
├── static/
│   ├── css/
│   └── js/
└── ... (other documentation files)
```

## Still Having Issues?

If you're still unable to view the website:

1. Run the verification script to check for missing files:
   ```
   python C:\Users\PALLAVI\OneDrive\Desktop\MomEase\verify_project.py
   ```

2. Check the Windows Event Viewer for any system issues

3. Try moving the MomEase folder to a different location like `C:\MomEase` (sometimes OneDrive can cause issues)

4. Contact support with:
   - Your browser version
   - Exact error messages you're seeing
   - Screenshots if possible

## Quick Access Links

To quickly access different parts of the application:

- Main Homepage: `index.html`
- Application Portal: `templates/home.html`
- Dashboard: `templates/dashboard.html`
- Daily Routine: `templates/routine.html`
- React Demo: `react_demo.html`
- Link Test: `link_test.html`

Try these solutions in order, and you should be able to view the MomEase website properly.