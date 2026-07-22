#!/usr/bin/env python3
from pathlib import Path
from livereload import Server

ROOT = Path(__file__).parent.resolve()
HOST = "0.0.0.0"
PORT = 8000

server = Server()

for path in ROOT.rglob("*"):
    if path.is_file() and path.suffix.lower() in {
        ".html",
        ".css",
        ".js",
        ".png",
        ".jpg",
        ".jpeg",
        ".webp",
        ".svg",
    }:
        server.watch(str(path), delay=1)

print(f"Serving {ROOT} on http://{HOST}:{PORT}")
server.serve(root=str(ROOT), host=HOST, port=PORT, open_url_delay=0)
