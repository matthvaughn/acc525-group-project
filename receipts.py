# --------------------------------------------------
# Task: Extract Text From Receipt
# Owner: Brennan
# --------------------------------------------------

# --------------------------------------------------
# Import packages
# --------------------------------------------------

from analyticskit import *
import pandas as pd
import requests
import json
import os

# Spending categories every receipt line item is sorted into
CATEGORIES = ['Groceries', 'Dining', 'Gas', 'Shopping', 'Bills', 'Entertainment', 'Health', 'Other']


# --------------------------------------------------
# Upload a receipt and convert it to a PDF
# --------------------------------------------------

def load_receipt(file_path):
    # Accept a JPEG or PDF. If it's a JPEG, convert it to a PDF.
    # Return the path to the PDF.
    pass


# --------------------------------------------------
# Extract the receipt's data as text
# --------------------------------------------------

def extract_text(pdf_path):
    # Send the receipt to the Claude API with requests.post (key in config.py).
    # Ask for the date, vendor, line items and amounts back as JSON.
    pass


# --------------------------------------------------
# Categorize each line item
# --------------------------------------------------

def categorize_items(receipt_data):
    # Return a DataFrame with one row per line item and a category from CATEGORIES.
    # (The same Claude API call can suggest each item's category.)
    pass


# --------------------------------------------------
# Ask the user to confirm or edit the categories
# --------------------------------------------------

def confirm_categories(items):
    # Show the categories to the user, let them edit any, and return the confirmed DataFrame.
    pass


# --------------------------------------------------
# Save the receipt and its data
# --------------------------------------------------

def save_receipt(items, pdf_path, receipt_folder):
    # Rename the PDF "date - vendor - amount.pdf" and move it to the user's receipt folder.
    # Add the line items to data/expenses.csv (columns listed in data/README.md).
    pass


def process_receipt(file_path, receipt_folder):
    # Run every step above in order. The app calls this when the user uploads a receipt.
    pass
