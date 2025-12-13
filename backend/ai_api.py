"""
Flask API for MomEase AI Engine
This module exposes the Python AI engine as a RESTful API for the Node.js backend.
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import sys
import os

# Add parent directory to path to import ai_engine
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from ai_engine import MomEaseAIEngine

app = Flask(__name__)
CORS(app)

# Initialize AI engine
ai_engine = MomEaseAIEngine()

@app.route('/')
def home():
    """Health check endpoint"""
    return jsonify({
        "status": "success",
        "message": "MomEase AI Engine API is running",
        "timestamp": __import__('datetime').datetime.now().isoformat()
    })

@app.route('/api/poem', methods=['POST'])
def generate_poem():
    """Generate a personalized poem"""
    try:
        data = request.get_json()
        
        # Extract parameters
        child_name = data.get('childName', 'Little One')
        age = data.get('age', 5)
        theme = data.get('theme')
        language = data.get('language', 'English')
        
        # Validate age
        if not isinstance(age, int) or age < 0 or age > 12:
            return jsonify({
                "status": "error",
                "message": "Age must be an integer between 0 and 12"
            }), 400
        
        # Generate poem
        poem = ai_engine.generate_poem(child_name, age, theme, language)
        
        return jsonify({
            "status": "success",
            "data": poem
        })
        
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": f"Error generating poem: {str(e)}"
        }), 500

@app.route('/api/story', methods=['POST'])
def generate_story():
    """Generate a personalized story"""
    try:
        data = request.get_json()
        
        # Extract parameters
        child_name = data.get('childName', 'Little One')
        age = data.get('age', 5)
        theme = data.get('theme')
        language = data.get('language', 'English')
        
        # Validate age
        if not isinstance(age, int) or age < 0 or age > 12:
            return jsonify({
                "status": "error",
                "message": "Age must be an integer between 0 and 12"
            }), 400
        
        # Generate story
        story = ai_engine.generate_story(child_name, age, theme, language)
        
        return jsonify({
            "status": "success",
            "data": story
        })
        
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": f"Error generating story: {str(e)}"
        }), 500

@app.route('/api/parenting-tip', methods=['GET'])
def get_parenting_tip():
    """Get a parenting tip"""
    try:
        # Extract query parameters
        child_age = request.args.get('age', 5, type=int)
        category = request.args.get('category', 'general')
        
        # Validate age
        if child_age < 0 or child_age > 12:
            return jsonify({
                "status": "error",
                "message": "Age must be between 0 and 12"
            }), 400
        
        # Get parenting tip
        tip = ai_engine.get_parenting_tip(child_age, category)
        
        return jsonify({
            "status": "success",
            "data": tip
        })
        
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": f"Error getting parenting tip: {str(e)}"
        }), 500

@app.route('/api/morning-routine', methods=['GET'])
def get_morning_routine():
    """Get morning routine suggestions"""
    try:
        # Extract query parameters
        child_age = request.args.get('age', 5, type=int)
        
        # Validate age
        if child_age < 0 or child_age > 12:
            return jsonify({
                "status": "error",
                "message": "Age must be between 0 and 12"
            }), 400
        
        # Get morning routine suggestions
        suggestions = ai_engine.get_parenting_tip(child_age, "morning")
        
        return jsonify({
            "status": "success",
            "data": suggestions
        })
        
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": f"Error getting morning routine suggestions: {str(e)}"
        }), 500

@app.route('/api/study-time', methods=['GET'])
def get_study_time():
    """Get study time suggestions"""
    try:
        # Extract query parameters
        child_age = request.args.get('age', 5, type=int)
        
        # Validate age
        if child_age < 0 or child_age > 12:
            return jsonify({
                "status": "error",
                "message": "Age must be between 0 and 12"
            }), 400
        
        # Get study time suggestions
        suggestions = ai_engine.get_parenting_tip(child_age, "study")
        
        return jsonify({
            "status": "success",
            "data": suggestions
        })
        
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": f"Error getting study time suggestions: {str(e)}"
        }), 500

@app.route('/api/sleep-suggestions', methods=['GET'])
def get_sleep_suggestions():
    """Get sleep schedule suggestions"""
    try:
        # Extract query parameters
        child_age = request.args.get('age', 5, type=int)
        
        # Validate age
        if child_age < 0 or child_age > 12:
            return jsonify({
                "status": "error",
                "message": "Age must be between 0 and 12"
            }), 400
        
        # Get sleep schedule suggestions
        suggestions = ai_engine.get_parenting_tip(child_age, "sleep")
        
        return jsonify({
            "status": "success",
            "data": suggestions
        })
        
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": f"Error getting sleep suggestions: {str(e)}"
        }), 500

@app.route('/api/growth-insights', methods=['POST'])
def get_growth_insights():
    """Get growth insights based on child measurements"""
    try:
        data = request.get_json()
        
        # Extract parameters
        child_age = data.get('age', 24)  # in months
        measurements = data.get('measurements', {})
        
        # Validate age
        if not isinstance(child_age, int) or child_age < 0 or child_age > 144:
            return jsonify({
                "status": "error",
                "message": "Age must be an integer between 0 and 144 months"
            }), 400
        
        # Get growth insights
        insights = ai_engine.get_growth_insights(child_age, measurements)
        
        return jsonify({
            "status": "success",
            "data": insights
        })
        
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": f"Error getting growth insights: {str(e)}"
        }), 500

@app.route('/api/voice-command', methods=['POST'])
def process_voice_command():
    """Process a voice command"""
    try:
        data = request.get_json()
        
        # Extract parameters
        command = data.get('command', '')
        child_name = data.get('childName')
        
        if not command:
            return jsonify({
                "status": "error",
                "message": "Command is required"
            }), 400
        
        # Process voice command
        response = ai_engine.process_voice_command(command, child_name)
        
        return jsonify({
            "status": "success",
            "data": response
        })
        
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": f"Error processing voice command: {str(e)}"
        }), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    """Comprehensive health check"""
    return jsonify({
        "status": "healthy",
        "service": "MomEase AI Engine",
        "version": "1.0.0",
        "timestamp": __import__('datetime').datetime.now().isoformat()
    })

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)