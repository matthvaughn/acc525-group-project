# --------------------------------------------------
# Kept: open the app in its own window
# --------------------------------------------------

# This is the file Kept.app runs. It opens a real Mac window (pywebview), starts the app's server
# inside the same program, and shows the screens. Closing the window quits Kept.
# Run it without building the app: python3 kept.py

import base64
import os
import sys
import threading
from http.server import ThreadingHTTPServer

APP_DIR = os.path.dirname(os.path.abspath(__file__))

# Inside the built Kept.app, the project folder's location is saved in project_folder.txt
if getattr(sys, 'frozen', False):
    APP_DIR = sys._MEIPASS
    with open(os.path.join(APP_DIR, 'project_folder.txt'), encoding='utf-8') as file:
        os.environ['KEPT_PROJECT_DIR'] = file.read().strip()
    import certifi
    os.environ.setdefault('SSL_CERT_FILE', certifi.where())   # So emails and API calls can use HTTPS

try:
    import webview
except ImportError:
    sys.exit('Kept needs pywebview for its window. Install it with: pip install pywebview')

with open(os.path.join(APP_DIR, 'web', 'icon.png'), 'rb') as file:
    ICON = base64.b64encode(file.read()).decode('ascii')

# Shown for the few seconds it takes to load the team's functions from the notebook
LOADING_SCREEN = f'''
<body style="margin:0; height:100vh; display:grid; place-items:center; background:#F6F8FB;
             font-family:-apple-system, Helvetica, sans-serif; color:#0F172A">
  <div style="text-align:center">
    <img src="data:image/png;base64,{ICON}" style="width:96px; height:96px">
    <h1 style="margin:14px 0 6px; font-size:28px; letter-spacing:-.02em">Kept</h1>
    <p style="margin:0; color:#64748B">Opening your budget…</p>
  </div>
</body>'''


def error_screen(error):
    return f'''<body style="margin:40px; font-family:-apple-system, Helvetica, sans-serif; color:#0F172A">
      <h2>Kept couldn't open</h2><p>{error}</p>
      <p style="color:#64748B">Check that config.py is in the project folder and the notebook runs.</p></body>'''


def start_server(window):
    # Load the team's functions and start the server on a free port, then show the app
    try:
        import server
        httpd = ThreadingHTTPServer(('127.0.0.1', 0), server.Handler)
        threading.Thread(target=httpd.serve_forever, daemon=True).start()
        window.load_url(f'http://127.0.0.1:{httpd.server_address[1]}/')
    except Exception as error:
        window.load_html(error_screen(f'{type(error).__name__}: {error}'))


window = webview.create_window('Kept', html=LOADING_SCREEN, width=1440, height=920, min_size=(1100, 720))
project_dir = os.environ.get('KEPT_PROJECT_DIR', os.path.dirname(APP_DIR))
webview.start(start_server, window, private_mode=False,               # Remembers dark mode between visits
              storage_path=os.path.join(project_dir, 'kept_app', '.window'))
