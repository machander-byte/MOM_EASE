import requests
import json

def test_combined_server():
    """Test the combined server's poem and story generation"""
    
    # Test poem generation
    print("Testing Poem Generation:")
    poem_url = "http://localhost:5000/api/ai/poem"
    poem_payload = {
        "childName": "Sophie",
        "age": 5,
        "theme": "friendship",
        "language": "English"
    }
    
    try:
        poem_response = requests.post(poem_url, json=poem_payload)
        print(f"Poem Status Code: {poem_response.status_code}")
        if poem_response.status_code == 200:
            poem_data = poem_response.json()
            print(f"Poem Success: {poem_data.get('success')}")
            if poem_data.get('success'):
                print(f"Poem Title: {poem_data['data']['title']}")
                print("✅ Poem generation working correctly!")
            else:
                print(f"Poem Error: {poem_data.get('message')}")
        else:
            print(f"Poem Error: {poem_response.text}")
    except Exception as e:
        print(f"Poem Test Error: {e}")
    
    print("\n" + "="*50 + "\n")
    
    # Test story generation
    print("Testing Story Generation:")
    story_url = "http://localhost:5000/api/ai/story"
    story_payload = {
        "childName": "Max",
        "age": 7,
        "theme": "adventure",
        "language": "English"
    }
    
    try:
        story_response = requests.post(story_url, json=story_payload)
        print(f"Story Status Code: {story_response.status_code}")
        if story_response.status_code == 200:
            story_data = story_response.json()
            print(f"Story Success: {story_data.get('success')}")
            if story_data.get('success'):
                print(f"Story Title: {story_data['data']['title']}")
                print("✅ Story generation working correctly!")
            else:
                print(f"Story Error: {story_data.get('message')}")
        else:
            print(f"Story Error: {story_response.text}")
    except Exception as e:
        print(f"Story Test Error: {e}")

if __name__ == "__main__":
    test_combined_server()