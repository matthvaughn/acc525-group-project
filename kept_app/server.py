# --------------------------------------------------
# Kept: the app's server
# --------------------------------------------------

# Runs on this computer only (127.0.0.1) and connects the app's screens to the team's functions.
# Every number in the app comes from a function in "Group Project.ipynb" (loaded by team_functions.py).
# This file only handles screens: settings, reading requests, and turning DataFrames into JSON.

import base64
import json
import math
import mimetypes
import os
import subprocess
import sys
import threading
import time
from datetime import date, datetime, timedelta
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

import team_functions as tf

PORT = 8525
WEB_DIR = os.path.join(tf.APP_DIR, 'web')
UPLOAD_DIR = os.path.join(tf.APP_DIR, '.uploads')            # receipts dropped into the app wait here
DEMO_RECEIPTS_DIR = os.path.join(tf.PROJECT_DIR, 'demo_receipts')
SETTINGS_FILE = os.path.join(tf.PROJECT_DIR, 'data', 'settings.csv')

team = tf.load()
import pandas as pd                                         # after tf.load(), which sets matplotlib up

last_ping = time.time()


# --------------------------------------------------
# Settings (the plan's "User settings" step, saved to data/settings.csv)
# --------------------------------------------------

def default_settings():
    return {
        'name': '',
        'email': getattr(team, 'EMAIL_ADDRESS', ''),
        'monthly_income': '3000',
        'savings_goal': '5000',
        'savings_deadline': f'{date.today().year}-12-31',
        'receipt_folder': os.path.join(tf.PROJECT_DIR, 'Added Receipts'),
        'use_demo_data': 'yes',
        'setup_done': 'no',
    }


def load_settings():
    settings = default_settings()
    if os.path.exists(SETTINGS_FILE):
        saved = pd.read_csv(SETTINGS_FILE, dtype=str, keep_default_na=False)
        for column in saved.columns:
            settings[column] = saved[column][0]
    return settings


def save_settings(new_values):
    settings = load_settings()
    for key in default_settings():
        if key in new_values:
            settings[key] = str(new_values[key])
    os.makedirs(os.path.dirname(SETTINGS_FILE), exist_ok=True)
    pd.DataFrame([settings]).to_csv(SETTINGS_FILE, index=False)
    return settings


def savings_ready(settings):
    try:
        return float(settings['monthly_income']) > 0 and float(settings['savings_goal']) >= 0 and settings['savings_deadline'] != ''
    except ValueError:
        return False


# --------------------------------------------------
# Data the screens share
# --------------------------------------------------

def all_expenses(settings):
    # Scanned receipts (Brennan's load_saved_expenses), plus the demo receipts built from Plaid when they're on.
    # Same idea as all_expenses in the notebook's demo cell.
    scanned, _, _, _ = tf.call(team, 'load_saved_expenses')
    frames = [scanned]
    if settings['use_demo_data'] == 'yes':
        if not os.path.exists(team.DEMO_FILE) and os.path.exists(team.BANK_FILE):
            tf.call(team, 'make_demo_expenses', date.today().year)
        if os.path.exists(team.DEMO_FILE):
            frames.append(pd.read_csv(team.DEMO_FILE))
    frames = [frame for frame in frames if len(frame) > 0]
    if not frames:
        return pd.DataFrame(columns=team.EXPENSE_COLUMNS)
    return pd.concat(frames, ignore_index=True)


def bank_ready():
    return os.path.exists(team.BANK_FILE)


def parse_range(query):
    today = date.today()
    start = query.get('start', [f'{today.year}-01-01'])[0]
    end = query.get('end', [today.isoformat()])[0]
    return date.fromisoformat(start), date.fromisoformat(end)


def selected_expenses(expenses, start, end):
    if len(expenses) == 0:
        return expenses
    result, _, _, _ = tf.call(team, 'load_expenses', expenses, start, end)
    return result


