"""Serve the MeuRitmo frontend locally using Python's standard library."""

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import re
from urllib.parse import urlsplit


class MeuRitmoHandler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        route = urlsplit(path).path
        if re.fullmatch(r"/agenda/agenda-[a-f0-9]{16}/?", route):
            path = "/agenda/index.html"
        return super().translate_path(path)


if __name__ == "__main__":
    handler = partial(MeuRitmoHandler, directory=Path(__file__).resolve().parent)
    with ThreadingHTTPServer(("127.0.0.1", 8000), handler) as server:
        print("MeuRitmo: http://127.0.0.1:8000", flush=True)
        server.serve_forever()
