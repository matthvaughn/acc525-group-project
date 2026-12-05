# Claude Coding Time Log

This log tracks the time Claude (AI) spends working on this project. Each entry runs from when Claude starts on a request to when it finishes, using the computer's clock. Team members track their own coding time separately.

**Total Claude time: 50.3 min**

| Date | Start | End | Minutes | What Claude did |
| --- | --- | --- | --- | --- |
| 2026-12-01 | 13:37:22 | 13:38:01 | 0.7 | Set up the GitHub repo, README, .gitignore and this time log |
| 2026-12-01 | 13:41:55 | 13:43:25 | 1.5 | Studied the class notebooks; set up the repo with Professor Lee's app distribution template, class-style README and coding style |
| 2026-12-01 | 21:23:17 | 21:23:29 | 0.2 | Invited bleonar4 to the repo |
| 2026-12-01 | 21:23:58 | 21:24:06 | 0.1 | Invited dtaylo18 to the repo |
| 2026-12-01 | 21:26:59 | 21:27:09 | 0.2 | Tried to open the project plan (blocked by macOS in the Messages folder) |
| 2026-12-01 | 21:27:30 | 21:29:51 | 2.4 | Organized the repo around the project plan: one file per task with function stubs, shared data formats, plan doc, config example; set up Claude API for receipts |
| 2026-12-01 | 21:31:22 | 21:31:29 | 0.1 | Checked that all changes were pushed |
| 2026-12-02 | 09:36:37 | 09:36:48 | 0.2 | Checked whether the project can be one Jupyter notebook |
| 2026-12-02 | 09:37:32 | 09:38:33 | 1.0 | Combined the task files into one Jupyter notebook and updated the docs |
| 2026-12-02 | 10:02:07 | 10:02:25 | 0.3 | Found the cause of the analyticskit import error |
| 2026-12-02 | 10:05:34 | 10:05:47 | 0.2 | Reviewed and pushed Matt's Saturday check |
| 2026-12-02 | 10:06:02 | 10:06:09 | 0.1 | Pulled the latest changes |
| 2026-12-02 | 10:04:24 | 10:06:49 | 2.4 | (Brennan) Wrote the receipt upload step: select_receipt and load_receipt (JPEG/PNG to PDF), added Pillow, tested with sample receipts |
| 2026-12-02 | 10:24:00 | 10:25:30 | 1.5 | Pulled Matt's Saturday check and re-applied Brennan's receipt upload work on top |
| 2026-12-02 | 10:43:40 | 10:45:20 | 1.6 | (Brennan) Limited the receipt upload step to class material: removed Pillow, copy receipts with shutil instead of converting to PDF |
| 2026-12-02 | 17:14:41 | 17:17:54 | 3.2 | Coded Brennan's sections (Extract Text From Receipt, Annual Wrapped) from the plan and class notes, tested them with sample data (times in UTC) |
| 2026-12-02 | 11:32:35 | 11:37:49 | 5.2 | (Brennan) Pulled the team's changes and kept Brennan's class-only version of the Brennan sections over the PR #1 code; removed Pillow and base64 |
| 2026-12-02 | 11:41:33 | 11:42:24 | 0.8 | (Brennan) Wrote extract_text: sends the receipt to the Claude API with requests.post and reads the answer line by line; tested offline with fake API replies |
| 2026-12-02 | 11:56:08 | 11:56:44 | 0.6 | (Brennan) Wrote categorize_items and marked where the Claude API key goes (config.py) |
| 2026-12-02 | 12:17:10 | 12:17:22 | 0.2 | (Brennan) Checked for team changes, committed and pushed extract_text and categorize_items |
| 2026-12-02 | 12:20:23 | 12:22:26 | 2.0 | (Brennan) Wrote confirm_categories with class pop-ups (single_input, show_message); tested with scripted answers |
| 2026-12-02 | 12:30:10 | 12:30:38 | 0.5 | (Brennan) Checked for team changes, cleared error outputs, committed and pushed confirm_categories |
| 2026-12-04 | 09:07:09 | 09:12:50 | 5.7 | (Brennan) Wrote save_receipt, process_receipt and load_saved_expenses with a receiptid column for David's code; tested end to end with David's functions |
| 2026-12-04 | 09:34:20 | 09:36:28 | 2.1 | (Brennan) Added select_receipt_folder: guided pop-ups for choosing or creating the receipt folder; tested every path |
| 2026-12-04 | 09:42:01 | 09:45:12 | 3.2 | (Brennan) Found why the receipt folder was empty (a duplicate's copy was deleted); fixed it and switched to a browse-for-folder window |
| 2026-12-04 | 09:52:42 | 09:53:33 | 0.8 | (Brennan) Cleared receipt outputs, committed and pushed the save step; wrote is_wrapped_day to match Matt's Saturday check |
| 2026-12-04 | 10:15:45 | 10:16:50 | 1.1 | (Brennan) Wrote calculate_wrapped_stats and spending_identity with class pandas tools; tested on David's sample data and saved-receipt data |
| 2026-12-04 | 10:34:39 | 10:34:59 | 0.3 | (Brennan) Committed and pushed is_wrapped_day, calculate_wrapped_stats and spending_identity |
| 2026-12-05 | 14:43:20 | 14:45:16 | 1.9 | (Brennan) Pulled team changes; added the monthly Wrapped (is_monthly_wrapped_day, month option in calculate_wrapped_stats, monthly_wrapped_stats) and noted it in the plan |
| 2026-12-05 | 14:52:03 | 14:52:57 | 0.9 | (Brennan) Restored config_example.py, cleared outputs, committed and pushed the monthly Wrapped |
| 2026-12-05 | 15:42:54 | 15:44:27 | 1.6 | (Brennan) Wrote wrapped_text for the yearly and monthly Wrapped; tested on sample data |
| 2026-12-05 | 15:46:09 | 15:50:30 | 4.4 | (Brennan) Pulled Matt's Wrapped export, weekly email and demo receipt commits; committed and pushed wrapped_text |
| 2026-12-05 | 15:51:51 | 15:52:34 | 0.7 | (Brennan) Changed wrapped_text to one "Heading: text" line per card so it works with send_wrapped_email; tested yearly and monthly |
| 2026-12-05 | 15:53:00 | 15:53:40 | 0.7 | (Brennan) Pulled (no new changes), committed and pushed the wrapped_text fix |
| 2026-12-05 | 16:23:04 | 16:24:56 | 1.9 | (Brennan) Pulled Matt's demo receipts and real-data changes; committed and pushed the Brennan test line and file name edits |
