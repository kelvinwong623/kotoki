"""KotoPad local development & LAN iPad PWA server (Python 3.10+ stdlib)."""

from __future__ import annotations

import argparse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import socket
from typing import Type

PUBLIC_DIR = Path(__file__).resolve().parent / "public"

MIME_TYPES = {
    ".js": "application/javascript; charset=utf-8",
    ".mjs": "application/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".webmanifest": "application/manifest+json; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".svg": "image/svg+xml",
}


class KotoPadRequestHandler(SimpleHTTPRequestHandler):
    """Static file handler with explicit MIME types for Windows ES modules and no-cache headers."""

    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        **MIME_TYPES,
    }

    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()


def make_handler(directory: Path | str | None = None) -> Type[KotoPadRequestHandler]:
    """Return a request handler class bound to the target static directory."""
    target_dir = str(Path(directory) if directory is not None else PUBLIC_DIR)

    class BoundKotoPadHandler(KotoPadRequestHandler):
        def __init__(self, *args, **kwargs):
            kwargs.setdefault("directory", target_dir)
            super().__init__(*args, **kwargs)

    return BoundKotoPadHandler


def get_lan_ip() -> str:
    """Detect the active LAN IPv4 address via UDP socket probe, falling back to 127.0.0.1."""
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
            sock.settimeout(0.5)
            sock.connect(("8.8.8.8", 80))
            ip = sock.getsockname()[0]
            if ip and ip != "0.0.0.0":
                return ip
    except OSError:
        pass
    return "127.0.0.1"


def create_server(
    port: int = 8765,
    host: str = "0.0.0.0",
    directory: Path | str | None = None,
) -> ThreadingHTTPServer:
    """Create a configured ThreadingHTTPServer serving KotoPad assets."""
    target_dir = Path(directory) if directory is not None else PUBLIC_DIR
    handler_cls = make_handler(target_dir)
    server = ThreadingHTTPServer((host, port), handler_cls)
    server.daemon_threads = True
    return server


def main() -> None:
    parser = argparse.ArgumentParser(description="Serve KotoPad PWA over HTTP for desktop and iPad LAN access.")
    parser.add_argument("--port", type=int, default=8765, help="Port to listen on (default: 8765)")
    parser.add_argument("--host", default="0.0.0.0", help="Host address to bind (default: 0.0.0.0)")
    args = parser.parse_args()

    PUBLIC_DIR.mkdir(parents=True, exist_ok=True)
    server = create_server(port=args.port, host=args.host, directory=PUBLIC_DIR)
    actual_port = server.server_address[1]
    lan_ip = get_lan_ip()

    print("KotoPad (コトパッド) server running!")
    print(f"  Serving directory : {PUBLIC_DIR}")
    print(f"  Local desktop URL : http://localhost:{actual_port}")
    print(f"  iPad LAN Wi-Fi URL: http://{lan_ip}:{actual_port}")
    print("Press Ctrl+C to stop.")

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down KotoPad server...")
    finally:
        server.shutdown()
        server.server_close()


if __name__ == "__main__":
    main()
