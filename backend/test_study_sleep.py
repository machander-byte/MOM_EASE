"""
Test script to verify study time and sleep schedule functionality
"""

import requests
import json

def test_study_sleep_functionality():
    base_url = "http://localhost:5000"
    
    print("Testing Study Time and Sleep Schedule APIs...")
    
    # Test 1: Study time suggestions
    print("\n1. Testing study time suggestions:")
    try:
        response = requests.get(f"{base_url}/api/ai/study-time?age=5")
        print(f"Status Code: {response.status_code}")
        data = response.json()
        print(f"Response: {data}")
        if data.get('success') and data.get('data'):
            print(f"Study time tip: {data['data']['tip']}")
    except Exception as e:
        print(f"Error: {e}")
    
    # Test 2: Sleep schedule suggestions
    print("\n2. Testing sleep schedule suggestions:")
    try:
        response = requests.get(f"{base_url}/api/ai/sleep-schedule?age=5")
        print(f"Status Code: {response.status_code}")
        data = response.json()
        print(f"Response: {data}")
        if data.get('success') and data.get('data'):
            print(f"Sleep schedule tip: {data['data']['tip']}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_study_sleep_functionality()