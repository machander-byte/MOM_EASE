#!/usr/bin/env python3
from http.server import HTTPServer, SimpleHTTPRequestHandler
import os

# Change to the parent directory to serve files from the project root
os.chdir('..')

class CustomHTTPRequestHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        SimpleHTTPRequestHandler.end_headers(self)

if __name__ == "__main__":
    server_address = ('', 8000)
    httpd = HTTPServer(server_address, CustomHTTPRequestHandler)
    print("Serving MomEase files at http://localhost:8000")
    print("Test static files at http://localhost:8000/backend/test_static.html")
    httpd.serve_forever()