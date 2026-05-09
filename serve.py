import http.server
import socketserver
import os

os.chdir(r'C:\Users\mdimt\.gemini\antigravity\scratch')
PORT = 3000
handler = http.server.SimpleHTTPRequestHandler
with socketserver.TCPServer(("", PORT), handler) as httpd:
    print(f"Serving at http://localhost:{PORT}")
    httpd.serve_forever()
