"""Keep preview and copy modes on the same plan."""

import shutil
from pathlib import Path

from .planning import Entry, plan
from .reports import report


def organize(source: Path, dest: Path | None = None) -> list[Entry]:
    source = source.resolve(strict=True)
    if not source.is_dir():
        raise ValueError("Select an input folder.")
    if dest is not None and (dest.resolve().is_relative_to(source) or dest.exists()):
        raise ValueError("Choose a NEW folder outside the source.")

    rows = plan(source)
    if dest is None:
        return rows

    dest.mkdir(parents=True, exist_ok=False)
    for row in rows:
        if row.status == "Unique":
            result = dest / row.target
            result.parent.mkdir(exist_ok=True)
            with (source / row.source).open("rb") as src, result.open("xb") as dst:
                shutil.copyfileobj(src, dst)
    report(rows, dest)
    return rows
