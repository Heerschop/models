#!/usr/bin/env python3
"""Serves the gallery on http://localhost:8080: python3 scripts/serve.py [port]

Like `python3 -m http.server`, but it answers as the live site does. A scene's link (/0000) opens the gallery, which
then opens that scene. Everything else that is missing gets 404.html, with status 404.
"""

import re
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit


root = Path(__file__).resolve().parent.parent


def is_scene_link(path):
    match = re.fullmatch(r"/(\d{4})", urlsplit(path).path)
    return bool(match) and f'id: "{match[1]}"' in (root / "generations.js").read_text("utf-8")


class GalleryHandler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        return super().translate_path("/index.html" if is_scene_link(path) else path)

    def send_error(self, code, message=None, explain=None):
        if code != 404:
            super().send_error(code, message, explain)
            return
        page = (root / "404.html").read_bytes()
        self.send_response(404)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(page)))
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(page)


port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
with ThreadingHTTPServer(("", port), partial(GalleryHandler, directory=str(root))) as server:
    print(f"Serving the gallery on http://localhost:{port}", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
