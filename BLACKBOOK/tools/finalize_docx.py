"""Opens output/MyCA_Blackbook.docx in Microsoft Word (COM), refreshes every field (TOC, list of figures,
list of tables, cross-references, page numbers), saves the DOCX and exports output/MyCA_Blackbook.pdf.
Prints the page count Word computes. Requires Word and pywin32."""
import os
import sys
import time
import win32com.client

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.abspath(os.path.join(HERE, "..", "output"))
DOCX = os.path.join(OUT, "MyCA_Blackbook.docx")
PDF = os.path.join(OUT, "MyCA_Blackbook.pdf")
if len(sys.argv) > 1:  # optional: path of another DOCX; the PDF is written beside it
    DOCX = os.path.abspath(sys.argv[1])
    PDF = os.path.splitext(DOCX)[0] + ".pdf"

word = win32com.client.DispatchEx("Word.Application")
word.Visible = False
word.DisplayAlerts = 0
try:
    doc = word.Documents.Open(DOCX, ReadOnly=False, AddToRecentFiles=False)
    for _ in range(3):
        doc.Repaginate()
        doc.Fields.Update()
        for t in doc.TablesOfContents:
            t.Update()
        for t in doc.TablesOfFigures:
            t.Update()
        doc.Repaginate()
    pages = doc.ComputeStatistics(2)
    words = doc.ComputeStatistics(0)
    print("pages (Word):", pages, " words (Word):", words)
    print("sections:", doc.Sections.Count)
    doc.Save()
    doc.ExportAsFixedFormat(OutputFileName=PDF, ExportFormat=17, OpenAfterExport=False, OptimizeFor=0,
                            CreateBookmarks=1, DocStructureTags=True, BitmapMissingFonts=True)
    doc.Close(SaveChanges=0)
finally:
    word.Quit()
print("saved", DOCX)
print("exported", PDF)
