"""Local QA server with byte ranges, matching static media hosting behavior."""
import functools
import http.server
import os
import re
import shutil
import sys

class Handler(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        self.byte_range = None
        target = self.translate_path(self.path)
        header = self.headers.get('Range')
        if not header or not os.path.isfile(target):
            return super().send_head()
        match = re.fullmatch(r'bytes=(\d+)-(\d*)', header.strip())
        if not match:
            self.send_error(416)
            return None
        size = os.path.getsize(target)
        start = int(match.group(1))
        end = min(int(match.group(2)) if match.group(2) else size - 1, size - 1)
        if start >= size or end < start:
            self.send_error(416)
            return None
        f = open(target, 'rb')
        f.seek(start)
        self.byte_range = end - start + 1
        self.send_response(206)
        self.send_header('Content-Type', self.guess_type(target))
        self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
        self.send_header('Content-Length', str(self.byte_range))
        self.send_header('Accept-Ranges', 'bytes')
        self.end_headers()
        return f

    def copyfile(self, source, outputfile):
        if self.byte_range is None:
            return shutil.copyfileobj(source, outputfile)
        remaining = self.byte_range
        while remaining:
            data = source.read(min(65536, remaining))
            if not data:
                break
            outputfile.write(data)
            remaining -= len(data)

http.server.ThreadingHTTPServer(('127.0.0.1', 4189), functools.partial(Handler, directory=sys.argv[1])).serve_forever()