def flagged_for(expenses, start, end):
    # Bank charges in the range with no receipt (Matt's flag_unmatched)
    if not bank_ready():
        return pd.DataFrame(columns=['date', 'vendor', 'amount'])
    transactions, _, _, _ = tf.call(team, 'get_saved_transactions', start.isoformat(), end.isoformat())
    flagged, _, _, _ = tf.call(team, 'flag_unmatched', expenses, transactions)
    return flagged


def records(frame):
    if frame is None:
        return []
    return json.loads(frame.to_json(orient='records', date_format='iso'))


def first_line(text):
    return text.strip().split('\n')[-1] if text.strip() else ''


# --------------------------------------------------
# Screens
# --------------------------------------------------

def api_state(query, body):
    settings = load_settings()
    banners = []
    if tf.call(team, 'is_saturday_morning')[0]:
        banners.append({'kind': 'weekly', 'text': "It's Saturday. Your weekly summary is ready to send."})
    if tf.call(team, 'is_wrapped_day')[0]:
        banners.append({'kind': 'wrapped', 'text': 'Your year is wrapped. See your Spending Wrapped.'})
    elif tf.call(team, 'is_monthly_wrapped_day')[0]:
        banners.append({'kind': 'wrapped', 'text': "Last month's Spending Wrapped is ready."})

    bank = {'connected': os.path.exists(team.PLAID_FILE), 'synced': bank_ready(), 'count': 0, 'last_sync': ''}
    if bank_ready():
        bank['count'] = len(pd.read_csv(team.BANK_FILE))
        bank['last_sync'] = datetime.fromtimestamp(os.path.getmtime(team.BANK_FILE)).strftime('%b %d, %I:%M %p')

    demo_files = []
    if os.path.isdir(DEMO_RECEIPTS_DIR):
        demo_files = sorted(name for name in os.listdir(DEMO_RECEIPTS_DIR) if name.lower().split('.')[-1] in team.RECEIPT_TYPES)

    return {
        'settings': settings,
        'categories': team.CATEGORIES,
        'banners': banners,
        'bank': bank,
        'demo_receipts': demo_files,
        'demo_dir': DEMO_RECEIPTS_DIR,
        'today': date.today().isoformat(),
        'warnings': team._warnings,
    }


def api_save_settings(query, body):
    settings = save_settings(body)
    return {'settings': settings}


def api_dashboard(query, body):
    settings = load_settings()
    start, end = parse_range(query)
    expenses = all_expenses(settings)
    selected = selected_expenses(expenses, start, end)
    tf.set_date_range(team, start, end)

    result = {'total': 0, 'receipts': 0, 'items': 0, 'categories': [], 'vendors': [], 'recent': [], 'daily': []}
    if len(selected) > 0:
        categories, _, _, _ = tf.call(team, 'plot_spending_by_category', selected)       # David
        vendors, _, _, _ = tf.call(team, 'plot_spending_by_vendor', selected)             # David
        history, _, _, _ = tf.call(team, 'expense_history', selected)                     # David
        result['total'] = round(float(selected['amount'].sum()), 2)
        result['receipts'] = int(selected['receiptid'].nunique())
        result['items'] = int(len(selected))
        result['categories'] = records(categories)
        result['vendors'] = records(vendors.head(6))
        result['recent'] = records(history.sort_values('date', ascending=False).head(6))
        daily = history.groupby('date', as_index=False)['amount'].sum().sort_values('date')
        result['daily'] = records(daily)

    forecast, _, _, _ = tf.call(team, 'expected_spending_next_month', expenses) if len(expenses) else (None, '', [], [])
    result['forecast'] = forecast

    flagged = flagged_for(expenses, start, end)
    result['flagged'] = records(flagged)

    result['savings'] = None
    if savings_ready(settings) and len(expenses) > 0:
        try:
            prediction, printed, _, _ = tf.call(team, 'predict_savings', expenses, settings['monthly_income'], settings['savings_goal'], settings['savings_deadline'])
            targets, _, _, _ = tf.call(team, 'weekly_targets', expenses, settings['monthly_income'], settings['savings_goal'], settings['savings_deadline'])
            current = targets[targets['Status'] != 'Upcoming'].tail(1)
            prediction['this_week'] = records(current)[0] if len(current) else None
            prediction['message'] = first_line(printed)
            result['savings'] = prediction
        except ValueError as error:
            result['savings_error'] = str(error)
    return result


