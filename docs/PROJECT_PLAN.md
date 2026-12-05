# Project Plan

**Status:** Waiting for Professor Lee's approval. Expect changes. The original Word doc is [`Python Project.docx`](Python%20Project.docx).

## Purpose

A budgeting app that helps the average consumer improve spending habits and spending awareness in fun ways. It builds expense tracking and analytics from nothing but images of receipts. The user enters income, savings goals and expense receipts. The program categorizes and saves each receipt, builds analytics, gives savings targets and suggestions, flags bank withdrawals that don't match a receipt (possible fraud or unexpected expenses), and sends a weekly email update. At the end of the year it sends a fun expense report formatted like Spotify Wrapped.

## Who does what

Every task is a section in `Group Project.ipynb`.

| Task | Owner |
| --- | --- |
| Create User Interface | Matt |
| Export Data to User Interface | Matt |
| Send Weekly Analysis | Matt |
| Export Annual Expense "Wrapped" | Matt |
| Extract Text From Receipt | Brennan |
| Create an Annual Expense "Wrapped" | Brennan |
| Analyze and Visualize Data | David |
| Create Savings Tracker | David |

## Tasks

### Create User Interface (Matt)
- Option to upload a JPEG or PDF of a receipt
- Boxes to display data visualizations
- Selection for the date range of expenses
- User enters a directory for the paper trail
- Option to enter savings goals
- Option to enter monthly/annual expected income

### Extract Text From Receipt (Brennan)
- Upload a JPEG or PDF of a receipt
- Convert the receipt to a PDF
- Extract the data as text
- Categorize each line item
- Send a notification asking the user to confirm categories
- Edit categories as needed
- Confirm categories
- Export date, vendor, categories and amounts to a pandas DataFrame
- Save the receipt PDF as "date – vendor – amount"

### Analyze and Visualize Data (David)
- Let the user select a time period
- For the selected time period, display:
    - expense history
    - total spending
    - spending by category
    - spending by vendor
    - expected spending compared to actual spending
- If the user selects a year, display all categories by month
- Display expected spending for the next calendar month

### Create Savings Tracker (David)
- Use the expected income and savings target to calculate spending per day
- Create a savings tracker score (1–5) based on actual vs. necessary savings
- Create a savings predictor by comparing expected and actual spending to planned spending and the savings target
- Divide the savings goal into manageable weekly targets, with motivational quotes and a tracker toward these targets

### Export Data to User Interface (Matt)
- DataFrames and visualizations are exported to and displayed on the user interface

### Send Weekly Analysis (Matt)
- Check the current date. If it's Saturday morning:
    - Connect to the Plaid API to view the bank statement
    - Match expenses with account withdrawals
    - Flag and save the date, vendor and amount of unmatched withdrawals
    - Email the user a spending summary, savings tracker score and the week's visualizations

### Create an Annual Expense "Wrapped" (Brennan)
- If it's December 31st or a special request is made:
    - Calculate total money spent in the calendar year
    - Calculate top vendor
    - Calculate largest category
    - Calculate largest purchase
    - Calculate the purchase that takes the largest percentage of a category
    - Calculate the month with the most expenses
    - Give the user a spending "identity" based on the results
- On the 1st of each month, make the same Wrapped for the month that just ended (spending per day uses that month's days, and the "spending era" is the day with the most spending)
- Print:
    - **Your year in spending:** "You spent $X this year. That's $Y per day to keep your life running—and occasionally buy snacks."
    - **Your top merchant:** "Your #1 artist was [merchant]. You spent $X there. They should probably know your name."
    - **Your top genre:** "Your top category was [category], at X% of your spending."
    - **Your breakout hit:** "Your biggest single purchase was [purchase] for $X."
    - **Your spending era:** "In [month], you entered your 'apparently everything costs money' era."
    - **Your repeat track:** "You made [number] purchases at [merchant]. At this point, it's a situationship."
    - **Your plot twist:** "You spent $X on [unexpected category]. We did not see that coming."
    - **Your finale:** a playful title based on the numbers, like The Convenience Store Headliner, The Subscription Collector or The Grocery Cart Optimist.

### Export Annual Expense "Wrapped" (Matt)
- Format the Wrapped text into a flashy email
- Send the Wrapped email (the year's Wrapped on December 31st, and last month's Wrapped on the 1st of each month)
- Send an app notification
- Create a button in the app to view or generate the Wrapped
- Connect to the Claude API to provide 3 annual insights to improve spending habits

## Class topics covered

| Class topic | Where |
| --- | --- |
| Import, merge and clean data with pandas | Extract Text From Receipt, Analyze and Visualize Data, Send Weekly Analysis (matching receipts to bank data) |
| Data analysis with Matplotlib | Analyze and Visualize Data, Create Savings Tracker |
| Robotic process automation | Renaming and filing receipts, user input pop-ups, weekly and Wrapped emails, building the app with GitHub |
| Web analytics (APIs) | Plaid and Claude APIs with `requests` |

## Decisions

- **Reading receipts uses the Claude API.** The class PDF tool (`get_pdf`) reads form fields, not text from a photo. Instead, the Extract Text From Receipt section sends the receipt to the Claude API with `requests.post`, the same way class called APIs, and gets back the date, vendor, line items and suggested categories. The same key also powers the Wrapped insights. Matt supplies the API key and will delete it after the project.
- **One notebook.** The whole project is in `Group Project.ipynb`, like our class projects. Separate files are only for data, keys and building the app.

## Open questions

- **Plaid.** Plaid's free sandbox has realistic fake bank data, which works for a demo. Real bank data requires Plaid's approval.
- **Saturday email and December 31st Wrapped.** These only run if the app is open at those times, unless we schedule it to run automatically.
- **App notification.** Pop-ups with `show_message` from `analyticskit` may be enough.
