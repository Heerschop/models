#!/usr/bin/env python3
"""Serves the gallery on http://localhost:8080: python3 scripts/serve.py [port]

Like `python3 -m http.server`, but a scene's link (/0000) opens the gallery, which then opens that scene.
Other missing files stay a 404, so a broken asset path in a scene doesn't go unnoticed.
"""

import re
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit


class GalleryHandler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        if re.fullmatch(r"/\d{4}", urlsplit(path).path):
            path = "/index.html"
        return super().translate_path(path)


port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
root = Path(__file__).resolve().parent.parent
with ThreadingHTTPServer(("", port), partial(GalleryHandler, directory=str(root))) as server:
    print(f"Serving the gallery on http://localhost:{port}", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
