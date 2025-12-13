import requests
import json

# Test the AI API endpoints
def test_ai_api():
    base_url = "http://localhost:5000"
    
    print("Testing MomEase AI API endpoints...")
    
    # Test health check
    print("\n1. Testing health check endpoint:")
    try:
        response = requests.get(f"{base_url}/api/health")
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
    except Exception as e:
        print(f"Error: {e}")
    
    # Test morning routine suggestions
    print("\n2. Testing morning routine suggestions:")
    try:
        response = requests.get(f"{base_url}/api/morning-routine?age=5")
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
    except Exception as e:
        print(f"Error: {e}")
    
    # Test study time suggestions
    print("\n3. Testing study time suggestions:")
    try:
        response = requests.get(f"{base_url}/api/study-time?age=5")
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
    except Exception as e:
        print(f"Error: {e}")
    
    # Test sleep suggestions
    print("\n4. Testing sleep suggestions:")
    try:
        response = requests.get(f"{base_url}/api/sleep-suggestions?age=5")
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
    except Exception as e:
        print(f"Error: {e}")
    
    # Test parenting tip
    print("\n5. Testing parenting tip:")
    try:
        response = requests.get(f"{base_url}/api/parenting-tip?age=5&category=general")
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_ai_api()