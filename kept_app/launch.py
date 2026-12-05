# --------------------------------------------------
# Open Kept
# --------------------------------------------------

# Starts the app's server (if it isn't running yet) and opens Kept in its own window.
# The Kept app icon runs this file. You can also run it yourself: python3 launch.py

import os
import subprocess
import sys
import time
import urllib.request

APP_DIR = os.path.dirname(os.path.abspath(__file__))
URL = 'http://127.0.0.1:8525'
LOG_FILE = os.path.join(APP_DIR, 'kept.log')
CHROME = '/Applications/Google Chrome.app'


def is_running():
    try:
        urllib.request.urlopen(URL + '/api/ping', timeout=1)
        return True
    except Exception:
        return False


def start_server():
    # Run server.py in the background so it keeps going after this script ends
    log = open(LOG_FILE, 'w')
    subprocess.Popen([sys.executable, os.path.join(APP_DIR, 'server.py')], cwd=APP_DIR,
                     stdout=log, stderr=subprocess.STDOUT, start_new_session=True)
    # Loading the notebook's functions takes a few seconds
    for _ in range(60):
        if is_running():
            return True
        time.sleep(0.5)
    return False


def open_window():
    # Chrome's "app mode" opens a clean window with no tabs or address bar, so it feels like a real app
    if os.path.exists(CHROME):
        profile = os.path.join(APP_DIR, 'chrome-profile-kept')
        subprocess.run(['open', '-na', CHROME, '--args', f'--app={URL}', f'--user-data-dir={profile}',
                        '--window-size=1440,920', '--no-first-run', '--no-default-browser-check'])
    else:
        subprocess.run(['open', URL])


if not is_running() and not start_server():
    subprocess.run(['osascript', '-e', f'display alert "Kept couldn\'t start" message "See {LOG_FILE} for details."'])
    sys.exit(1)
open_window()
