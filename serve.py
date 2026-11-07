"""Serve the MeuRitmo frontend locally using Python's standard library."""

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import re
import json
from urllib.parse import urlsplit


class MeuRitmoHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        # Match the security headers used by the static Vercel deployment.
        config = Path(__file__).resolve().parent / 'vercel.json'
        for rule in json.loads(config.read_text()).get('headers', []):
            if rule.get('source') == '/(.*)':
                for header in rule.get('headers', []):
                    self.send_header(header['key'], header['value'])
        super().end_headers()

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

