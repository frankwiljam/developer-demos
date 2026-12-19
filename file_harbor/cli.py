"""Preview or copy an inbox into an indexed archive."""

import argparse
from pathlib import Path
from tempfile import TemporaryDirectory

from .archive import organize
from .sample import demo


def main() -> None:
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("folder", nargs="?", type=Path, help="Omit to use sample files")
    cli.add_argument("--copy", type=Path, help="New directory. Default is preview only.")
    args = cli.parse_args()
    try:
        if args.folder is None:
            with TemporaryDirectory() as temp:
                demo(Path(temp))
                entries = organize(Path(temp), args.copy)
        else:
            entries = organize(args.folder, args.copy)
    except (OSError, ValueError) as error:
        cli.error(str(error))

    for row in entries:
        print(f"{row.status:10} {row.source} -> {row.target}")
    print(f"{len(entries)} files.", args.copy / "report.html" if args.copy else "Preview only.")
