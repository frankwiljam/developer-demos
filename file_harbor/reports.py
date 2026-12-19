"""Render a self-contained HTML page and spreadsheet-friendly manifest."""

import csv
from html import escape
from pathlib import Path
from string import Template

from .planning import Entry

TEMPLATES = Path(__file__).parent / "templates"
COLUMNS = ["Source", "Bytes", "Status", "Archive path"]


def safe_cell(value: str | int) -> str | int:
    if isinstance(value, str) and value.lstrip().startswith(("=", "+", "-", "@")):
        return "'" + value
    return value


def render_row(row: Entry) -> str:
    tag = '<tr class="dup">' if row.status == "Duplicate" else "<tr>"
    return tag + "".join(f"<td>{escape(str(v))}</td>" for v in row) + "</tr>"


def report(rows: list[Entry], dest: Path) -> None:
    with (dest / "manifest.csv").open("x", encoding="utf-8-sig", newline="") as out:
        writer = csv.writer(out)
        writer.writerow(COLUMNS)
        for row in rows:
            writer.writerow([safe_cell(v) for v in row])

    count = sum(row.status == "Unique" for row in rows)
    template = Template((TEMPLATES / "report.html").read_text(encoding="utf-8"))
    page = template.substitute(
        styles=(TEMPLATES / "report.css").read_text(encoding="utf-8"),
        unique=count,
        total=len(rows),
        duplicates=len(rows) - count,
        headings="".join(f"<th>{c}</th>" for c in COLUMNS),
        rows="\n          ".join(map(render_row, rows)),
    )
    (dest / "report.html").write_text(page, encoding="utf-8", newline="\n")
