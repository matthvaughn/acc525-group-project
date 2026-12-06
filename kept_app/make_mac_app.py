# --------------------------------------------------
# Build the Kept app for your Mac
# --------------------------------------------------

# Uses PyInstaller (the same tool as Prof. Lee's app template) to turn kept.py into Kept.app,
# then puts it in your Applications folder. Open it from Spotlight (Cmd+Space, "Kept") or the Dock.
# Each teammate runs this once on their own Mac: python3 make_mac_app.py
# Run it again if you move the project folder, change a file in kept_app, or the notebook imports a new package.

import ast
import json
import os
import shutil
import subprocess
import sys

APP_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(APP_DIR)
BUILD_DIR = os.path.join(APP_DIR, 'build')
INSTALLED_APP = os.path.expanduser('~/Applications/Kept.app')

# Packages only the notebook needs (Jupyter widgets). Leaving them out keeps the app smaller.
NOTEBOOK_ONLY = ['ipywidgets', 'IPython']


def notebook_imports():
    # The app runs the notebook's code when it opens, so PyInstaller has to pack every package
    # the notebook imports. It can't see them on its own, so list them from the notebook.
    notebook = json.load(open(os.path.join(PROJECT_DIR, 'Group Project.ipynb'), encoding='utf-8'))
    modules = set()
    for cell in notebook['cells']:
        if cell['cell_type'] != 'code':
            continue
        lines = [line for line in ''.join(cell['source']).split('\n') if not line.lstrip().startswith(('%', '!'))]
        try:
            tree = ast.parse('\n'.join(lines))
        except SyntaxError:
            continue
        for node in tree.body:
            if isinstance(node, ast.Import):
                modules.update(alias.name for alias in node.names)
            elif isinstance(node, ast.ImportFrom) and node.module:
                modules.add(node.module)
    return sorted(m for m in modules if m.split('.')[0] not in NOTEBOOK_ONLY and m != 'config')


# Tell the app where the project folder is (the notebook, data and config.py stay there, not in the app)
os.makedirs(BUILD_DIR, exist_ok=True)
project_file = os.path.join(BUILD_DIR, 'project_folder.txt')
with open(project_file, 'w', encoding='utf-8') as file:
    file.write(PROJECT_DIR)

command = [sys.executable, '-m', 'PyInstaller', os.path.join(APP_DIR, 'kept.py'),
           '--name', 'Kept', '--windowed', '--noconfirm', '--clean',
           '--icon', os.path.join(APP_DIR, 'Kept.icns'),
           '--osx-bundle-identifier', 'edu.acc525.kept',
           '--add-data', f"{os.path.join(APP_DIR, 'web')}:web",
           '--add-data', f'{project_file}:.',
           '--paths', APP_DIR,
           '--hidden-import', 'server',
           '--hidden-import', 'matplotlib.backends.backend_agg',
           '--distpath', os.path.join(BUILD_DIR, 'dist'),
           '--workpath', os.path.join(BUILD_DIR, 'work'),
           '--specpath', BUILD_DIR]
for module in notebook_imports():
    command += ['--hidden-import', module]
for module in NOTEBOOK_ONLY:
    command += ['--exclude-module', module]

print('Building Kept.app (takes a few minutes)...')
subprocess.run(command, check=True)

# Put it in ~/Applications so Spotlight and Launchpad find it
shutil.rmtree(INSTALLED_APP, ignore_errors=True)
shutil.copytree(os.path.join(BUILD_DIR, 'dist', 'Kept.app'), INSTALLED_APP, symlinks=True)
shutil.rmtree(BUILD_DIR)
print(f'Installed {INSTALLED_APP}. Open it from Spotlight (Cmd+Space, type Kept), then right-click its Dock icon,')
print('Options, Keep in Dock.')
