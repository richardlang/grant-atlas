"""Update the publication date in the Grant Atlas overview and page description."""

import argparse
import re
from datetime import date, datetime
from pathlib import Path
from zoneinfo import ZoneInfo


MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()
DATE_LABEL = re.compile(r"(?<=Last updated: )[0-9]{1,2} [A-Z][a-z]{2} [0-9]{4}\b")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("date", nargs="?", type=date.fromisoformat,
                        help="Publication date in YYYY-MM-DD format (default: today in Barcelona)")
    published = parser.parse_args().date or datetime.now(ZoneInfo("Europe/Madrid")).date()
    label = f"{published.day} {MONTHS[published.month - 1]} {published.year}"

    homepage = Path(__file__).resolve().parents[1] / "index.html"
    original = homepage.read_text(encoding="utf-8")
    updated, count = DATE_LABEL.subn(label, original)
    if count != 2:
        parser.exit(1, "Expected a 'Last updated' date in the homepage overview and meta description.\n")
    if updated != original:
        homepage.write_text(updated, encoding="utf-8")


if __name__ == "__main__":
    main()
