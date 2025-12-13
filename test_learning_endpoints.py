#!/usr/bin/env python3
"""
Test script to verify the learning API endpoints are working correctly.
This script tests the new endpoints added to the MomEase application.
"""

import requests
import json

def test_learning_content_endpoint():
    """Test the /api/learning/content endpoint"""
    print("Testing /api/learning/content endpoint...")
    try:
        response = requests.get('http://localhost:5000/api/learning/content')
        data = response.json()
        
        if data.get('success'):
            print("✓ SUCCESS: Learning content endpoint is working")
            print(f"  Categories: {len(data['data']['categories'])}")
            print(f"  Featured Lessons: {len(data['data']['featuredLessons'])}")
            print(f"  Video Lessons: {len(data['data']['videoLessons'])}")
            print(f"  Flash Cards: {len(data['data']['flashCards'])}")
            return True
        else:
            print("✗ FAILED: Learning content endpoint returned error")
            print(f"  Error: {data.get('message', 'Unknown error')}")
            return False
            
    except requests.exceptions.ConnectionError:
        print("✗ FAILED: Could not connect to server. Is the server running?")
        return False
    except Exception as e:
        print(f"✗ FAILED: Error testing learning content endpoint: {e}")
        return False

def test_learning_category_endpoint():
    """Test the /api/learning/category/<category_id> endpoint"""
    print("\nTesting /api/learning/category/<category_id> endpoint...")
    try:
        response = requests.get('http://localhost:5000/api/learning/category/alphabets')
        data = response.json()
        
        if data.get('success'):
            print("✓ SUCCESS: Learning category endpoint is working")
            category = data['data']
            print(f"  Category: {category['title']}")
            print(f"  Description: {category['description']}")
            print(f"  Lessons: {len(category['lessons'])}")
            print(f"  Resources: {len(category['resources'])}")
            return True
        else:
            print("✗ FAILED: Learning category endpoint returned error")
            print(f"  Error: {data.get('message', 'Unknown error')}")
            return False
            
    except requests.exceptions.ConnectionError:
        print("✗ FAILED: Could not connect to server. Is the server running?")
        return False
    except Exception as e:
        print(f"✗ FAILED: Error testing learning category endpoint: {e}")
        return False

def test_learning_category_not_found():
    """Test the /api/learning/category/<category_id> endpoint with invalid category"""
    print("\nTesting /api/learning/category/<category_id> endpoint with invalid category...")
    try:
        response = requests.get('http://localhost:5000/api/learning/category/invalid_category')
        data = response.json()
        
        if not data.get('success') and response.status_code == 404:
            print("✓ SUCCESS: Learning category endpoint correctly handles invalid categories")
            return True
        else:
            print("⚠ WARNING: Learning category endpoint behavior with invalid category is unexpected")
            print(f"  Success: {data.get('success', 'N/A')}")
            print(f"  Status Code: {response.status_code}")
            return False
            
    except requests.exceptions.ConnectionError:
        print("✗ FAILED: Could not connect to server. Is the server running?")
        return False
    except Exception as e:
        print(f"✗ FAILED: Error testing learning category endpoint with invalid category: {e}")
        return False

def main():
    """Main test function"""
    print("MomEase Learning API Endpoint Tests")
    print("=" * 40)
    
    # Test all endpoints
    tests = [
        test_learning_content_endpoint,
        test_learning_category_endpoint,
        test_learning_category_not_found
    ]
    
    results = []
    for test in tests:
        results.append(test())
    
    # Summary
    print("\n" + "=" * 40)
    print("TEST SUMMARY")
    print("=" * 40)
    passed = sum(results)
    total = len(results)
    print(f"Passed: {passed}/{total}")
    
    if passed == total:
        print("🎉 All tests passed!")
        return 0
    else:
        print("❌ Some tests failed.")
        return 1

if __name__ == "__main__":
    exit(main())