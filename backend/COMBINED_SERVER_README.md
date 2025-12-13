# MomEase Combined Server

This is a unified backend server for MomEase that combines both the AI engine and routine management APIs in a single Flask application. This eliminates the need for Node.js and provides a simpler, Python-only solution.

## Features

### Authentication & User Management
- User registration and login
- Profile management

### Routine Management
- Morning routine suggestions (AI-powered)
- Study time recommendations (AI-powered)
- Sleep schedule advice (AI-powered)
- Personal routine tracking
- Task management
- Reminder system

### Content Generation
- Personalized poems for children
- Custom stories for children
- Parenting tips and advice

## Prerequisites

- Python 3.7+

## Setup Instructions

1. Install required Python packages:
   ```bash
   pip install flask flask-cors
   ```

2. Start the combined server:
   ```bash
   python combined_server.py
   ```

3. The server will start on `http://localhost:5000`

## API Endpoints

### Health Check
- `GET /api/health` - Check if the service is running

### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - User login

### User Management
- `GET /api/profile/<user_id>` - Get user profile
- `PUT /api/profile/<user_id>` - Update user profile

### Routine Management
- `GET /api/routine/<user_id>` - Get user's routine
- `PUT /api/routine/<user_id>` - Update user's routine
- `GET /api/tasks/<user_id>` - Get user's tasks
- `POST /api/tasks/<user_id>` - Add new task
- `PUT /api/tasks/<user_id>/<task_id>` - Update task
- `DELETE /api/tasks/<user_id>/<task_id>` - Delete task
- `GET /api/reminders/<user_id>` - Get user's reminders
- `POST /api/reminders/<user_id>` - Add new reminder
- `PUT /api/reminders/<user_id>/<reminder_id>` - Update reminder
- `DELETE /api/reminders/<user_id>/<reminder_id>` - Delete reminder

### AI Integration
- `GET /api/ai/morning-routine?age=<child_age>` - Get morning routine suggestions
- `GET /api/ai/study-time?age=<child_age>` - Get study time suggestions
- `GET /api/ai/sleep-schedule?age=<child_age>` - Get sleep schedule suggestions
- `POST /api/ai/poem` - Generate personalized poems
- `POST /api/ai/story` - Generate personalized stories

## Frontend Access

- Main page: `http://localhost:5000/`
- Routine page: `http://localhost:5000/routine`
- Poems & Stories page: `http://localhost:5000/poems_stories`

## Testing

Run the test script to verify all functionality:
```bash
python test_combined_server.py
```

## Notes

- This combined server replaces the need for both Node.js and separate Python AI API
- All data is stored in memory (will be lost when server restarts)
- For production use, you would need to add a database and proper authentication