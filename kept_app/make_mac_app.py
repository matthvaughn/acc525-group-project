# --------------------------------------------------
# Build the Kept app icon for your Mac
# --------------------------------------------------

# Makes Kept.app (with the Kept icon) and puts a copy in your Applications folder,
# so you can open Kept from Launchpad, Spotlight (Cmd+Space, "Kept") or the Dock.
# Each teammate runs this once on their own Mac: python3 make_mac_app.py

import os
import plistlib
import shutil
import sys

APP_DIR = os.path.dirname(os.path.abspath(__file__))
APP_NAME = 'Kept'
BUNDLE = os.path.join(APP_DIR, f'{APP_NAME}.app')
INSTALL_DIR = os.path.expanduser('~/Applications')

# A Mac app is a folder with a set layout: Contents/Info.plist, Contents/MacOS, Contents/Resources
shutil.rmtree(BUNDLE, ignore_errors=True)
os.makedirs(os.path.join(BUNDLE, 'Contents', 'MacOS'))
os.makedirs(os.path.join(BUNDLE, 'Contents', 'Resources'))

info = {
    'CFBundleName': APP_NAME,
    'CFBundleDisplayName': APP_NAME,
    'CFBundleIdentifier': 'edu.acc525.kept',
    'CFBundleVersion': '1.0',
    'CFBundleShortVersionString': '1.0',
    'CFBundlePackageType': 'APPL',
    'CFBundleExecutable': APP_NAME,
    'CFBundleIconFile': 'Kept.icns',
    'LSMinimumSystemVersion': '11.0',
    'NSHighResolutionCapable': True,
}
with open(os.path.join(BUNDLE, 'Contents', 'Info.plist'), 'wb') as file:
    plistlib.dump(info, file)

shutil.copy(os.path.join(APP_DIR, 'Kept.icns'), os.path.join(BUNDLE, 'Contents', 'Resources', 'Kept.icns'))

# The app's "program" is a tiny script that runs launch.py with this computer's Python
script = os.path.join(BUNDLE, 'Contents', 'MacOS', APP_NAME)
with open(script, 'w') as file:
    file.write('#!/bin/bash\n')
    file.write(f'exec "{sys.executable}" "{os.path.join(APP_DIR, "launch.py")}"\n')
os.chmod(script, 0o755)

# Copy it to ~/Applications so Spotlight and Launchpad find it
os.makedirs(INSTALL_DIR, exist_ok=True)
installed = os.path.join(INSTALL_DIR, f'{APP_NAME}.app')
shutil.rmtree(installed, ignore_errors=True)
shutil.copytree(BUNDLE, installed)
os.utime(installed)  # Tells Finder to refresh the icon
print(f'Made {BUNDLE}')
print(f'Installed {installed}. Open it from Spotlight (Cmd+Space, type Kept) or drag it to your Dock.')
