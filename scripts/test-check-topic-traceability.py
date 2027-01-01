#!/usr/bin/env python3
"""Synthetic tests for editorial traceability; no canonical IDs or DB data."""
from importlib.util import module_from_spec, spec_from_file_location
from pathlib import Path
from tempfile import TemporaryDirectory
from contextlib import redirect_stdout
from io import StringIO
import csv
import unittest

spec=spec_from_file_location("trace",Path(__file__).with_name("check-topic-traceability.py"))
trace=module_from_spec(spec)
spec.loader.exec_module(trace)
C=[f"CP002-C{i:02}" for i in range(1,14)]
V=[f"V22-{i:02}" for i in range(1,7)]
R=[f"HMS-R{i:03}" for i in range(1,26)]

class CoverageTests(unittest.TestCase):
    def setUp(self):
        self.temp=TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root=Path(self.temp.name)
        self.chapters=[
            (trace.MANUSCRIPT/"volume-01-restoration"/"01-topic.md").as_posix(),
            (trace.MANUSCRIPT/"volume-02-calibration"/"01-topic.md").as_posix(),
        ]
        for ch in self.chapters:
            p=self.root/ch
            p.parent.mkdir(parents=True)
            p.write_text("# Synthetic topic\n",encoding="utf-8")
        docs=self.root/"docs/research"
        docs.mkdir(parents=True)
        for name,ids in (("cp-002-claim-register.md",C),("cp-022-adversarial-verification.md",V),("register.md",R)):
            (docs/name).write_text("\n".join(f"| {i} | synthetic fixture |" for i in ids),encoding="utf-8")
        self.rows=[
            [self.chapters[0],"Synthetic topic","CP-023","topic_navigation",";".join(C),";".join(V),";".join(R),"docs/research/register.md","Await real data"],
            [self.chapters[1],"Synthetic topic","CP-024","topic_navigation","","",R[0],"docs/research/register.md","Await real data"],
        ]

    def invoke(self):
        with (self.root/trace.MATRIX).open("w",newline="",encoding="utf-8") as f:
            w=csv.writer(f);w.writerow(trace.FIELDS);w.writerows(self.rows)
        with redirect_stdout(StringIO()):
            trace.check(self.root)

    def test_valid(self):
        self.invoke()

    def test_duplicate(self):
        self.rows.append(self.rows[0])
        with self.assertRaisesRegex(ValueError,"Duplicate chapter"):self.invoke()

    def test_missing_topic(self):
        self.rows.pop()
        with self.assertRaisesRegex(ValueError,"Missing or extra topics"):self.invoke()

    def test_unknown_id(self):
        self.rows[0][4]+=";CP002-C99"
        with self.assertRaisesRegex(ValueError,"Unknown existing research ID"):self.invoke()

    def test_missing_coverage(self):
        self.rows[0][4]=";".join(C[:-1])
        with self.assertRaisesRegex(ValueError,"Missing register coverage"):self.invoke()

    def test_missing_evidence(self):
        self.rows[0][7]="docs/research/not-a-record.md"
        with self.assertRaisesRegex(ValueError,"Missing/escaping file"):self.invoke()

    def test_revision(self):
        self.rows[1][2]="CP-023"
        with self.assertRaisesRegex(ValueError,"Incorrect editorial revision"):self.invoke()

    def test_missing_hold(self):
        self.rows[0][-1]=""
        with self.assertRaisesRegex(ValueError,"Missing mapping scope/gate"):self.invoke()

if __name__=="__main__":unittest.main()
