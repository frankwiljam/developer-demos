"""Determine unique content and assign collision-free archive names."""

import hashlib
from pathlib import Path
from typing import NamedTuple

GROUPS = {
    "Photos": {".jpg", ".jpeg", ".png", ".webp"},
    "Documents": {".pdf", ".docx", ".txt"},
    "Data": {".csv", ".json", ".xlsx"},
    "Archives": {".zip", ".tar", ".gz"},
}


class Entry(NamedTuple):
    source: str
    size: int
    status: str
    target: str


def digest(path: Path) -> str:
    result = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            result.update(chunk)
    return result.hexdigest()


def reserve_name(path: Path, names: set[str]) -> Path:
    group = next(
        (name for name, extensions in GROUPS.items() if path.suffix.lower() in extensions),
        "Other",
    )
    target = Path(group, path.name)
    index = 1
    while str(target).casefold() in names:
        index += 1
        target = Path(group, f"{path.stem}-{index}{path.suffix}")
    names.add(str(target).casefold())
    return target


def plan(source: Path) -> list[Entry]:
    source = source.resolve(strict=True)
    seen: dict[str, Path] = {}
    names: set[str] = set()
    rows = []
    paths = sorted(source.rglob("*"), key=lambda p: (p.as_posix().casefold(), p.as_posix()))
    for path in paths:
        if path.is_symlink() or not path.is_file():
            continue
        if not path.resolve().is_relative_to(source):
            continue
        key = digest(path)
        status = "Duplicate" if key in seen else "Unique"
        if key not in seen:
            seen[key] = reserve_name(path, names)
        rows.append(Entry(
            path.relative_to(source).as_posix(), path.stat().st_size,
            status, seen[key].as_posix(),
        ))
    return rows
