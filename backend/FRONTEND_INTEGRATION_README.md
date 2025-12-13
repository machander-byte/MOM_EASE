# MomEase Frontend-Backend Integration

This document explains the integration between the frontend routine page and the backend APIs.

## Changes Made

### 1. Backend Server
- Created a combined Flask server that serves both the frontend files and provides API endpoints
- Integrated AI engine for generating personalized routine suggestions
- Implemented routine management APIs for storing and retrieving user routines

### 2. Frontend Integration
- Modified `templates/routine.html` to fetch data from backend APIs
- Added JavaScript code to dynamically update the page with AI-generated suggestions
- Implemented backend connection status indicator
- Added visual indicators for AI-powered content

### 3. API Endpoints

#### Health Check
- `GET /api/health` - Check if the server is running

#### Routine Management
- `GET /api/routine/<user_id>` - Get a user's personalized routine
- `POST /api/routine` - Create/update a user's routine
- `PUT /api/routine/<user_id>` - Update a user's routine
- `DELETE /api/routine/<user_id>` - Delete a user's routine

#### Task Management
- `GET /api/tasks/<user_id>` - Get all tasks for a user
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/<task_id>` - Update a task
- `DELETE /api/tasks/<task_id>` - Delete a task

#### Reminder Management
- `GET /api/reminders/<user_id>` - Get all reminders for a user
- `POST /api/reminders` - Create a new reminder
- `PUT /api/reminders/<reminder_id>` - Update a reminder
- `DELETE /api/reminders/<reminder_id>` - Delete a reminder

#### AI Integration
- `GET /api/ai/morning-routine?age=<age>` - Get morning routine suggestions
- `GET /api/ai/study-time?age=<age>` - Get study time suggestions
- `GET /api/ai/sleep-schedule?age=<age>` - Get sleep schedule suggestions
- `GET /api/ai/parenting-tip?age=<age>&category=<category>` - Get parenting tips

## How It Works

1. When the routine page loads, it first checks if the backend is available
2. If the backend is available, it fetches the user's personalized routine
3. If the user has no personalized routine, it fetches AI-generated suggestions
4. The page dynamically updates to show either the personalized routine or AI suggestions
5. Users can see a visual indicator showing when AI suggestions are being used

## Testing

To test the integration:

1. Start the combined server:
   ```
   cd backend
   python combined_server.py
   ```

2. Open your browser and navigate to:
   ```
   http://localhost:5000/routine
   ```

3. You should see:
   - A backend connection status indicator
   - AI-powered suggestions in the tasks list
   - An AI badge in the hero section when AI suggestions are used

## File Structure

```
MomEase/
├── backend/
│   ├── combined_server.py     # Main server file
│   ├── ai_engine.py           # AI engine implementation
│   ├── test_frontend_integration.py  # Integration test script
│   └── FRONTEND_INTEGRATION_README.md  # This file
├── templates/
│   └── routine.html           # Modified frontend file
└── ...
```

## Troubleshooting

If you don't see the backend integration working:

1. Make sure the combined server is running:
   ```
   python combined_server.py
   ```

2. Check that you're accessing the page through the server:
   ```
   http://localhost:5000/routine  # Correct
   file:///path/to/routine.html   # Incorrect
   ```

3. Check the browser's developer console for any JavaScript errors

4. Verify the backend is responding:
   ```
   curl http://localhost:5000/api/health
   ```