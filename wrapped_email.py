# --------------------------------------------------
# Task: Export Annual Expense "Wrapped"
# Owner: Matt
# --------------------------------------------------

# --------------------------------------------------
# Import packages
# --------------------------------------------------

import requests
import json
import smtplib
from email.message import EmailMessage


# --------------------------------------------------
# Get 3 spending insights from the Claude API
# --------------------------------------------------

def get_ai_insights(stats):
    # requests.post to the Claude API with the key from config.py. Return 3 tips.
    pass


# --------------------------------------------------
# Format and send the Wrapped email
# --------------------------------------------------

def send_wrapped_email(user_email, text, insights):
    # Format the Wrapped text and insights into a flashy HTML email and send it.
    pass


def send_app_notification(message):
    pass
