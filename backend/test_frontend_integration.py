"""
Test script to verify frontend-backend integration
"""

import requests
import json

def test_frontend_integration():
    base_url = "http://localhost:5000"
    
    print("Testing MomEase Frontend-Backend Integration...")
    
    # Test 1: Health check
    print("\n1. Testing health check:")
    try:
        response = requests.get(f"{base_url}/api/health")
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
    except Exception as e:
        print(f"Error: {e}")
    
    # Test 2: Get routine for user ID 1
    print("\n2. Testing routine API:")
    try:
        response = requests.get(f"{base_url}/api/routine/1")
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
    except Exception as e:
        print(f"Error: {e}")
    
    # Test 3: Get morning routine suggestions
    print("\n3. Testing morning routine suggestions:")
    try:
        response = requests.get(f"{base_url}/api/ai/morning-routine?age=5")
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
    except Exception as e:
        print(f"Error: {e}")
    
    # Test 4: Get study time suggestions
    print("\n4. Testing study time suggestions:")
    try:
        response = requests.get(f"{base_url}/api/ai/study-time?age=5")
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
    except Exception as e:
        print(f"Error: {e}")
    
    # Test 5: Get sleep schedule suggestions
    print("\n5. Testing sleep schedule suggestions:")
    try:
        response = requests.get(f"{base_url}/api/ai/sleep-schedule?age=5")
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_frontend_integration()