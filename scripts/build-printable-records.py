#!/usr/bin/env python3
"""Generate four original, blank, unreleased US Letter shop record sheets.
Requires ReportLab and DejaVu Sans regular/bold. No external data access.
"""
import argparse
from pathlib import Path
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.pagesizes import letter
from reportlab.lib.colors import HexColor, white, black
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import simpleSplit

W,H = letter
M=36
R=W-M
WIDTH=R-M
INK=HexColor("#142637")
GRAY=HexColor("#566371")
LINE=HexColor("#83919b")
PALE=HexColor("#e9eef2")
URL="https://github.com/squirrel-works/heritage-machine-series/blob/main/docs/research/"

def label(c,s,x,y,size=9,bold=False,color=INK):
    c.setFillColor(color)
    c.setFont("HMS-Bold" if bold else "HMS-Regular",size)
    c.drawString(x,y,s)

def paragraph(c,s,x,y,width,size=9,leading=12,color=INK,bold=False):
    for l in simpleSplit(s,"HMS-Bold" if bold else "HMS-Regular",size,width):
        label(c,l,x,y,size,bold,color)
        y-=leading
    return y

def fields(c,y,items):
    x=M
    for name,w in items:
        label(c,name,x,y,8,True)
        c.setStrokeColor(LINE)
        c.line(x,y-20,x+w-10,y-20)
        x+=w
    return y-42

def heading(c,y,s):
    label(c,s,M,y,11,True)
    return y-18

def table(c,y,heads,widths,rows,heights):
    assert abs(sum(widths)-WIDTH)<.01
    c.setStrokeColor(LINE)
    c.setLineWidth(.5)
    h=30
    c.setFillColor(PALE)
    c.rect(M,y-h,WIDTH,h,fill=1,stroke=1)
    x=M
    for title,w in zip(heads,widths):
        bottom=paragraph(c,title,x+6,y-10,w-12,8,9,bold=True)
        assert bottom>=y-h-3,title
        x+=w
    top=y
    y-=h
    for row,height in zip(rows,heights):
        c.rect(M,y-height,WIDTH,height,fill=0,stroke=1)
        x=M
        for val,w in zip(row,widths):
            if val:
                bottom=paragraph(c,val,x+6,y-12,w-12,8.3,11)
                assert bottom >= y-height, (val,height,bottom,y)
            x+=w
        y-=height
    x=M
    for w in widths[:-1]:
        x+=w;c.line(x,top,x,y)
    return y-18

def notes(c,y,n=3):
    y=heading(c,y,"Observations, evidence IDs and follow-up")
    c.setStrokeColor(LINE)
    for _ in range(n):
        c.line(M,y-14,R,y-14);y-=25
    return y

def make(path,title,source,description):
    c=Canvas(str(path),pagesize=letter,invariant=1,initialFontName='HMS-Regular',initialFontSize=9)
    c.setTitle(f"Craftsman 113.241680 - {title} - DRAFT")
    c.setAuthor("Heritage Machine Series")
    c.setFillColor(INK);c.rect(0,H-104,W,104,stroke=0,fill=1)
    label(c,"HERITAGE MACHINE SERIES   /   CRAFTSMAN 113.241680",M,H-29,9,True,white)
    label(c,title,M,H-54,21,True,white)
    label(c,"DRAFT - record only; not a safety, service or operation release",M,H-78,10,True,white)
    y=paragraph(c,description,M,H-124,WIDTH,9,12)
    y-=13
    label(c,"Source: "+source,M,32,8,False,GRAY)
    c.linkURL(URL+source,(M,27,R,40),relative=0,thickness=0)
    label(c,"Keep specimen serial and personal information in private records.",M,19,8,False,GRAY)
    c.drawRightString(R,19,"1 / 1")
    return c,y

def finish(c,y):
    if y<51:
        raise ValueError(f"Content too close to footer: {y}")
    c.showPage();c.save()

