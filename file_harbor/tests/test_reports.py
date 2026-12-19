import unittest

from file_harbor.planning import Entry
from file_harbor.reports import render_row, safe_cell


class ReportTests(unittest.TestCase):
    def test_html_escapes_file_names(self):
        row = Entry("<b>&", 1, "Duplicate", "Other/<b>&")
        self.assertIn("&lt;b&gt;&amp;", render_row(row))
        self.assertNotIn("<b>", render_row(row))

    def test_spreadsheet_formula_prefixes(self):
        for value in ("=1+2", " +4", "-5", "@name"):
            self.assertEqual(safe_cell(value), "'" + value)
        self.assertEqual(safe_cell(12), 12)
