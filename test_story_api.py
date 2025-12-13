import requests
import json

# Test the story generation API
url = "http://localhost:5000/api/ai/story"
data = {
    "childName": "Emma",
    "age": 5,
    "theme": "adventure",
    "language": "English"
}

headers = {
    "Content-Type": "application/json"
}

try:
    response = requests.post(url, data=json.dumps(data), headers=headers)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.json()}")
except Exception as e:
    print(f"Error: {e}")