def inspection(out):
    c,y=make(out/"inspection-sheet.pdf","As-found inspection","cp-009-metrology-fixture-readiness.md",
      "Nonpowered visual record only. Isolate the supply before inspection; do not dismantle for this sheet. Mark unknown or unsafe conditions as holds.")
    y=fields(c,y,[("Specimen ID",180),("Date / time",180),("Recorder",180)])
    y=fields(c,y,[("Model / motor evidence IDs",270),("Isolation / support record",270)])
    y=table(c,y,["Area","Condition / evidence ID (blank if unknown)","Hold / follow-up"],[174,200,166],
      [[x,"",""] for x in ["Identity and visible damage","Upper guard, spreader, pawls","Lower shields and insert","Fence, table and support","Drive, ferrules, visible routing","Cord, switch and motor label","Contamination / coating condition"]],[41]*7)
    y=notes(c,y,3)
    finish(c,y)

def calibration(out):
    c,y=make(out/"calibration-sheet.pdf","Measurement record","cp-009-metrology-fixture-readiness.md",
      "Prospective record for a qualified, isolated inspection. No tolerance or measured value is supplied; distinguish actual observation from planned work.")
    y=fields(c,y,[("Specimen ID",135),("Record / measurement ID",215),("Date / recorder",190)])
    y=fields(c,y,[("Measurand / part ID",270),("Datum / span / setup",270)])
    y=fields(c,y,[("Instrument / calibration evidence",270),("Resolution / ambient conditions",270)])
    y=table(c,y,["Position / repeat","Raw value","Units","Condition / setup note"],[162,88,70,220],
      [[str(i),"","",""] for i in range(1,7)],[34]*6)
    y=fields(c,y,[("Derived result",180),("Uncertainty / basis",180),("Units",180)])
    y=fields(c,y,[("Proposed limit / source (if approved)",270),("Decision / reviewer",270)])
    y=notes(c,y,2)
    finish(c,y)

def lubrication(out):
    c,y=make(out/"lubrication-chart.pdf","Lubrication reference and log","cp-008-restoration-tribology.md",
      "Documented factory regimes only; actual condition, installed motor and lubricant compatibility govern service. No product or substitution approved.")
    y=fields(c,y,[("Specimen / record ID",270),("Date / recorder",270)])
    y=table(c,y,["Location","Factory reference (manual pp. 38–39)","Actual material / evidence / hold"],[152,194,194],[
      ["Motor sleeve bearings","SAE 20 medium mineral oil; nameplate governs",""],
      ["Tilt / elevation threads and pivot nuts","SAE 20 or 30 oil, occasional after cleaning",""],
      ["Cradle, guard, miter, fence bearing points","Same oil regime; prevent migration to grip surfaces",""],
      ["Flex core","General-purpose bearing grease suitable to −40°C; no overpacking; damaged core: stop use; qualified replacement required",""],
      ["Table","Automotive-type wax; compatibility and transfer unresolved",""]],[60,62,63,78,58])
    y=paragraph(c,"80–100 h is a sustained-use discussion, not a service-life claim or a release for a damaged/long-stored shaft.",M,y,WIDTH,8.5,11)
    y-=12
    y=notes(c,y,2)
    finish(c,y)

def maintenance(out):
    c,y=make(out/"maintenance-log.pdf","Maintenance event log","cp-008-restoration-tribology.md",
      "Record observed condition and actual work separately from planned checks. No factory interval inferred beyond the documented references.")
    y=fields(c,y,[("Specimen / record ID",270),("Date / recorder",270)])
    y=fields(c,y,[("Hours (if known)",180),("Storage duration",180),("Isolation record",180)])
    y=table(c,y,["Event / component / ID","Observed condition","Action / material / evidence","Follow-up / hold"],[140,130,150,120],
      [["","","",""] for _ in range(6)],[49]*6)
    y=fields(c,y,[("Next due basis (not an invented interval)",270),("Reviewer / disposition",270)])
    y=notes(c,y,3)
    finish(c,y)

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--output",required=True,type=Path,help="New blank-output directory")
    p.add_argument("--font-dir",type=Path,default=Path("/usr/share/fonts/truetype/dejavu"))
    a=p.parse_args()
    for name,file in [("HMS-Regular","DejaVuSans.ttf"),("HMS-Bold","DejaVuSans-Bold.ttf")]:
        pdfmetrics.registerFont(TTFont(name,str(a.font_dir/file)))
    a.output.mkdir(parents=True,exist_ok=False)
    for fn in (inspection,calibration,lubrication,maintenance):
        fn(a.output)
    print("Four unreleased printable record sheets generated. Inspect all pages before further use.")
if __name__=="__main__":main()
