#!/usr/bin/env python3
"""
Simple HTTP server for MomEase project
"""

import http.server
import socketserver
import os

# Set the port
PORT = 8000

# Change to the project directory
os.chdir(os.path.dirname(os.path.abspath(__file__)))

# Create handler
Handler = http.server.SimpleHTTPRequestHandler

# Start server
with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Server running at http://localhost:{PORT}/")
    print("Press Ctrl+C to stop the server")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")