"""Regenerate the public example using only the bundled fictional input."""

import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[1]

with TemporaryDirectory() as tmp:
    archive = Path(tmp) / "sample"
    subprocess.run(
        [sys.executable, "-m", "file_harbor", "--copy", str(archive)],
        cwd=ROOT, check=True,
    )
    for source, target in [("report.html", "file-harbor.html"), ("manifest.csv", "manifest.csv")]:
        (ROOT / target).write_bytes((archive / source).read_bytes())
