# --------------------------------------------------
# Load the team's functions from "Group Project.ipynb"
# --------------------------------------------------

# The app never copies the team's code. It reads the notebook every time it starts and runs
# only the parts that define things (imports, functions and ALL_CAPS settings like BANK_FILE).
# Test lines like print(...), send_weekly_email(...) or select_receipt() are skipped.
# So when Brennan, David or Matt update a function in the notebook, the app uses the new one.

import ast
import base64
import contextlib
import io
import json
import os
import sys
import threading
import types

APP_DIR = os.path.dirname(os.path.abspath(__file__))
# The project folder (with the notebook, data and config.py). The built Kept.app is told where it is.
PROJECT_DIR = os.environ.get('KEPT_PROJECT_DIR', os.path.dirname(APP_DIR))
NOTEBOOK_FILE = os.path.join(PROJECT_DIR, 'Group Project.ipynb')

# Packages only the notebook needs (Jupyter widgets). The app has its own date range control instead.
NOTEBOOK_ONLY = ('ipywidgets', 'IPython')

# One function call at a time (the functions share files like data/flagged.csv and matplotlib)
LOCK = threading.RLock()

# Pop-up messages from the team's functions (show_message) and charts from plt.show()
# are collected here during a call, then sent to the app's screen.
_messages = []
_charts = []


def _show_message(title, message, *args, **kwargs):
    # Replaces analyticskit's pop-up window, which can't open from the app's server.
    _messages.append({'title': str(title), 'message': str(message)})


def _capture_show(*args, **kwargs):
    # Replaces plt.show(): saves each open chart as a PNG for the app instead of a window.
    import matplotlib.pyplot as plt
    for number in plt.get_fignums():
        figure = plt.figure(number)
        _tilt_crowded_labels(figure, plt)
        buffer = io.BytesIO()
        figure.savefig(buffer, format='png', dpi=160, bbox_inches='tight', transparent=False)
        title = ''
        if figure.axes:
            title = figure.axes[0].get_title()
        _charts.append({'title': title, 'png': base64.b64encode(buffer.getvalue()).decode('ascii')})
        plt.close(figure)


def _tilt_crowded_labels(figure, plt):
    # Long x-axis labels (like store names) can run into each other. Tilt them when they do. Looks only.
    figure.canvas.draw()
    for axis in figure.axes:
        labels = [label for label in axis.get_xticklabels() if label.get_text()]
        boxes = [label.get_window_extent() for label in labels]
        if any(left.x1 > right.x0 for left, right in zip(boxes, boxes[1:])):
            plt.setp(labels, rotation=30, ha='right')


def _is_definition(node):
    # Keep imports, functions, classes, and settings written in ALL_CAPS (CATEGORIES, BANK_FILE, ...)
    if isinstance(node, (ast.Import, ast.ImportFrom, ast.FunctionDef, ast.ClassDef)):
        return True
    if isinstance(node, ast.Assign):
        return all(isinstance(target, ast.Name) and target.id.isupper() for target in node.targets)
    if isinstance(node, ast.AnnAssign):
        return isinstance(node.target, ast.Name) and node.target.id.isupper()
    return False


def load():
    # Run the notebook's definitions and return them as one namespace (team.flag_unmatched, ...).
    os.chdir(PROJECT_DIR)                 # The functions use paths like data/expenses.csv
    if PROJECT_DIR not in sys.path:
        sys.path.insert(0, PROJECT_DIR)   # So "from config import *" finds config.py

    import matplotlib
    matplotlib.use('Agg')                 # Draw charts without opening windows
    import matplotlib.pyplot as plt
    _style_charts(plt)

    notebook = json.load(open(NOTEBOOK_FILE, encoding='utf-8'))
    namespace = {'__name__': 'team_notebook'}
    warnings = []

    for number, cell in enumerate(notebook['cells']):
        if cell['cell_type'] != 'code':
            continue
        source = ''.join(cell['source'])
        # Notebook-only lines (%matplotlib, !pip) aren't Python
        lines = []
        for line in source.split('\n'):
            if line.lstrip().startswith(('%', '!')):
                lines.append('')
            else:
                lines.append(line)
        try:
            tree = ast.parse('\n'.join(lines))
        except SyntaxError as error:
            warnings.append(f'Cell {number} has a syntax error and was skipped: {error.msg} (line {error.lineno})')
            continue

        # Run each definition on its own, so one missing package doesn't skip the rest of the cell
        for node in tree.body:
            if not _is_definition(node):
                continue
            try:
                code = compile(ast.Module(body=[node], type_ignores=[]), f'notebook cell {number}', 'exec')
                exec(code, namespace)
            except ImportError as error:
                # Notebook-only packages (the date picker widgets) aren't needed in the app
                if getattr(error, 'name', '') and error.name.split('.')[0] in NOTEBOOK_ONLY:
                    continue
                warnings.append(f'Cell {number} could not load: {type(error).__name__}: {error}')
            except Exception as error:
                warnings.append(f'Cell {number} could not load: {type(error).__name__}: {error}')

    # Swap the notebook-only pieces for app versions
    namespace['show_message'] = _show_message
    namespace['display'] = lambda *args, **kwargs: None
    plt.show = _capture_show

    team = types.SimpleNamespace(**{name: value for name, value in namespace.items() if not name.startswith('__')})
    team._namespace = namespace
    team._warnings = warnings
    return team


def call(team, function_name, *args, **kwargs):
    # Call one of the team's functions and return (result, printed text, pop-up messages, charts).
    with LOCK:
        _messages.clear()
        _charts.clear()
        printed = io.StringIO()
        function = team._namespace[function_name]
        with contextlib.redirect_stdout(printed):
            result = function(*args, **kwargs)
        return result, printed.getvalue(), list(_messages), list(_charts)


def set_date_range(team, start_date, end_date):
    # David's chart titles read start_picker.value and end_picker.value (the notebook's date pickers)
    team._namespace['start_picker'] = types.SimpleNamespace(value=start_date)
    team._namespace['end_picker'] = types.SimpleNamespace(value=end_date)


def _style_charts(plt):
    # Make David's matplotlib charts match the app (fonts, colors, light grid). Looks only.
    plt.rcParams.update({
        'font.family': ['Helvetica Neue', 'Helvetica', 'Arial', 'DejaVu Sans'],
        'font.size': 11,
        'axes.titlesize': 14,
        'axes.titleweight': 'bold',
        'axes.titlepad': 14,
        'axes.edgecolor': '#D9DEE7',
        'axes.labelcolor': '#4A5568',
        'axes.spines.top': False,
        'axes.spines.right': False,
        'axes.grid': True,
        'axes.grid.axis': 'y',
        'grid.color': '#EEF1F6',
        'xtick.color': '#64748B',
        'ytick.color': '#64748B',
        'text.color': '#0F172A',
        'figure.facecolor': 'white',
        'axes.facecolor': 'white',
        'legend.frameon': False,
    })
