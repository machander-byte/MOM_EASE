import requests
import json

def test_poem_generation():
    """Test the AI poem generation API endpoint"""
    url = "http://localhost:5000/api/poem"
    
    # Test data
    payload = {
        "childName": "Emma",
        "age": 6,
        "theme": "animals",
        "language": "English"
    }
    
    headers = {
        "Content-Type": "application/json"
    }
    
    try:
        response = requests.post(url, data=json.dumps(payload), headers=headers)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 200:
            print("✅ Poem generation test passed!")
            return True
        else:
            print("❌ Poem generation test failed!")
            return False
            
    except Exception as e:
        print(f"Error testing poem generation: {e}")
        return False

def test_story_generation():
    """Test the AI story generation API endpoint"""
    url = "http://localhost:5000/api/story"
    
    # Test data
    payload = {
        "childName": "Liam",
        "age": 7,
        "theme": "adventure",
        "language": "English"
    }
    
    headers = {
        "Content-Type": "application/json"
    }
    
    try:
        response = requests.post(url, data=json.dumps(payload), headers=headers)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 200:
            print("✅ Story generation test passed!")
            return True
        else:
            print("❌ Story generation test failed!")
            return False
            
    except Exception as e:
        print(f"Error testing story generation: {e}")
        return False

if __name__ == "__main__":
    print("Testing Poems & Stories AI APIs...")
    print("=" * 50)
    
    # Test poem generation
    print("\n1. Testing Poem Generation:")
    test_poem_generation()
    
    print("\n" + "=" * 50)
    
    # Test story generation
    print("\n2. Testing Story Generation:")
    test_story_generation()
    
    print("\n" + "=" * 50)
    print("Testing complete!")