# --------------------------------------------------
# Task: Analyze and Visualize Data
# Owner: David
# --------------------------------------------------

# --------------------------------------------------
# Import packages
# --------------------------------------------------

import pandas as pd
import matplotlib.pyplot as plt


# --------------------------------------------------
# Load expenses for the selected time period
# --------------------------------------------------

def load_expenses(start_date, end_date):
    # Read data/expenses.csv and keep only rows between start_date and end_date.
    pass


# --------------------------------------------------
# Charts and totals for the selected time period
# --------------------------------------------------

def plot_expense_history(expenses):
    # Line chart of spending over time.
    pass


def total_spending(expenses):
    pass


def plot_spending_by_category(expenses):
    pass


def plot_spending_by_vendor(expenses):
    pass


def plot_expected_vs_actual(expenses, monthly_income, savings_goal):
    # Compare what the user expected to spend with what they actually spent.
    pass


# --------------------------------------------------
# Yearly view and next month's forecast
# --------------------------------------------------

def plot_categories_by_month(expenses, year):
    # If the user selects a whole year, show every category by month.
    pass


def expected_spending_next_month(expenses):
    pass
