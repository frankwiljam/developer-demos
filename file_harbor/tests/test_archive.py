import unittest
from tempfile import TemporaryDirectory
from pathlib import Path

from file_harbor import organize
from file_harbor.sample import demo


class TestArchive(unittest.TestCase):
    def test_sample(self):
        with TemporaryDirectory() as tmp:
            src, dst = Path(tmp, "input"), Path(tmp, "output")
            src.mkdir()
            demo(src)
            before = {p: p.read_bytes() for p in src.rglob("*") if p.is_file()}
            rows = organize(src)
            self.assertFalse(dst.exists())
            self.assertEqual(rows, organize(src, dst))
            self.assertEqual(len(rows), 8)
            self.assertEqual(sum(r[2] == "Duplicate" for r in rows), 2)
            self.assertEqual(len(list((dst / "Data").glob("orders*.csv"))), 2)
            for name, _, _, target in rows:
                self.assertEqual(before[src / name], (dst / target).read_bytes())
                self.assertEqual(before[src / name], (src / name).read_bytes())
            for bad in (dst, src / "child"):
                with self.assertRaises(ValueError):
                    organize(src, bad)

    def test_empty(self):
        with TemporaryDirectory() as tmp:
            self.assertEqual(organize(Path(tmp)), [])


if __name__ == "__main__":
    unittest.main()
