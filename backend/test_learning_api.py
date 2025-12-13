import requests
import json

# Test the learning content API endpoint
def test_learning_content():
    try:
        response = requests.get('http://localhost:5000/api/learning/content')
        print("Learning Content API Response:")
        print(json.dumps(response.json(), indent=2))
    except Exception as e:
        print(f"Error testing learning content API: {e}")

# Test the learning category API endpoint
def test_learning_category():
    try:
        response = requests.get('http://localhost:5000/api/learning/category/alphabets')
        print("\nLearning Category API Response:")
        print(json.dumps(response.json(), indent=2))
    except Exception as e:
        print(f"Error testing learning category API: {e}")

if __name__ == "__main__":
    test_learning_content()
    test_learning_category()