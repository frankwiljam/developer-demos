"""File Harbor: preview or copy an inbox into an indexed archive. Python 3.10+."""
import argparse
import csv
import hashlib
import html
import shutil
from pathlib import Path
from tempfile import TemporaryDirectory

GROUPS = {"Photos": ".jpg .jpeg .png .webp", "Documents": ".pdf .docx .txt",
          "Data": ".csv .json .xlsx", "Archives": ".zip .tar .gz"}


def digest(path):
    result = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            result.update(chunk)
    return result.hexdigest()


def plan(source):
    seen, names, rows = {}, set(), []
    for path in sorted(source.rglob("*")):
        if path.is_symlink() or not path.is_file() or not path.resolve().is_relative_to(source):
            continue
        key = digest(path)
        status = "Duplicate" if key in seen else "Unique"
        if key not in seen:
            group = next((g for g, exts in GROUPS.items()
                          if path.suffix.lower() in exts.split()), "Other")
            target = Path(group, path.name)
            index = 1
            while str(target).casefold() in names:
                index += 1
                target = Path(group, f"{path.stem}-{index}{path.suffix}")
            names.add(str(target).casefold())
            seen[key] = target
        rows.append((path.relative_to(source).as_posix(), path.stat().st_size,
                     status, seen[key].as_posix()))
    return rows


def report(rows, dest):
    columns = ["Source", "Bytes", "Status", "Archive path"]
    with (dest / "manifest.csv").open("x", encoding="utf-8-sig", newline="") as out:
        writer = csv.writer(out)
        writer.writerow(columns)
        for row in rows:
            writer.writerow(["'" + v if isinstance(v, str) and v.lstrip().startswith(
                ("=", "+", "-", "@")) else v for v in row])
    count = sum(r[2] == "Unique" for r in rows)
    page = """<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>File Harbor / Archive report</title><style>
body{background:#122c2a;color:#ecf5ed;font:16px/1.6 'Segoe UI',sans-serif;margin:7% auto;width:90%;max-width:970px}
a,small{color:#c3ef81}small{letter-spacing:3px}h1{font-size:clamp(34px,6vw,64px);letter-spacing:-2px;margin:12px 0}
div{overflow:auto;background:#fbfaf1;color:#182f2c;border-radius:14px;margin:28px 0;padding:16px}
table{width:100%;text-align:left;border-collapse:collapse;white-space:nowrap}td,th{padding:12px;border-bottom:1px solid #dfe4dc}
th{color:#506360}tr.dup{background:#ffe5bd}td:nth-child(3){font-weight:bold}</style>
<small>FILE HARBOR / ARCHIVE REPORT</small>"""
    page += f"<h1>{count} unique files</h1>{len(rows)} files scanned · {len(rows)-count} duplicates skipped · Originals preserved"
    page += "<div><table><tr>" + "".join(f"<th>{c}</th>" for c in columns) + "</tr>"
    for row in rows:
        page += '<tr class="dup">' if row[2] == "Duplicate" else '<tr>'
        page += "".join(f"<td>{html.escape(str(v))}</td>" for v in row) + "</tr>"
    page += '</table></div><a href="manifest.csv" download>Download CSV manifest ↓</a></html>'
    (dest / "report.html").write_text(page, encoding="utf-8")


def organize(source, dest=None):
    source = source.resolve(strict=True)
    if not source.is_dir():
        raise ValueError("Select an input folder.")
    if dest is not None and (dest.resolve().is_relative_to(source) or dest.exists()):
        raise ValueError("Choose a NEW folder outside the source.")
    rows = plan(source)
    if dest is not None:
        dest.mkdir(parents=True, exist_ok=False)
        for origin, _, status, target in rows:
            if status == "Unique":
                result = dest / target
                result.parent.mkdir(exist_ok=True)
                with (source / origin).open("rb") as src, result.open("xb") as dst:
                    shutil.copyfileobj(src, dst)
        report(rows, dest)
    return rows


def demo(source):
    for name, data in {"May/orders.csv": "item,qty\nHat,4", "June/orders.csv": "item,qty\nHat,8",
                       "brief.txt": "Design notes", "copies/notes.txt": "Design notes",
                       "settings.json": '{"theme":"light"}', "copies/preferences.json": '{"theme":"light"}',
                       "client/summary.txt": "Summer sales", "old/labels.xml": "<labels/>"}.items():
        file = source / name
        file.parent.mkdir(exist_ok=True)
        file.write_text(data, encoding="utf-8")


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("folder", nargs="?", type=Path, help="Omit to use sample files")
    cli.add_argument("--copy", type=Path, help="New output directory. Default is preview only.")
    args = cli.parse_args()
    try:
        with TemporaryDirectory() as temp:
            if not args.folder:
                demo(Path(temp))
            entries = organize(args.folder or Path(temp), args.copy)
            for original, size, state, target in entries:
                print(f"{state:10} {original} -> {target}")
            print(f"{len(entries)} files.", "Preview only." if not args.copy else args.copy / "report.html")
    except (OSError, ValueError) as error:
        cli.error(str(error))

