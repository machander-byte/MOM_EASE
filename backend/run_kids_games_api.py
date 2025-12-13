#!/usr/bin/env python3
"""
Run script for the Kids Games API
"""

import os
import sys
import subprocess

def main():
    # Change to the backend directory
    backend_dir = os.path.dirname(os.path.abspath(__file__))
    os.chdir(backend_dir)
    
    # Check if required packages are installed
    try:
        import flask
        import flask_cors
    except ImportError as e:
        print("Required packages not found. Installing...")
        try:
            subprocess.check_call([sys.executable, "-m", "pip", "install", "-r", "requirements_kids_games.txt"])
        except subprocess.CalledProcessError:
            print("Failed to install requirements. Please install Flask and Flask-CORS manually:")
            print("pip install Flask Flask-CORS")
            return 1
    
    # Run the API
    print("Starting Kids Games API...")
    print("API will be available at http://localhost:5001")
    print("Press Ctrl+C to stop")
    
    try:
        from kids_games_api import app
        app.run(debug=True, port=5001, host='0.0.0.0')
    except KeyboardInterrupt:
        print("\nStopping API...")
    except Exception as e:
        print(f"Error starting API: {e}")
        return 1
    
    return 0

if __name__ == "__main__":
    sys.exit(main())