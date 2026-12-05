# Data files

Every task reads and writes these CSV files, so we all use the same column names. The CSVs hold personal spending data, so `.gitignore` keeps them out of GitHub. Only this README gets pushed.

## `expenses.csv`: one row per receipt line item

Written by the Extract Text From Receipt section (`save_receipt`). Load it with `expenses = load_saved_expenses()`. Read by the analysis, savings, weekly email and Wrapped sections.

| Column | Example | Notes |
| --- | --- | --- |
| `date` | 2026-12-01 | Purchase date |
| `receiptid` | R1001 | Same ID on every line item from one receipt (David's analysis groups by it) |
| `vendor` | Costco | Store name |
| `item` | Milk | Line item from the receipt |
| `category` | Groceries | One of `CATEGORIES` in the notebook |
| `amount` | 4.99 | Number, no `$` |
| `receipt_file` | 2026-12-01 - Costco - 84.12.pdf | Saved receipt in the user's receipt folder |

## `settings.csv`: one row with the user's settings

Written by the Create User Interface section when the user enters them.

| Column | Example |
| --- | --- |
| `monthly_income` | 3500 |
| `savings_goal` | 2000 |
| `savings_deadline` | 2027-06-01 |
| `receipt_folder` | /Users/name/Documents/Receipts |
| `user_email` | name@example.com |

## `flagged.csv`: bank withdrawals with no matching receipt

Written by the Send Weekly Analysis section.

| Column | Example |
| --- | --- |
| `date` | 2026-12-03 |
| `vendor` | Unknown Merchant |
| `amount` | 49.99 |

## `bank_transactions.csv`: every bank transaction from Plaid (the history)

Written by `sync_bank_transactions` in the Send Weekly Analysis section. Each sync adds only what changed since the last one. Read by `get_bank_transactions`, the weekly check and the transaction history page in the user interface.

| Column | Example | Notes |
| --- | --- | --- |
| `transaction_id` | 871olRVvdnto1lv3L68NHdxkgj5leetWbQvzx | Plaid's ID, used to update or remove a transaction |
| `date` | 2026-11-23 | |
| `vendor` | Uber | Store name (Plaid's `merchant_name`, or `name` when that's empty). Same name as the `vendor` column in `expenses.csv` |
| `amount` | 6.33 | Positive = money out, negative = money in |
| `category` | TRANSPORTATION | Plaid's category (`personal_finance_category` → `primary`) |

## `plaid.csv`: the Plaid connection

Written by `connect_bank` (once) and `sync_bank_transactions` (every sync). It holds a key, so never commit it.

| Column | Example | Notes |
| --- | --- | --- |
| `access_token` | access-sandbox-… | The key to the connected bank account |
| `cursor` | CAESJWJX… | Bookmark for where the last sync stopped (empty before the first sync) |

## `demo_expenses.csv`: demo receipts built from the Plaid history

Written by `make_demo_expenses(year)` in the Send Weekly Analysis section, for the presentation. It has the same columns as `expenses.csv`, with one receipt (receipt IDs start with `D`) for every bank purchase in `bank_transactions.csv` that year, dated a day before the bank charge. Loan payments and transfers are skipped. A few small purchases are left without a receipt on purpose, so `flag_unmatched` has something to catch. Kept separate so it never mixes with real scanned receipts. Rebuild it any time by running the cell again.
