# MomEase Backend Services

This directory contains the backend services for the MomEase application, including both Node.js Express server and Python AI engine.

## Architecture

- **Node.js Express Server** (Port 3000): Handles main application APIs, user authentication, and routine management
- **Python AI Engine** (Port 5000): Provides AI-powered features for parenting advice, content generation, and routine suggestions

## Prerequisites

1. **Python 3.7+** - For the AI engine
2. **Node.js 14+** - For the Express server (optional for AI-only features)

## Setup Instructions

### Python AI Engine Setup

1. Install required Python packages:
   ```bash
   pip install -r requirements.txt
   ```

2. Start the Python AI API server:
   ```bash
   python ai_api.py
   ```

3. The server will start on `http://localhost:5000`

### Node.js Express Server Setup

1. Install Node.js from https://nodejs.org/

2. Install Node.js dependencies:
   ```bash
   npm install
   ```

3. Start the Express server:
   ```bash
   node server.js
   ```

4. The server will start on `http://localhost:3000`

## API Endpoints

### Python AI Engine (Port 5000)

#### Health Check
- `GET /api/health` - Check if the service is running

#### Parenting Advice
- `GET /api/parenting-tip?age=<child_age>&category=<category>` - Get parenting tips
- `GET /api/morning-routine?age=<child_age>` - Get morning routine suggestions
- `GET /api/study-time?age=<child_age>` - Get study time suggestions
- `GET /api/sleep-suggestions?age=<child_age>` - Get sleep schedule suggestions

#### Content Generation
- `POST /api/poem` - Generate personalized poems
- `POST /api/story` - Generate personalized stories

### Node.js Express Server (Port 3000)

#### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - User login

#### User Management
- `GET /api/profile/:userId` - Get user profile
- `PUT /api/profile/:userId` - Update user profile

#### Routine Management
- `GET /api/routine` - Get user's routine
- `PUT /api/routine` - Update user's routine
- `GET /api/tasks` - Get user's tasks
- `POST /api/tasks` - Add new task
- `PUT /api/tasks/:taskId` - Update task
- `DELETE /api/tasks/:taskId` - Delete task
- `GET /api/reminders` - Get user's reminders
- `POST /api/reminders` - Add new reminder
- `PUT /api/reminders/:reminderId` - Update reminder
- `DELETE /api/reminders/:reminderId` - Delete reminder

#### AI Integration
- `POST /api/ai/morning-routine` - Get morning routine suggestions from AI
- `POST /api/ai/study-time` - Get study time suggestions from AI
- `POST /api/ai/sleep-schedule` - Get sleep schedule suggestions from AI

## Testing

Run the test script to verify the Python AI API:
```bash
python test_ai_api.py
```

## Notes

- The Python AI engine can run independently for AI features
- The Node.js server integrates with the Python AI engine for enhanced functionality
- Both services can be started simultaneously using the `start_servers.js` script (requires Node.js)