def api_transactions(query, body):
    settings = load_settings()
    if not bank_ready():
        return {'transactions': [], 'connected': False}
    start, end = parse_range(query)
    transactions, _, _, _ = tf.call(team, 'get_saved_transactions', start.isoformat(), end.isoformat())     # Matt
    flagged, _, _, _ = tf.call(team, 'flag_unmatched', all_expenses(settings), transactions)                  # Matt
    flagged_keys = set(zip(flagged['date'], flagged['vendor'], flagged['amount'].round(2)))

    rows = []
    for index, row in transactions.sort_values('date', ascending=False).iterrows():
        day = row['date'].strftime('%Y-%m-%d')
        if row['amount'] < 0:
            status = 'in'
        elif row['category'] in team.NOT_PURCHASES:
            status = 'none'
        elif (day, row['vendor'], round(row['amount'], 2)) in flagged_keys:
            status = 'flagged'
        else:
            status = 'matched'
        rows.append({'date': day, 'vendor': row['vendor'], 'amount': round(float(row['amount']), 2),
                     'category': row['category'], 'status': status})
    return {'transactions': rows, 'connected': True}


def api_receipts(query, body):
    settings = load_settings()
    start, end = parse_range(query)
    selected = selected_expenses(all_expenses(settings), start, end)
    if len(selected) == 0:
        return {'receipts': []}
    history, _, _, _ = tf.call(team, 'expense_history', selected)                         # David
    receipts = []
    for index, row in history.sort_values(['date', 'receiptid'], ascending=False).iterrows():
        items = selected[selected['receiptid'] == row['receiptid']]
        file_name = str(items['receipt_file'].iloc[0]) if 'receipt_file' in items else ''
        file_path = os.path.join(settings['receipt_folder'], file_name)
        receipts.append({
            'receiptid': row['receiptid'], 'date': str(row['date'])[:10], 'vendor': row['vendor'],
            'amount': round(float(row['amount']), 2),
            'source': 'demo' if str(row['receiptid']).startswith('D') else 'scanned',
            'category': items.groupby('category')['amount'].sum().idxmax(),
            'file': file_path if file_name and os.path.exists(file_path) else '',
            'items': records(items[['item', 'category', 'amount']]),
        })
    return {'receipts': receipts}


def api_insights(query, body):
    settings = load_settings()
    start, end = parse_range(query)
    year = int(query.get('year', [str(end.year)])[0])
    expenses = all_expenses(settings)
    selected = selected_expenses(expenses, start, end)
    tf.set_date_range(team, start, end)

    charts = []
    result = {'monthly': [], 'forecast': None, 'expected': None}
    if len(selected) > 0:
        _, _, _, captured = tf.call(team, 'plot_spending_by_category', selected)
        charts += captured
        _, _, _, captured = tf.call(team, 'plot_spending_by_vendor', selected)
        charts += captured
    if len(expenses) > 0:
        monthly, _, _, captured = tf.call(team, 'plot_categories_by_month', expenses, year)
        charts += captured
        monthly = monthly.reset_index().rename(columns={'index': 'month'})
        result['monthly'] = records(monthly)
        forecast, _, _, captured = tf.call(team, 'expected_spending_next_month', expenses)
        charts += captured
        result['forecast'] = forecast
        if savings_ready(settings) and len(selected) > 0:
            try:
                expected, _, _, captured = tf.call(team, 'plot_expected_vs_actual', selected, settings['monthly_income'],
                                                   settings['savings_goal'], settings['savings_deadline'], all_expenses=expenses)
                charts += captured
                result['expected'] = expected
            except ValueError as error:
                result['expected_error'] = str(error)
    result['charts'] = charts
    return result


