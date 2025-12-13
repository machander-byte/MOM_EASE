import requests
import json

# Test video submission
url = "http://localhost:5000/api/youtube/submit_video"
data = {
    "videoUrl": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    "title": "Test Video",
    "category": "Educational"
}

response = requests.post(url, json=data)
print(f"Status Code: {response.status_code}")
print(f"Response: {response.json()}")