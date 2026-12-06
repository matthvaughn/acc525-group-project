# Kept: the app for our budgeting project

Kept is the desktop app for **Group Project.ipynb**. It doesn't have its own copy of our code. Every time it opens, it reads the notebook and loads our functions (`flag_unmatched`, `predict_savings`, `wrapped_text`, ...). When anyone updates a function in the notebook, the app uses the new version the next time it opens.

## Open it

**First time on your Mac** (once per computer, from the project folder):

```
git pull
pip install -r requirements.txt
python3 kept_app/make_mac_app.py
```

You also need your own `config.py` in the project folder (copy `config_example.py` and fill it in), the same one the notebook uses.

That builds **Kept.app** with PyInstaller (the same tool as Prof. Lee's app template) and puts it in your Applications folder. It takes a few minutes. Then open it like any app:
- Spotlight: Cmd+Space, type **Kept**
- To keep it in the Dock: while it's open, right-click the Kept icon in the Dock → Options → **Keep in Dock**

Kept opens in its own window. Closing the window (or Cmd+Q) quits it.

Use the same Python your notebook uses, since the build packs in pandas, matplotlib, requests and analyticskit. The app still reads the notebook, your data and `config.py` from the project folder every time it opens, so code changes show up without rebuilding. Run `make_mac_app.py` again only if you move the project folder, change a file in `kept_app`, or the notebook starts importing a new package.

**Without building the app:** `python3 kept.py`

## Which function powers each screen

Click **How it works** (top right) and every card shows the function behind it and who wrote it.

| Screen | What it shows | Team functions |
|---|---|---|
| **Home** | Total spent, savings score, missing receipts, daily budget, forecast, categories, merchants, this week's target, weekly email | `load_expenses`, `expense_history`, `predict_savings`, `savings_score`, `flag_unmatched`, `expected_spending_next_month`, `plot_spending_by_category`, `plot_spending_by_vendor`, `weekly_targets`, `send_weekly_email`, `is_saturday_morning` |
| **Scan** | Drop a receipt (or pick a demo one), watch it get read, fix categories, save | `load_receipt`, `extract_text`, `categorize_items`, `save_receipt`, then `flag_unmatched` to show which bank charge it cleared |
| **Transactions** | Plaid bank history, with each charge marked Has receipt / Needs receipt / No receipt needed / Money in | `get_saved_transactions`, `sync_bank_transactions`, `connect_bank`, `flag_unmatched`, `NOT_PURCHASES` |
| **Receipts** | Every receipt with its line items and the original file | `load_saved_expenses`, `make_demo_expenses` |
| **Insights** | Monthly spending by category, next month's forecast, planned vs. actual, and David's matplotlib charts | `plot_categories_by_month`, `expected_spending_next_month`, `plot_expected_vs_actual`, `plot_spending_by_category`, `plot_spending_by_vendor` |
| **Savings** | Goal progress, score, daily limit, all weekly targets | `predict_savings`, `savings_score`, `spending_per_day`, `weekly_targets` |
| **Wrapped** | Story-style Spending Wrapped, 3 tips from Claude, email it | `calculate_wrapped_stats`, `monthly_wrapped_stats`, `spending_identity`, `wrapped_text`, `get_ai_insights`, `send_wrapped_email`, `is_wrapped_day`, `is_monthly_wrapped_day` |
| **Settings** | Name, email, income, savings goal, receipts folder, bank sync, demo data, weekly email, dark mode | `load_settings`, `save_settings`, `connect_bank`, `sync_bank_transactions`, `make_demo_expenses`, `send_weekly_email` |

## What's in this folder

| File | What it does |
|---|---|
| `team_functions.py` | Loads our functions from the notebook. It runs only imports, functions and ALL_CAPS settings, and skips test lines like `print(...)` and `send_weekly_email(...)`. Pop-ups (`show_message`) become messages in the app, and `plt.show()` charts become images. |
| `server.py` | A small local web server inside the app (only this computer can reach it). Each screen asks it for data, and it calls our functions to get it. |
| `web/` | The screens: `index.html` (layout), `styles.css` (look), `app.js` (each page). |
| `kept.py` | Opens the Kept window (pywebview) and starts the server inside it. This is what Kept.app runs. |
| `make_icon.py` | Draws the icon (`web/icon.png` and `Kept.icns`). |
| `make_mac_app.py` | Builds `Kept.app` with PyInstaller and installs it in Applications. |

Your settings are saved in `data/settings.csv` by `load_settings` and `save_settings` (the notebook's Create User Interface section), which never goes to GitHub, the same as the rest of `data/`. Passwords and keys stay in `config.py`, and the app never shows them.

## Functions we could add to the notebook

The app needed a few small things that our notebook doesn't have yet. For now they're handled inside `server.py` as app code. If the team agrees, we can move any of these into the notebook as real project functions:

1. **`match_receipts(expenses, transactions)`** (flagged unmatched). `flag_unmatched` returns only the charges with no receipt. The Transactions screen also needs to know which charges *did* match, so `server.py` works that out itself. One function that returns both would keep the matching rules in one place.
2. **Date parameters for David's charts.** `plot_spending_by_category` and `plot_spending_by_vendor` read `start_picker.value` and `end_picker.value` (the notebook's date pickers) for their titles. The app has to fake those pickers. Passing `start_date` and `end_date` in would make the charts work anywhere.
3. **`group_receipts(expenses)`**. This would make one row per receipt (date, store, total, items) from the item-level expenses. The Receipts screen and the weekly email both need it.
4. **`save_chart(file_name)`**. `send_weekly_email` takes chart files, but our chart functions only show charts. A helper that saves the current chart as a PNG would let the notebook attach charts too, which the app already does.
