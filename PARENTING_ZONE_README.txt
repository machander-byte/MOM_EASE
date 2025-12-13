MomEase Parenting Zone - Setup and Usage Guide
============================================

Features:
- AI-powered parenting advice and suggestions
- Vaccination tracker and reminders
- Kid-friendly recipes
- Growth tracking charts
- Milestone tracker

Setup Instructions:
1. Double-click START_PARENTING_ZONE.bat to start the backend services
2. Wait for both Python AI Engine and Node.js Server to start
3. Open your browser and go to:
   file:///C:/Users/PALLAVI/OneDrive/Desktop/MomEase/templates/parenting_standalone.html

Using the AI Parenting Assistant:
1. Type your parenting question in the text area
2. Select your child's age from the dropdown
3. Click "Get Advice" to receive AI-generated suggestions
4. For vaccination tips, click "Get Vaccination Advice"

Examples of questions to ask:
- "My child is not eating properly, what to do?"
- "How to handle bedtime resistance?"
- "What are good activities for a 4-year-old?"
- "How to deal with tantrums?"

Technical Details:
- The backend uses Python Flask for AI services
- Frontend is pure HTML/CSS/JavaScript (works offline)
- AI engine provides personalized suggestions based on child's age
- All data is processed locally (no internet required after initial setup)

Troubleshooting:
- If AI suggestions don't appear, ensure both backend services are running
- Check that ports 3000 (Node.js) and 5000 (Python) are available
- For Windows Firewall warnings, allow access for both services

Note: The current implementation simulates AI responses in the file-based portal.
For full AI integration, run the backend services as described above.