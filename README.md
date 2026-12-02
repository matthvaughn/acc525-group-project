# ACC 525 Group Project

Group project for ACC 525 (Advanced Analytics).

**Team:** Matt, Brennan, David

## Project

A budgeting app that builds expense tracking from photos of receipts. It categorizes spending, shows charts, tracks savings goals, flags bank withdrawals with no receipt, sends a weekly email, and ends the year with a Spotify Wrapped–style spending report. The full plan (waiting for approval) is in [`docs/PROJECT_PLAN.md`](docs/PROJECT_PLAN.md).

## How this repo is set up

This repo follows the same steps we used in class (RPA Part 3). It uses Professor Lee's [app distribution template](https://github.com/joshlee84/app-distribution-template), so GitHub can turn our code into a double-clickable Windows and Mac app.

| File | What it's for |
| --- | --- |
| `Group Project.ipynb` | Our whole project, with one section per task |
| `data/README.md` | Column names for the shared CSV files. Read this before you code. |
| `config_example.py` | Template for `config.py`, where keys and passwords go |
| `docs/` | The project plan |
| `TIME_LOG.md` | Claude's coding time |
| `app.py` | Copy of the notebook's code, used only to build the double-clickable app |
| `requirements.txt` | The packages our code imports, one per line |
| `app.toml` | The app's name and build settings |
| `.github/`, `scripts/`, `assets/` | Template files that build the app (don't edit) |

| Notebook section | Owner |
| --- | --- |
| Create User Interface, Export Data to User Interface | Matt |
| Send Weekly Analysis, Export Annual Expense "Wrapped" | Matt |
| Extract Text From Receipt, Create an Annual Expense "Wrapped" | Brennan |
| Analyze and Visualize Data, Create Savings Tracker | David |

The sections have starter functions for the plan's steps, and the user interface sections have comments for now.

## Working in one notebook

- Only one person edits `Group Project.ipynb` at a time. Pull, edit your section, push, then tell the group.
- Clear the outputs before you commit (the **Clear All Outputs** button in VS Code), so no spending data ends up on GitHub.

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

To build the app, copy the notebook's code into `app.py`, commit and push it, then tag a new version (`v1.0.1`, `v1.0.2`, and so on for later builds):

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
