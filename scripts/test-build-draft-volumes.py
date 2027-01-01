#!/usr/bin/env python3
"""Tests for draft publisher input validation; no live services."""
import importlib.util
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

spec = importlib.util.spec_from_file_location("builder", Path(__file__).with_name("build-draft-volumes.py"))
builder = importlib.util.module_from_spec(spec)
spec.loader.exec_module(builder)
REF = "2d950903c0775d2209ed84e9547106a5e3c29016"
WARNING = "# Test\n\nDraft engineering reference; no fabrication.\n\n"

class ValidateInputs(unittest.TestCase):
    def setUp(self):
        self.tmp = TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name).resolve()
        self.source = self.root / "chapter.md"

    def ast(self, text):
        self.source.write_text(text, encoding="utf-8")
        return builder.source_ast(self.source,self.root,REF)

    def test_placeholder(self):
        with self.assertRaisesRegex(ValueError, "Placeholder"):
            self.ast("# Placeholder\n")

    def test_broken_link(self):
        with self.assertRaisesRegex(ValueError, "Broken or escaping"):
            self.ast(WARNING + "[broken](missing.md)\n")

    def test_escaping_link(self):
        with self.assertRaisesRegex(ValueError, "Broken or escaping"):
            self.ast(WARNING + "[escape](../outside.md)\n")

    def test_wide_table_requires_review(self):
        with self.assertRaisesRegex(ValueError, "Table needs reviewed layout"):
            self.ast(WARNING + "| a | b | c | d |\n|---|---|---|---|\n|1|2|3|4|\n")

    def test_explicit_table_widths(self):
        a = self.ast(WARNING + "| a | b |\n|---|---|\n|1|2|\n")
        colspec = next(x["c"][2] for x in a["blocks"] if x["t"] == "Table")
        self.assertEqual([x[1] for x in colspec],
                         [{"t":"ColWidth","c":0.32},{"t":"ColWidth","c":0.68}])

    def test_link_conversion(self):
        (self.root/"evidence.md").write_text("Evidence")
        a = self.ast(WARNING+"[evidence](evidence.md)\n")
        link = next(x for b in a["blocks"] if b["t"]=="Para" for x in b["c"] if x["t"]=="Link")
        self.assertEqual(link["c"][-1][0],f"{builder.REPO}/blob/{REF}/evidence.md")

    def test_no_release_or_git_output(self):
        for directory in ("series",".git"):
            with self.assertRaisesRegex(ValueError, "Draft artifacts"):
                builder.build(self.root,self.root/directory/"test",REF)

if __name__ == "__main__":
    unittest.main()
