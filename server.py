"""Kotoki local development & LAN Cross-Platform PWA server (Python 3.10+ stdlib)."""

from __future__ import annotations

import argparse
import hashlib
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import socket
import threading
import time
from typing import Any, Type
from urllib.parse import parse_qs, urlsplit

ROOT_DIR = Path(__file__).resolve().parent
PUBLIC_DIR = ROOT_DIR / "public"
PROFILES_DIR = ROOT_DIR / ".profiles"
MAX_PROFILE_BYTES = 1_048_576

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


def _sanitize_profile_key(raw_key: str) -> str:
    return raw_key.strip().lower()


def _profile_file_for_key(key: str, profiles_dir: Path = PROFILES_DIR) -> Path:
    digest = hashlib.sha256(key.encode("utf-8")).hexdigest()
    target = (profiles_dir / f"{digest}.json").resolve()
    base = profiles_dir.resolve()
    if not target.is_relative_to(base):
        raise ValueError("Invalid profile storage path.")
    return target


class KotokiRequestHandler(SimpleHTTPRequestHandler):
    """Static file & LAN profile sync handler with explicit MIME types and no-cache headers."""

    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        **MIME_TYPES,
    }

    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def _send_json(self, status_code: int, payload: dict[str, Any], close_conn: bool = False) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        if close_conn:
            self.send_header("Connection", "close")
        self.end_headers()
        self.wfile.write(body)

    def _extract_profile_key(self, query_str: str) -> str | None:
        params = parse_qs(query_str, keep_blank_values=False)
        raw_values = params.get("key")
        if not raw_values:
            return None
        key = _sanitize_profile_key(raw_values[0])
        return key if key else None

    def do_GET(self) -> None:
        parsed = urlsplit(self.path)
        if parsed.path == "/api/health":
            self._send_json(200, {"ok": True, "lanSync": True})
            return

        if parsed.path == "/api/profile":
            key = self._extract_profile_key(parsed.query)
            if not key:
                self._send_json(400, {"error": "Missing or empty 'key' query parameter."})
                return

            try:
                profile_path = _profile_file_for_key(key)
                if not profile_path.is_file():
                    self._send_json(200, {"found": False, "state": None})
                    return
                stored = json.loads(profile_path.read_text(encoding="utf-8"))
                if not isinstance(stored, dict) or not isinstance(stored.get("state"), dict):
                    self._send_json(500, {"error": "Stored profile data is invalid."})
                    return
                self._send_json(
                    200,
                    {
                        "found": True,
                        "key": key,
                        "updatedAt": stored.get("updatedAt"),
                        "state": stored["state"],
                    },
                )
            except (OSError, ValueError, json.JSONDecodeError):
                self._send_json(500, {"error": "Unable to read stored profile."})
            return

        if parsed.path.startswith("/api/"):
            self._send_json(404, {"error": "API endpoint not found."})
            return

        super().do_GET()

    def do_POST(self) -> None:
        parsed = urlsplit(self.path)
        if parsed.path != "/api/profile":
            if parsed.path.startswith("/api/"):
                self._send_json(404, {"error": "API endpoint not found."})
            else:
                self._send_json(405, {"error": "Method not allowed."})
            return

        key = self._extract_profile_key(parsed.query)
        if not key:
            self._send_json(400, {"error": "Missing or empty 'key' query parameter."})
            return

        raw_len = self.headers.get("Content-Length")
        if raw_len is None:
            self._send_json(400, {"error": "Missing Content-Length header."})
            return
        try:
            content_length = int(raw_len)
        except ValueError:
            self._send_json(400, {"error": "Invalid Content-Length header."})
            return

        if content_length <= 0:
            self._send_json(400, {"error": "Request body must not be empty."})
            return

        if content_length > MAX_PROFILE_BYTES:
            self._send_json(413, {"error": "Payload exceeds maximum allowed size."}, close_conn=True)
            return

        raw_body = self.rfile.read(content_length)
        if len(raw_body) > MAX_PROFILE_BYTES:
            self._send_json(413, {"error": "Payload exceeds maximum allowed size."}, close_conn=True)
            return

        try:
            payload = json.loads(raw_body.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            self._send_json(400, {"error": "Request body must be valid UTF-8 JSON."})
            return

        if not isinstance(payload, dict) or not isinstance(payload.get("state"), dict):
            self._send_json(400, {"error": "JSON body must contain a 'state' object."})
            return

        raw_updated_at = payload.get("updatedAt")
        if isinstance(raw_updated_at, (int, float)) and not isinstance(raw_updated_at, bool):
            updated_at: int | float = raw_updated_at
        else:
            updated_at = int(time.time() * 1000)

        record = {
            "key": key,
            "updatedAt": updated_at,
            "state": payload["state"],
        }

        tmp_path: Path | None = None
        try:
            PROFILES_DIR.mkdir(parents=True, exist_ok=True)
            profile_path = _profile_file_for_key(key)
            tmp_path = PROFILES_DIR / f"{profile_path.stem}.{os.getpid()}.{threading.get_ident()}.tmp"
            tmp_path.write_text(json.dumps(record, ensure_ascii=False), encoding="utf-8")
            os.replace(tmp_path, profile_path)
            tmp_path = None
        except (OSError, ValueError):
            self._send_json(500, {"error": "Unable to persist profile data."})
            return
        finally:
            if tmp_path is not None:
                try:
                    tmp_path.unlink(missing_ok=True)
                except OSError:
                    pass

        self._send_json(200, {"ok": True, "updatedAt": updated_at, "key": key})


KotoPadRequestHandler = KotokiRequestHandler


def make_handler(directory: Path | str | None = None) -> Type[KotokiRequestHandler]:
    """Return a request handler class bound to the target static directory."""
    target_dir = str(Path(directory) if directory is not None else PUBLIC_DIR)

    class BoundKotokiHandler(KotokiRequestHandler):
        def __init__(self, *args, **kwargs):
            kwargs.setdefault("directory", target_dir)
            super().__init__(*args, **kwargs)

    return BoundKotokiHandler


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
    """Create a configured ThreadingHTTPServer serving Kotoki assets."""
    target_dir = Path(directory) if directory is not None else PUBLIC_DIR
    handler_cls = make_handler(target_dir)
    server = ThreadingHTTPServer((host, port), handler_cls)
    server.daemon_threads = True
    return server


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Serve Kotoki PWA over HTTP for desktop Web, iPad Safari, and Android Chrome LAN access."
    )
    parser.add_argument("--port", type=int, default=8765, help="Port to listen on (default: 8765)")
    parser.add_argument("--host", default="0.0.0.0", help="Host address to bind (default: 0.0.0.0)")
    args = parser.parse_args()

    PUBLIC_DIR.mkdir(parents=True, exist_ok=True)
    server = create_server(port=args.port, host=args.host, directory=PUBLIC_DIR)
    actual_port = server.server_address[1]
    lan_ip = get_lan_ip()

    print("Kotoki (コトキ) server running!")
    print(f"  Serving directory                   : {PUBLIC_DIR}")
    print(f"  Web (local desktop) URL             : http://localhost:{actual_port}")
    print(f"  iPad Safari & Android Chrome LAN URL: http://{lan_ip}:{actual_port}")
    print(f"  LAN Sync API                        : http://{lan_ip}:{actual_port}/api/health")
    print("Press Ctrl+C to stop.")

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down Kotoki server...")
    finally:
        server.shutdown()
        server.server_close()


if __name__ == "__main__":
    main()
