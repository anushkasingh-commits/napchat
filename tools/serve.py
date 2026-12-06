#!/usr/bin/env python3
"""Run napchat on this computer, without internet.

Usage:
    python3 tools/serve.py          # http://localhost:8000
    python3 tools/serve.py 8080     # another port

Other devices in the same network (e.g. workshop tablets) can open
http://<this-computer's-address>:8000 as well. Then the page and a
local AI model (e.g. Ollama) both use plain http, which browsers allow.

Only the napchat folder is served. Nothing is logged to files.
"""

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent.parent


class QuietHandler(SimpleHTTPRequestHandler):
    """Serve files and keep the console calm (no access log)."""

    def log_message(self, format, *args):
        """Do not print a line for every request."""


def main():
    """Start the server on the chosen port."""
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    handler = partial(QuietHandler, directory=str(ROOT))
    server = ThreadingHTTPServer(("0.0.0.0", port), handler)
    print(f"napchat runs on http://localhost:{port}  (stop: Ctrl+C)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")


if __name__ == "__main__":
    main()
