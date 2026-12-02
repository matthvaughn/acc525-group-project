# --------------------------------------------------
# Task: Send Weekly Analysis
# Owner: Matt
# --------------------------------------------------

# --------------------------------------------------
# Import packages
# --------------------------------------------------

import pandas as pd
import requests
import json
import smtplib
from email.message import EmailMessage
from datetime import datetime


# --------------------------------------------------
# Check if it's Saturday morning
# --------------------------------------------------

def is_saturday_morning():
    pass


# --------------------------------------------------
# Get bank transactions from the Plaid API
# --------------------------------------------------

def get_bank_transactions(start_date, end_date):
    # requests.post to Plaid with the keys from config.py. Return a DataFrame of withdrawals.
    pass


# --------------------------------------------------
# Match receipts to bank withdrawals
# --------------------------------------------------

def flag_unmatched(expenses, transactions):
    # Withdrawals with no matching receipt get saved to data/flagged.csv (date, vendor, amount).
    pass


# --------------------------------------------------
# Send the weekly email
# --------------------------------------------------

def send_weekly_email(user_email, summary, score, chart_files):
    # Spending summary, savings score and this week's charts.
    pass
