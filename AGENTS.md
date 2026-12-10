# Grant Atlas website edits

Whenever you change the published website, update the “Last updated” date in the homepage overview and its matching meta description in the same commit. This applies to grant data, copy, design, code and assets.

Run `python3 scripts/update_site_date.py` to stamp both dates using the current date in Barcelona. If the user specifies a different date, pass it as `YYYY-MM-DD`. When editing directly on GitHub, make the equivalent changes to both dates in `index.html` using the English format `D Mon YYYY`.

A review that finds no website changes keeps the existing date.
