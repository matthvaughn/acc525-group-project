# ACC 525 Group Project

Group project for ACC 525 (Advanced Analytics).

**Team:** Matt, Brennan, David

## Project

A budgeting app that builds expense tracking from photos of receipts. It categorizes spending, shows charts, tracks savings goals, flags bank withdrawals with no receipt, sends a weekly email, and ends the year with a Spotify Wrapped–style spending report. The full plan (waiting for approval) is in [`docs/PROJECT_PLAN.md`](docs/PROJECT_PLAN.md).

## How this repo is set up

This repo follows the same steps we used in class (RPA Part 3). It uses Professor Lee's [app distribution template](https://github.com/joshlee84/app-distribution-template), so GitHub can turn our script into a double-clickable Windows and Mac app.

| File | What it's for | Owner |
| --- | --- | --- |
| `app.py` | The app window. It starts the program and calls everyone's functions. | Matt |
| `receipts.py` | Read a receipt, categorize it and save it | Brennan |
| `analysis.py` | Spending charts and totals | David |
| `savings.py` | Savings score, predictor and weekly targets | David |
| `weekly_email.py` | Saturday email and Plaid bank check | Matt |
| `wrapped.py` | Year-end Wrapped stats and text | Brennan |
| `wrapped_email.py` | Wrapped email and Claude API insights | Matt |
| `data/README.md` | Column names for the shared CSV files. Read this before you code. | Everyone |
| `config_example.py` | Template for `config.py`, where keys and passwords go | Everyone |
| `requirements.txt` | The packages our code imports, one per line | Everyone |
| `app.toml` | The app's name and build settings | |
| `docs/` | The project plan | |
| `TIME_LOG.md` | Claude's coding time | |
| `.github/`, `scripts/`, `assets/` | Template files that build the app (don't edit) | |

Each file has an empty function for every step in the plan. Fill in your own file's functions, and only edit someone else's file after talking to them.

## First-time setup

1. Clone the repo (see below).
2. Copy `config_example.py`, rename the copy `config.py`, and fill in the keys. Get the Claude API key from Matt privately, never through GitHub.

## Using GitHub (Terminal on Mac, PowerShell on PC)

Clone the repo once:

```bash
git clone https://github.com/matthvaughn/acc525-group-project.git
```

Before you start working, get the latest changes:

```bash
git pull
```

When you finish, save and upload your changes:

```bash
git add .
git commit -m "Short description of what you changed"
git push
```

To build the app, tag a new version (`v1.0.1`, `v1.0.2`, and so on for later builds):

```bash
git tag v1.0.0
git push origin v1.0.0
```

The build takes about 5 minutes. Download the app from the repo's **Releases** page.

## Coding style

- Use what we learned in class: `pandas`, `matplotlib`, `selenium`, `scrapy`, `requests` and `analyticskit`.
- Split the code into sections with the same banner comments as class:

  ```python
  # --------------------------------------------------
  # Load the sales data
  # --------------------------------------------------
  ```

- Add short `#` comments where a step isn't obvious. Don't comment every line.

## Coding time

[`TIME_LOG.md`](TIME_LOG.md) tracks the time Claude (AI) spends coding on this project. Each team member tracks their own coding time separately.

## Keep out of this repo

Don't commit passwords, email logins, API keys or personal info. Put them in `config.py`, which is listed in `.gitignore` so Git skips it.
