"""Fictional input for the offline example."""

from pathlib import Path

SAMPLE = {
    "May/orders.csv": "item,qty\r\nHat,4",
    "June/orders.csv": "item,qty\r\nHat,8",
    "brief.txt": "Design notes",
    "copies/notes.txt": "Design notes",
    "settings.json": '{"theme":"light"}',
    "copies/preferences.json": '{"theme":"light"}',
    "client/summary.txt": "Summer sales",
    "old/labels.xml": "<labels/>",
}


def demo(source: Path) -> None:
    for name, data in SAMPLE.items():
        file = source / name
        file.parent.mkdir(exist_ok=True)
        file.write_bytes(data.encode("utf-8"))