def api_savings(query, body):
    settings = load_settings()
    if not savings_ready(settings):
        return {'ready': False}
    expenses = all_expenses(settings)
    if len(expenses) == 0:
        return {'ready': False}
    args = (expenses, settings['monthly_income'], settings['savings_goal'], settings['savings_deadline'])
    try:
        prediction, printed, _, _ = tf.call(team, 'predict_savings', *args)               # David
        daily, daily_printed, _, _ = tf.call(team, 'spending_per_day', *args)              # David
        targets, _, _, _ = tf.call(team, 'weekly_targets', *args)                          # David
    except ValueError as error:
        return {'ready': False, 'error': str(error)}
    return {'ready': True, 'prediction': prediction, 'daily_limit': daily, 'notes': printed.strip().split('\n'),
            'targets': records(targets), 'settings': settings}


def save_upload(body):
    os.makedirs(UPLOAD_DIR, exist_ok=True)
    if body.get('demo'):
        name = os.path.basename(body['demo'])
        path = os.path.join(DEMO_RECEIPTS_DIR, name)
        if not os.path.exists(path):
            raise ValueError('That demo receipt is missing.')
        return path
    name = os.path.basename(body['filename'])
    path = os.path.join(UPLOAD_DIR, name)
    with open(path, 'wb') as file:
        file.write(base64.b64decode(body['data']))
    return path


def api_scan(query, body):
    # Brennan's steps: load_receipt -> extract_text -> categorize_items. The user checks the categories next.
    settings = load_settings()
    file_path = save_upload(body)
    if file_path.lower().split('.')[-1] not in team.RECEIPT_TYPES:
        return {'error': 'Please choose a JPEG, PNG or PDF of your receipt.'}
    receipt_path, _, _, _ = tf.call(team, 'load_receipt', file_path, settings['receipt_folder'])
    receipt_data, _, messages, _ = tf.call(team, 'extract_text', receipt_path)
    if receipt_data is None:
        return {'error': messages[-1]['message'] if messages else "The receipt couldn't be read.", 'messages': messages}
    items, _, _, _ = tf.call(team, 'categorize_items', receipt_data)
    return {'receipt_path': receipt_path, 'items': records(items), 'preview': receipt_path}


def api_cancel_scan(query, body):
    # The user closed the review without saving: remove the copy load_receipt put in the receipt folder
    settings = load_settings()
    path = body.get('receipt_path', '')
    folder = os.path.realpath(settings['receipt_folder'])
    if path and os.path.realpath(path).startswith(folder + os.sep) and os.path.exists(path):
        saved = pd.read_csv(team.EXPENSES_FILE) if os.path.exists(team.EXPENSES_FILE) else pd.DataFrame(columns=['receipt_file'])
        if os.path.basename(path) not in set(saved['receipt_file']):
            os.remove(path)
    return {'ok': True}


def api_save_receipt(query, body):
    # Brennan's save_receipt, then Matt's flag_unmatched to see if a flagged bank charge just got its receipt
    settings = load_settings()
    items = pd.DataFrame(body['items'])[['date', 'vendor', 'item', 'category', 'amount']]
    items['amount'] = items['amount'].astype(float)
    year = int(str(items['date'][0])[:4])
    start, end = date(year, 1, 1), date(year, 12, 31)

    before = flagged_for(all_expenses(settings), start, end)
    saved, _, messages, _ = tf.call(team, 'save_receipt', items, body['receipt_path'], settings['receipt_folder'])
    after = flagged_for(all_expenses(settings), start, end)

    before_keys = set(zip(before['date'], before['vendor'], before['amount']))
    after_keys = set(zip(after['date'], after['vendor'], after['amount']))
    cleared = [{'date': d, 'vendor': v, 'amount': a} for (d, v, a) in before_keys - after_keys]
    return {'messages': messages, 'cleared': cleared, 'total': round(float(items['amount'].sum()), 2)}


def api_sync(query, body):
    _, printed, messages, _ = tf.call(team, 'sync_bank_transactions')                     # Matt
    return {'result': first_line(printed), 'messages': messages}


