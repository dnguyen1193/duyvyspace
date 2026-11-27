#!/usr/bin/env python3
"""Local static preview server for DuyVy Space with HTTP Byte-Range support."""

from __future__ import annotations

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import mimetypes
import os
from pathlib import Path
import re


REPO_ROOT = Path(__file__).resolve().parents[4]

EXTRA_MIME_TYPES = {
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".mp3": "audio/mpeg",
    ".svg": "image/svg+xml",
    ".webp": "image/webp",
}

for ext, mime in EXTRA_MIME_TYPES.items():
    mimetypes.add_type(mime, ext)


class RangeRequestHandler(SimpleHTTPRequestHandler):
    """Static file handler that supports Accept-Ranges and 206 Partial Content."""

    protocol_version = "HTTP/1.1"
    _range_re = re.compile(r"bytes=(\d*)-(\d*)$")

    def end_headers(self) -> None:
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def _parse_range(self, file_size: int) -> tuple[int, int] | None:
        header = self.headers.get("Range")
        if not header:
            return None
        match = self._range_re.match(header.strip())
        if not match:
            return None
        start_s, end_s = match.groups()
        if not start_s and not end_s:
            return None
        if start_s == "":
            suffix_len = int(end_s)
            if suffix_len <= 0:
                return None
            start = max(0, file_size - suffix_len)
            end = file_size - 1
            return start, end
        start = int(start_s)
        end = int(end_s) if end_s else file_size - 1
        if start >= file_size or end < start:
            return None
        return start, min(end, file_size - 1)

    def send_head(self):  # noqa: ANN201 - matches stdlib signature
        path = self.translate_path(self.path)
        if os.path.isdir(path):
            return super().send_head()
        ctype = self.guess_type(path)
        try:
            f = open(path, "rb")
        except OSError:
            self.send_error(404, "File not found")
            return None

        try:
            fs = os.fstat(f.fileno())
            file_size = fs.st_size
            byte_range = self._parse_range(file_size)

            if self.headers.get("Range") and byte_range is None:
                f.close()
                self.send_response(416, "Requested Range Not Satisfiable")
                self.send_header("Content-Range", f"bytes */{file_size}")
                self.send_header("Content-Length", "0")
                self.end_headers()
                return None

            if byte_range is not None:
                start, end = byte_range
                length = end - start + 1
                self.send_response(206, "Partial Content")
                self.send_header("Content-Type", ctype)
                self.send_header("Content-Range", f"bytes {start}-{end}/{file_size}")
                self.send_header("Content-Length", str(length))
                self.send_header("Last-Modified", self.date_time_string(fs.st_mtime))
                self.end_headers()
                self._range_bounds = (start, length)
                f.seek(start)
                return f

            self.send_response(200)
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Length", str(file_size))
            self.send_header("Last-Modified", self.date_time_string(fs.st_mtime))
            self.end_headers()
            self._range_bounds = None
            return f
        except Exception:
            f.close()
            raise

    def copyfile(self, source, outputfile) -> None:
        bounds = getattr(self, "_range_bounds", None)
        if not bounds:
            super().copyfile(source, outputfile)
            return
        _, remaining = bounds
        buf_size = 64 * 1024
        while remaining > 0:
            chunk = source.read(min(buf_size, remaining))
            if not chunk:
                break
            outputfile.write(chunk)
            remaining -= len(chunk)


def main() -> None:
    parser = argparse.ArgumentParser(description="Serve DuyVy Space locally with HTTP Range support.")
    parser.add_argument("--host", default="127.0.0.1", help="Bind host (default: 127.0.0.1)")
    parser.add_argument("--port", type=int, default=4173, help="Bind port (default: 4173)")
    args = parser.parse_args()

    handler = partial(RangeRequestHandler, directory=str(REPO_ROOT))
    ThreadingHTTPServer.allow_reuse_address = True
    server = ThreadingHTTPServer((args.host, args.port), handler)
    print(f"Serving {REPO_ROOT} at http://{args.host}:{args.port}/ (Ctrl+C to stop)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
