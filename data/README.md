# Data files

Every task reads and writes these CSV files, so we all use the same column names. The CSVs hold personal spending data, so `.gitignore` keeps them out of GitHub. Only this README gets pushed.

## `expenses.csv`: one row per receipt line item

Written by `receipts.py`. Read by `analysis.py`, `savings.py`, `weekly_email.py` and `wrapped.py`.

| Column | Example | Notes |
| --- | --- | --- |
| `date` | 2026-12-01 | Purchase date |
| `vendor` | Costco | Store name |
| `item` | Milk | Line item from the receipt |
| `category` | Groceries | One of `CATEGORIES` in `receipts.py` |
| `amount` | 4.99 | Number, no `$` |
| `receipt_file` | 2026-12-01 - Costco - 84.12.pdf | Saved receipt in the user's receipt folder |

## `settings.csv`: one row with the user's settings

Written by `app.py` when the user enters them.

| Column | Example |
| --- | --- |
| `monthly_income` | 3500 |
| `savings_goal` | 2000 |
| `savings_deadline` | 2027-06-01 |
| `receipt_folder` | /Users/name/Documents/Receipts |
| `user_email` | name@example.com |

## `flagged.csv`: bank withdrawals with no matching receipt

Written by `weekly_email.py`.

| Column | Example |
| --- | --- |
| `date` | 2026-12-03 |
| `vendor` | Unknown Merchant |
| `amount` | 49.99 |
