# --------------------------------------------------
# Tasks: Create User Interface and Export Data to User Interface
# Owner: Matt
# This is the file the app starts from. It calls everyone's functions.
# --------------------------------------------------

# --------------------------------------------------
# Import packages
# --------------------------------------------------

from analyticskit import *
import pandas as pd
import matplotlib.pyplot as plt

import receipts
import analysis
import savings
import weekly_email
import wrapped
import wrapped_email


# --------------------------------------------------
# User settings
# --------------------------------------------------

# Receipt folder (for the paper trail), monthly/annual income and savings goal.
# Saved to data/settings.csv so the user only enters them once.


# --------------------------------------------------
# Main window
# --------------------------------------------------

# Upload a receipt (JPEG or PDF) -> receipts.process_receipt
# Choose a date range for expenses
# Boxes that display the charts and tables from analysis.py and savings.py
# Button to view or generate the Wrapped -> wrapped.py and wrapped_email.py


# --------------------------------------------------
# Automatic checks when the app opens
# --------------------------------------------------

# Saturday morning -> weekly_email.py
# December 31st -> wrapped.py and wrapped_email.py
