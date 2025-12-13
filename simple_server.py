import http.server
import socketserver
import os

# Set the port
PORT = 8080  # Changed from 8000 to 8080

# Change to the MomEase directory
os.chdir(r'c:\Users\PALLAVI\OneDrive\Desktop\MomEase')

# Create the server
Handler = http.server.SimpleHTTPRequestHandler

# Start the server
with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Server running at http://localhost:{PORT}/")
    print("Press Ctrl+C to stop the server")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")