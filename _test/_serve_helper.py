"""상업판 시험용 로컬 서버(127.0.0.1, 빈 포트) — 시험 스크립트가 함께 씀."""
import functools, http.server, os, socket, socketserver, threading

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class _Quiet(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def log_message(self, *a):
        pass


def free_port():
    s = socket.socket(); s.bind(('127.0.0.1', 0)); p = s.getsockname()[1]; s.close(); return p


def start(root=ROOT):
    port = free_port()
    handler = functools.partial(_Quiet, directory=root)
    srv = socketserver.ThreadingTCPServer(('127.0.0.1', port), handler)
    srv.daemon_threads = True
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, f'http://127.0.0.1:{port}'