def api_connect_bank(query, body):
    if os.path.exists(team.PLAID_FILE):
        return {'result': 'Your bank is already connected.'}
    tf.call(team, 'connect_bank')                                                        # Matt
    _, printed, _, _ = tf.call(team, 'sync_bank_transactions')
    return {'result': first_line(printed)}


def api_rebuild_demo(query, body):
    _, printed, _, _ = tf.call(team, 'make_demo_expenses', int(body.get('year', date.today().year)))   # Matt
    return {'result': printed.strip()}


def wrapped_stats(query_or_body):
    settings = load_settings()
    year = int(query_or_body.get('year', date.today().year))
    month = query_or_body.get('month') or None
    month = int(month) if month else None
    stats, _, _, _ = tf.call(team, 'calculate_wrapped_stats', all_expenses(settings), year, month)    # Brennan
    return stats


def clean(value):
    if isinstance(value, float) and math.isnan(value):
        return None
    if hasattr(value, 'item'):
        return value.item()
    return value


def api_wrapped(query, body):
    flat = {key: values[0] for key, values in query.items()}
    stats = wrapped_stats(flat)
    if stats is None:
        return {'stats': None}
    identity, _, _, _ = tf.call(team, 'spending_identity', stats)                        # Brennan
    text, _, _, _ = tf.call(team, 'wrapped_text', stats, identity)                       # Brennan
    cards = []
    for line in text.split('\n'):
        if line.strip():
            heading, _, words = line.partition(': ')
            cards.append({'heading': heading if words else '', 'text': words or heading})
    return {'stats': {key: clean(value) for key, value in stats.items()}, 'identity': identity, 'cards': cards, 'text': text}


def api_wrapped_insights(query, body):
    stats = wrapped_stats(body)
    insights, _, _, _ = tf.call(team, 'get_ai_insights', stats)                          # Matt (Claude API)
    return {'insights': insights}


def api_wrapped_email(query, body):
    settings = load_settings()
    stats = wrapped_stats(body)
    identity, _, _, _ = tf.call(team, 'spending_identity', stats)
    text, _, _, _ = tf.call(team, 'wrapped_text', stats, identity)
    insights = body.get('insights') or tf.call(team, 'get_ai_insights', stats)[0]
    _, _, messages, _ = tf.call(team, 'send_wrapped_email', settings['email'], text, insights, stats['period'])   # Matt
    return {'sent_to': settings['email'], 'messages': messages}


def api_weekly_email(query, body):
    # Matt's send_weekly_email with David's savings score and his category chart attached
    settings = load_settings()
    expenses = all_expenses(settings)
    end = date.fromisoformat(body.get('end_date') or date.today().isoformat())
    start = end - timedelta(days=6)

    score = 3
    if savings_ready(settings):
        prediction, _, _, _ = tf.call(team, 'predict_savings', expenses, settings['monthly_income'], settings['savings_goal'], settings['savings_deadline'])
        score = prediction['score']

    chart_files = []
    week = selected_expenses(expenses, start, end)
    if len(week) > 0:
        tf.set_date_range(team, start, end)
        _, _, _, charts = tf.call(team, 'plot_spending_by_category', week)
        if charts:
            os.makedirs(UPLOAD_DIR, exist_ok=True)
            chart_path = os.path.join(UPLOAD_DIR, f'Spending by category {start} to {end}.png')
            with open(chart_path, 'wb') as file:
                file.write(base64.b64decode(charts[0]['png']))
            chart_files.append(chart_path)

    _, printed, messages, _ = tf.call(team, 'send_weekly_email', settings['email'], expenses, score, chart_files, end_date=end)
    return {'sent_to': settings['email'], 'preview': printed.strip(), 'messages': messages}


def api_choose_folder(query, body):
    # The Mac's own folder picker (the app can't open Brennan's tkinter window from the server)
    script = 'POSIX path of (choose folder with prompt "Choose the folder for your receipts")'
    result = subprocess.run(['osascript', '-e', script], capture_output=True, text=True)
    folder = result.stdout.strip().rstrip('/')
    return {'folder': folder}


