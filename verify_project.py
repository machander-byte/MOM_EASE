#!/usr/bin/env python3
"""
Verification script for MomEase project
Checks that all required files are present
"""

import os
import sys

# Required files for the MomEase project
required_files = [
    # Root files
    ".gitignore",
    "index.html",
    "README.md",
    "PROJECT_SUMMARY.md",
    "PROJECT_STRUCTURE.md",
    "PROJECT_FILE_SUMMARY.md",
    "GETTING_STARTED.md",
    "PROJECT_COMPLETION_SUMMARY.md",
    "NAVIGATION_GUIDE.md",
    "MOM_EASE_PROJECT_OVERVIEW.md",
    "verify_project.py",
    
    # Templates
    "templates/base.html",
    "templates/home.html",
    "templates/dashboard.html",
    "templates/routine.html",
    "templates/poems_stories.html",
    "templates/learning.html",
    "templates/parenting.html",
    "templates/family.html",
    "templates/safety.html",
    "templates/features.html",
    "templates/design.html",
    "templates/demo_language.html",
    "templates/voice_demo.html",
    "templates/ai_demo.html",
    "templates/kids_demo.html",
    "templates/complete_demo.html",
    "templates/test.html",
    "templates/calendar.html",
    "templates/health.html",
    "templates/budget.html",
    "templates/navigation_test.html",
    "templates/navigation_verification.html",
    "demo_navigation.html",
    "react_demo.html",
    "REACT_IMPLEMENTATION_SUMMARY.md",
    "link_test.html",
    "TROUBLESHOOTING_GUIDE.md",
    "react_dashboard.html",
    "home_standalone.html",
    "dashboard_standalone.html",
    
    # CSS files
    "static/css/style.css",
    "static/css/responsive.css",
    "static/css/kids.css",
    
    # JavaScript files
    "static/js/main.js",
]

def verify_project():
    """Verify that all required files are present in the project"""
    project_root = os.path.dirname(os.path.abspath(__file__))
    missing_files = []
    present_files = []
    
    print("🔍 Verifying MomEase project files...")
    print("=" * 50)
    
    for file_path in required_files:
        full_path = os.path.join(project_root, file_path)
        if os.path.exists(full_path):
            present_files.append(file_path)
            print(f"✅ {file_path}")
        else:
            missing_files.append(file_path)
            print(f"❌ {file_path}")
    
    print("=" * 50)
    print(f"✅ Files present: {len(present_files)}")
    print(f"❌ Files missing: {len(missing_files)}")
    
    if missing_files:
        print("\nMissing files:")
        for file in missing_files:
            print(f"  - {file}")
        return False
    else:
        print("\n🎉 All required files are present!")
        return True

def count_lines_of_code():
    """Count lines of code in the project"""
    project_root = os.path.dirname(os.path.abspath(__file__))
    total_lines = 0
    file_count = 0
    
    for root, dirs, files in os.walk(project_root):
        # Skip __pycache__ directories
        dirs[:] = [d for d in dirs if d != '__pycache__']
        
        for file in files:
            if file.endswith(('.html', '.css', '.js', '.md')):
                file_path = os.path.join(root, file)
                try:
                    with open(file_path, 'r', encoding='utf-8') as f:
                        lines = sum(1 for line in f)
                        total_lines += lines
                        file_count += 1
                except Exception as e:
                    print(f"Error reading {file_path}: {e}")
    
    print(f"\n📊 Project Statistics:")
    print(f"   Total files: {file_count}")
    print(f"   Total lines of code: {total_lines:,}")
    return total_lines

if __name__ == "__main__":
    print("MomEase Project Verification Script")
    print("=" * 50)
    
    # Verify files
    success = verify_project()
    
    # Count lines of code
    count_lines_of_code()
    
    print("\n" + "=" * 50)
    if success:
        print("🎉 Project verification completed successfully!")
        sys.exit(0)
    else:
        print("❌ Project verification failed!")
        sys.exit(1)