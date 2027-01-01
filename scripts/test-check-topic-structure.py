#!/usr/bin/env python3
"""Synthetic structure-check regressions; no actual measurements or release."""
from importlib.util import spec_from_file_location, module_from_spec
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from contextlib import redirect_stdout
from io import StringIO

spec = spec_from_file_location("checker", Path(__file__).with_name("check-topic-structure.py"))
checker = module_from_spec(spec)
spec.loader.exec_module(checker)
VOL = "volume-01-restoration"
HEAD = "# Synthetic topic\n\n**Draft engineering reference; no fabrication, procurement or operating release.**\n\n"

def fixture():
    return HEAD + "\n\n".join("## " + s + "\n\n" + ("- [Synthetic citation](https://example.com)" if s == "References" else "Synthetic record; no real data.") for s in checker.SECTIONS) + "\n"

class StructureTests(unittest.TestCase):
    def run_check(self, content):
        with TemporaryDirectory() as td:
            root = Path(td)
            folder = root / checker.MANUSCRIPT / VOL
            folder.mkdir(parents=True)
            (folder / "00-frontmatter.md").write_text("# Front\n")
            (folder / "index.md").write_text("# Index\n")
            (folder / "01-example.md").write_text(content)
            with redirect_stdout(StringIO()):
                checker.check(root, VOL)

    def test_valid(self):
        self.run_check(fixture())

    def test_missing_section(self):
        with self.assertRaisesRegex(ValueError,"section"):
            self.run_check(fixture().replace("## Purpose\n\nSynthetic record; no real data.\n\n",""))

    def test_reordered(self):
        with self.assertRaisesRegex(ValueError,"reordered"):
            self.run_check(fixture().replace("## Purpose","## Background",1))

    def test_empty(self):
        with self.assertRaisesRegex(ValueError,"uninformative"):
            self.run_check(fixture().replace("Synthetic record; no real data.","HOLD",1))

    def test_no_reference(self):
        with self.assertRaisesRegex(ValueError,"reference links"):
            self.run_check(fixture().replace("- [Synthetic citation](https://example.com)","No citation"))

    def test_no_warning(self):
        with self.assertRaisesRegex(ValueError,"missing draft hold"):
            self.run_check(fixture().replace(HEAD,"# Synthetic topic\n\n"))

if __name__ == "__main__":
    unittest.main()