def api_ping(query, body):
    global last_ping
    last_ping = time.time()
    return {'ok': True}


ROUTES = {
    ('GET', '/api/state'): api_state,
    ('POST', '/api/settings'): api_save_settings,
    ('GET', '/api/dashboard'): api_dashboard,
    ('GET', '/api/transactions'): api_transactions,
    ('GET', '/api/receipts'): api_receipts,
    ('GET', '/api/insights'): api_insights,
    ('GET', '/api/savings'): api_savings,
    ('POST', '/api/scan'): api_scan,
    ('POST', '/api/scan/cancel'): api_cancel_scan,
    ('POST', '/api/scan/save'): api_save_receipt,
    ('POST', '/api/sync'): api_sync,
    ('POST', '/api/connect-bank'): api_connect_bank,
    ('POST', '/api/demo/rebuild'): api_rebuild_demo,
    ('GET', '/api/wrapped'): api_wrapped,
    ('POST', '/api/wrapped/insights'): api_wrapped_insights,
    ('POST', '/api/wrapped/email'): api_wrapped_email,
    ('POST', '/api/weekly-email'): api_weekly_email,
    ('POST', '/api/choose-folder'): api_choose_folder,
    ('GET', '/api/ping'): api_ping,
}


# --------------------------------------------------
# Web server plumbing
# --------------------------------------------------

def allowed_file(path):
    # Only receipts can be opened: the receipt folder, the demo receipts and the upload folder
    real = os.path.realpath(path)
    folders = [load_settings()['receipt_folder'], DEMO_RECEIPTS_DIR, UPLOAD_DIR]
    return any(real.startswith(os.path.realpath(folder) + os.sep) for folder in folders) and os.path.isfile(real)


class Handler(BaseHTTPRequestHandler):
    def log_message(self, format, *args):
        pass

    def send_json(self, data, status=200):
        payload = json.dumps(data, default=lambda value: clean(value) if hasattr(value, 'item') else str(value)).encode('utf-8')
        self.send_response(status)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(payload)))
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(payload)

    def send_file(self, path):
        with open(path, 'rb') as file:
            payload = file.read()
        self.send_response(200)
        self.send_header('Content-Type', mimetypes.guess_type(path)[0] or 'application/octet-stream')
        self.send_header('Content-Length', str(len(payload)))
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(payload)

    def handle_request(self, method):
        url = urlparse(self.path)
        query = parse_qs(url.query)

        if url.path == '/api/file':
            path = query.get('path', [''])[0]
            if allowed_file(path):
                return self.send_file(path)
            return self.send_json({'error': 'Not found'}, 404)

        route = ROUTES.get((method, url.path))
        if route:
            body = {}
            if method == 'POST':
                length = int(self.headers.get('Content-Length', 0))
                if length:
                    body = json.loads(self.rfile.read(length))
            try:
                return self.send_json(route(query, body))
            except Exception as error:
                return self.send_json({'error': f'{type(error).__name__}: {error}'}, 500)

        # The app's screens (web folder)
        name = 'index.html' if url.path in ('/', '') else url.path.lstrip('/')
        path = os.path.realpath(os.path.join(WEB_DIR, name))
        if path.startswith(os.path.realpath(WEB_DIR) + os.sep) and os.path.isfile(path):
            return self.send_file(path)
        return self.send_json({'error': 'Not found'}, 404)

    def do_GET(self):
        self.handle_request('GET')

    def do_POST(self):
        self.handle_request('POST')


def close_when_window_closes(server):
    # The app window pings every few seconds. When it's closed for a minute, the server stops too.
    while True:
        time.sleep(10)
        if time.time() - last_ping > 60:
            server.shutdown()
            return


if __name__ == '__main__':
    server = ThreadingHTTPServer(('127.0.0.1', PORT), Handler)
    if '--stay-open' not in sys.argv:
        threading.Thread(target=close_when_window_closes, args=(server,), daemon=True).start()
    print(f'Kept is running at http://127.0.0.1:{PORT}', flush=True)
    server.serve_forever()
