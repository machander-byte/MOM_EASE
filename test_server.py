import requests
import time

# Test if the server is running and serving the dashboard
try:
    response = requests.get('http://localhost:5000/dashboard')
    print(f"Dashboard Status Code: {response.status_code}")
    if response.status_code == 200:
        print("✓ Server is running and serving the dashboard correctly")
        # Check if it contains the floating elements
        if 'floating-element' in response.text:
            print("✓ Floating elements are present in the dashboard")
        else:
            print("✗ Floating elements are missing from the dashboard")
    else:
        print("✗ Server is not serving the dashboard correctly")
except Exception as e:
    print(f"✗ Error connecting to server: {e}")

# Test if static files are being served
try:
    response = requests.get('http://localhost:5000/static/css/style.css')
    print(f"\nCSS Status Code: {response.status_code}")
    if response.status_code == 200:
        print("✓ CSS files are being served correctly")
    else:
        print("✗ CSS files are not being served correctly")
except Exception as e:
    print(f"✗ Error accessing CSS files: {e}")

try:
    response = requests.get('http://localhost:5000/static/js/main.js')
    print(f"\nJS Status Code: {response.status_code}")
    if response.status_code == 200:
        print("✓ JS files are being served correctly")
    else:
        print("✗ JS files are not being served correctly")
except Exception as e:
    print(f"✗ Error accessing JS files: {e}")