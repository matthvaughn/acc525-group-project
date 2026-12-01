# ACC 525 Group Project

Group project for ACC 525 (Advanced Analytics).

**Team:** Matt, Brennan, David

## Project

_Details coming soon._

## How this repo is set up

This repo follows the same steps we used in class (RPA Part 3). It uses Professor Lee's [app distribution template](https://github.com/joshlee84/app-distribution-template), so GitHub can turn our script into a double-clickable Windows and Mac app.

| File | What it's for |
| --- | --- |
| `app.py` | Our Python script (the whole program) |
| `requirements.txt` | The packages our script imports, one per line (for example `pandas`) |
| `app.toml` | The app's name and build settings |
| `TIME_LOG.md` | Claude's coding time |
| `.github/`, `scripts/`, `assets/` | Template files that build the app (don't edit) |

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
