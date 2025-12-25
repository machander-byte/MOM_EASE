# MomEase - Smart Kids & Home Management Portal
link of the portal https://mom-ease-gilt.vercel.app/

A multilingual (Hindi + English + Telugu) portal designed specially for moms to manage kids' daily schedules, learning, and family activities.

## Project Structure

```
MomEase/
├── templates/
│   ├── base.html          # Base template with navigation
│   ├── home.html          # Homepage
│   ├── dashboard.html     # User dashboard
│   ├── routine.html       # Kids Daily Routine module
│   ├── poems_stories.html # AI Poems & Stories module
│   ├── learning.html      # Learning Corner module
│   ├── parenting.html     # Parenting Zone module
│   ├── family.html        # Family Management module
│   ├── safety.html        # Safety & SOS module
│   ├── features.html      # Comprehensive features overview
│   ├── design.html        # UI/UX design showcase
│   ├── demo_language.html # Language switching demo
│   ├── voice_demo.html    # Voice command simulation
│   ├── ai_demo.html       # AI features demonstration
│   ├── calendar.html      # Family calendar and event planning
│   ├── health.html        # Family health and wellness tracker
│   ├── budget.html        # Family budget and finance management
│   ├── notes.html         # Notes and reminders
│   ├── sessions.html      # Learning sessions tracker
│   ├── inbox.html         # Messaging and communications
│   └── navigation_test.html # Navigation testing page
├── static/
│   ├── css/
│   │   ├── style.css      # Custom styles
│   │   └── responsive.css # Responsive design
│   ├── js/
│   │   └── main.js        # Custom JavaScript
│   └── images/
├── index.html             # Main entry point
├── README.md              # Project overview
└── PROJECT_SUMMARY.md     # Detailed documentation
```

## Features

### 1. Kids Daily Routine & Tasks
- Morning routine tracker
- Study/homework tracker
- Water intake monitor
- Exercise/yoga scheduler
- Sleep schedule manager
- Rewards & stars system
- Behaviour tracking
- Notifications to mom's phone

### 2. AI Poems & Rhymes Generator
- Fun poems in multiple languages
- Moral poems for character building
- Rhyming poems for language development
- Festival-specific poems (Diwali, Sankranti, etc.)
- Regional poems (Bathukamma, etc.)
- Download as PDF, Audio, Image poster

### 3. AI Story Generator
- Personalized stories with child's name
- Age-appropriate content
- Fairy tale, animal, and moral stories
- Bedtime mode for sleep stories
- Multi-language reading support
- Autoplay audio with background music

### 4. Learning Corner
- **Comprehensive Categories**: Alphabet, numbers, shapes, colors, animals, Indian culture, festivals, and moral values
- **Interactive Lessons**: Featured lessons with difficulty levels, duration, and age group recommendations
- **Video Lessons**: Educational videos with play functionality, duration, and view counts
- **Flash Cards**: Interactive flash card sets with category organization and new card indicators
- **Progress Tracking**: Visual progress bars, completion statistics, and percentage indicators
- **Detailed Category Views**: Modal-based detailed information for each learning category
- **API Integration**: Dynamic content loading from backend API endpoints
- **Responsive Design**: Mobile-friendly layout with tablet and desktop optimizations

### 5. Parenting Zone for Mothers
- Expert parenting tips
- Health and nutrition advice
- Vaccination reminders
- Kid-friendly recipes
- Home remedies guide
- Growth tracking charts
- Mom community groups

### 6. Family Management Tools
- Grocery list organizer
- Budget tracker
- Weekly meal planner
- Calendar and reminders
- Event planner (birthdays, school events)
- Notes and to-do lists

### 7. Safety Alerts & SOS
- Emergency contact buttons
- Doctor directory
- Hospital locator
- Quick dial for fire, police, ambulance

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript, Bootstrap 5
- **Icons**: Font Awesome 6
- **Charts**: Chart.js
- **Templates**: Django Template Language (can be adapted to any backend)

## Multilingual Support

- English
- Hindi (हिंदी)
- Telugu (తెలుగు)

## Getting Started

1. Clone the repository
2. Open `index.html` in your browser to view the main page
3. Navigate through the different modules using the menu
4. For detailed instructions, see [GETTING_STARTED.md](GETTING_STARTED.md)

## Customization

To customize the templates for your specific needs:

1. Modify the HTML files in the `templates/` directory
2. Update styles in `static/css/style.css`
3. Add interactivity in `static/js/main.js`

## Backend Services

This project now includes a complete backend implementation with:

- **Node.js + Express API** for user authentication and profile management
- **Python AI Engine** for content generation and parenting assistance
- **JWT-based security** for protected routes
- **Responsive API endpoints** for frontend integration
- **Learning Content API** for delivering educational content to the Learning Corner
- **Category Detail API** for providing detailed information about learning categories

To start the backend services:

1. Navigate to the `backend` directory
2. Install Node.js dependencies: `npm install`
3. Start the Node.js server: `npm start`
4. In another terminal, install Python dependencies: `pip install -r requirements.txt`
5. Start the Python AI engine: `python ai_api.py`

The backend will be available at:
- Node.js API: http://localhost:3000/api
- Python AI API: http://localhost:5000/api

## Future Enhancements

- Mobile app development with Flutter
- Advanced AI features using Gemini/OpenAI APIs
- Voice command implementation
- Offline support enhancements

## Project Files

For a complete list of all files and their purposes, see [PROJECT_FILE_SUMMARY.md](PROJECT_FILE_SUMMARY.md).

## Project Completion

For a summary of all completed features and accomplishments, see [PROJECT_COMPLETION_SUMMARY.md](PROJECT_COMPLETION_SUMMARY.md).

## Navigation Guide

For help navigating the project, see [NAVIGATION_GUIDE.md](NAVIGATION_GUIDE.md).

## Comprehensive Overview

For a complete project overview, see [MOM_EASE_PROJECT_OVERVIEW.md](MOM_EASE_PROJECT_OVERVIEW.md).

## React Implementation

For a React-based implementation of the MomEase project, see:
- [react_demo.html](react_demo.html) - React demonstration with component-based architecture
- [react_dashboard.html](react_dashboard.html) - Clean React dashboard with Tailwind CSS (Next.js style)
- [REACT_IMPLEMENTATION_SUMMARY.md](REACT_IMPLEMENTATION_SUMMARY.md) - Detailed information about the React implementation

## Troubleshooting

If you're having issues viewing the website, see:
- [TROUBLESHOOTING_GUIDE.md](TROUBLESHOOTING_GUIDE.md) - Comprehensive guide to fixing common issues
- [link_test.html](link_test.html) - Quick test page to verify all links work
- [home_standalone.html](home_standalone.html) - Standalone home page that works without Django
- [dashboard_standalone.html](dashboard_standalone.html) - Standalone dashboard page that works without Django

## License

This project is designed for educational and personal use. Feel free to modify and extend it according to your needs.
