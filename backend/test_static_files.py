import requests

def test_static_files():
    """Test if static files are being served correctly"""
    
    # Test language-switcher.js
    try:
        response = requests.get('http://localhost:5000/static/js/language-switcher.js')
        if response.status_code == 200:
            print("✅ language-switcher.js is accessible")
            print(f"   Content length: {len(response.text)} characters")
        else:
            print(f"❌ language-switcher.js returned status code: {response.status_code}")
    except Exception as e:
        print(f"❌ Error accessing language-switcher.js: {e}")
    
    # Test poems-stories.js
    try:
        response = requests.get('http://localhost:5000/static/js/poems-stories.js')
        if response.status_code == 200:
            print("✅ poems-stories.js is accessible")
            print(f"   Content length: {len(response.text)} characters")
        else:
            print(f"❌ poems-stories.js returned status code: {response.status_code}")
    except Exception as e:
        print(f"❌ Error accessing poems-stories.js: {e}")
    
    # Test playful.css
    try:
        response = requests.get('http://localhost:5000/static/css/playful.css')
        if response.status_code == 200:
            print("✅ playful.css is accessible")
            print(f"   Content length: {len(response.text)} characters")
        else:
            print(f"❌ playful.css returned status code: {response.status_code}")
    except Exception as e:
        print(f"❌ Error accessing playful.css: {e}")

if __name__ == "__main__":
    print("Testing static file serving...")
    print("=" * 40)
    test_static_files()
    print("=" * 40)
    print("Test complete!")