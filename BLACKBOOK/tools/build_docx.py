"""Builds output/MyCA_Blackbook.docx from the Markdown sources in ../source.

Markdown subset (see source/*.md):
  #front TITLE         front-matter heading (not in the table of contents)
  # Title              chapter heading ("CHAPTER n: TITLE"), numbered automatically
  #! Title             unnumbered level-1 heading (References, Annexure)
  ## / ###             numbered sections (the number is written in the text)
  - item / 1. item     list items;  **bold**  *italic*  `code`
  [@key; @key2]        IEEE citation (numbered by first appearance; entries in 07_references.md)
  {fig:key} {tab:key}  live cross-reference (bookmark + REF field)
  [[text]]             placeholder, highlighted in yellow
  :::figure key | path | caption | width_cm
  :::table key | caption | w=1,2,3     followed by a pipe table
  :::cover :::toc :::lof :::lot :::pagebreak :::references :::signatures A: x | B: y
  ``` fenced code ```
Word is used afterwards (finalize_docx.py) to refresh the TOC / list fields and to export the PDF.
"""
import os
import re
import sys
from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.style import WD_STYLE_TYPE
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_LINE_SPACING, WD_COLOR_INDEX
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import qn, nsdecls
from docx.shared import Pt, Cm, RGBColor

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, ".."))
SRC = os.path.join(ROOT, "source")
OUT = os.path.join(ROOT, "output", "MyCA_Blackbook.docx")
LOGO = os.path.abspath(os.path.join(ROOT, "..", "public", "MyCA logo.jpg"))
FONT = "Times New Roman"
TEXT_WIDTH_CM = 15.0
TITLE = "MyCA – Business Compliance OS"
FINAL = False

# ----------------------------------------------------------------------------------------------
# 1. Parsing
# ----------------------------------------------------------------------------------------------


def parse_refs(path):
    refs = {}
    for line in open(path, encoding="utf-8"):
        line = line.rstrip("\n")
        if not line.strip() or line.startswith("#"):
            continue
        key, _, entry = line.partition(" :: ")
        refs[key.strip()] = entry.strip()
    return refs


def parse_md(path):
    base = os.path.dirname(path)
    lines = open(path, encoding="utf-8").read().split("\n")
    blocks, i, para = [], 0, []

    def flush():
        nonlocal para
        if para:
            text = ""
            for k, ln in enumerate(para):
                text += ln.strip()
                if k < len(para) - 1:
                    text += "" if ln.endswith("  ") else " "
            blocks.append({"t": "p", "text": text})
            para = []

    while i < len(lines):
        ln = lines[i]
        s = ln.strip()
        if not s:
            flush()
            i += 1
            continue
        if s.startswith("```"):
            flush()
            code, i = [], i + 1
            while i < len(lines) and not lines[i].strip().startswith("```"):
                code.append(lines[i].rstrip())
                i += 1
            blocks.append({"t": "code", "lines": code})
            i += 1
            continue
        if s.startswith("#front "):
            flush()
            blocks.append({"t": "front", "text": s[7:].strip()})
        elif s.startswith("#! "):
            flush()
            blocks.append({"t": "h1", "text": s[3:].strip(), "numbered": False})
        elif s.startswith("### "):
            flush()
            blocks.append({"t": "h3", "text": s[4:].strip()})
        elif s.startswith("## "):
            flush()
            blocks.append({"t": "h2", "text": s[3:].strip()})
        elif s.startswith("# "):
            flush()
            blocks.append({"t": "h1", "text": s[2:].strip(), "numbered": True})
        elif s.startswith(":::"):
            flush()
            head, _, rest = s[3:].partition(" ")
            parts = [x.strip() for x in rest.split("|")]
            if head == "figure":
                blocks.append({"t": "fig", "key": parts[0], "path": os.path.abspath(os.path.join(base, parts[1])),
                               "cap": parts[2], "w": float(parts[3])})
            elif head == "table":
                widths = None
                for p in parts[2:]:
                    if p.startswith("w="):
                        widths = [float(x) for x in p[2:].split(",")]
                rows = []
                i += 1
                while i < len(lines) and lines[i].strip().startswith("|"):
                    cells = [c.strip() for c in lines[i].strip().strip("|").split("|")]
                    if not all(re.fullmatch(r"-{2,}", c) for c in cells):
                        rows.append(cells)
                    i += 1
                blocks.append({"t": "tab", "key": parts[0], "cap": parts[1], "widths": widths, "rows": rows})
                continue
            elif head == "signatures":
                blocks.append({"t": "sig", "items": parts if rest else []})
            else:
                blocks.append({"t": "pb" if head == "pagebreak" else head})
        elif re.match(r"^- ", s):
            flush()
            blocks.append({"t": "li", "marker": "•", "text": s[2:].strip()})
        elif re.match(r"^\d+\. ", s):
            flush()
            m = re.match(r"^(\d+)\. (.*)$", s)
            blocks.append({"t": "li", "marker": m.group(1) + ".", "text": m.group(2)})
        else:
            para.append(ln)
        i += 1
    flush()
    return blocks


# ----------------------------------------------------------------------------------------------
# 2. Numbering pre-pass
# ----------------------------------------------------------------------------------------------
CITE_RE = re.compile(r"\[@([^\]]+)\]")
XREF_RE = re.compile(r"\{(fig|tab):([A-Za-z0-9_]+)\}")


class Numbers:
    def __init__(self, blocks, refs):
        self.refs = refs
        self.cite = {}      # key -> number
        self.x = {}         # "fig:key" -> "Figure 4.2"
        chap, fig, tab, label = 0, 0, 0, ""
        for b in blocks:
            if b["t"] == "h1":
                if b["numbered"]:
                    chap += 1
                    label = str(chap)
                else:
                    label = "A" if b["text"].lower().startswith("annex") else ""
                fig = tab = 0
                b["chap"] = chap
            elif b["t"] == "fig":
                fig += 1
                b["num"], b["first"] = f"{label}.{fig}", fig == 1
                self.x["fig:" + b["key"]] = "Figure " + b["num"]
            elif b["t"] == "tab":
                tab += 1
                b["num"], b["first"] = f"{label}.{tab}", tab == 1
                self.x["tab:" + b["key"]] = "Table " + b["num"]
        # citations in order of first appearance
        for b in blocks:
            for text in self.texts(b):
                for m in CITE_RE.finditer(text):
                    for k in re.split(r"[;,]\s*", m.group(1)):
                        k = k.strip().lstrip("@")
                        if k not in refs:
                            raise SystemExit(f"unknown citation key: {k}")
                        self.cite.setdefault(k, len(self.cite) + 1)

    @staticmethod
    def texts(b):
        t = b["t"]
        if t in ("p", "li"):
            return [b["text"]]
        if t in ("fig", "tab"):
            out = [b["cap"]]
            if t == "tab":
                out += [c for r in b["rows"] for c in r]
            return out
        return []


# ----------------------------------------------------------------------------------------------
# 3. Document helpers
# ----------------------------------------------------------------------------------------------


def set_fonts(rpr_parent_el, font=FONT):
    rpr = rpr_parent_el.get_or_add_rPr() if hasattr(rpr_parent_el, "get_or_add_rPr") else rpr_parent_el
    rf = rpr.find(qn("w:rFonts"))
    if rf is None:
        rf = OxmlElement("w:rFonts")
        rpr.insert(0, rf)
    for a in ("ascii", "hAnsi", "eastAsia", "cs"):
        rf.set(qn("w:" + a), font)
        th = qn("w:" + a + "Theme")
        if th in rf.attrib:
            del rf.attrib[th]


def add_raw_style(styles_el, xml):
    styles_el.append(parse_xml(xml))


def fld(par, instr, result="", dirty=False):
    def mk(kind):
        r = par.add_run()
        fc = OxmlElement("w:fldChar")
        fc.set(qn("w:fldCharType"), kind)
        if dirty and kind == "begin":
            fc.set(qn("w:dirty"), "true")
        r._r.append(fc)
        return r
    mk("begin")
    r = par.add_run()
    it = OxmlElement("w:instrText")
    it.set(qn("xml:space"), "preserve")
    it.text = f" {instr} "
    r._r.append(it)
    mk("separate")
    res = par.add_run(result)
    mk("end")
    return res


class Builder:
    def __init__(self, blocks, nums):
        self.blocks, self.n = blocks, nums
        self.doc = Document()
        self.bm_id = 100
        self.pb_next = False
        self.section_idx = 0
        self.setup_page()
        self.setup_styles()

    # ---- page and styles ---------------------------------------------------------------------
    def setup_page(self):
        s = self.doc.sections[0]
        s.page_width, s.page_height = Cm(21.0), Cm(29.7)
        s.left_margin, s.right_margin = Cm(3.5), Cm(2.5)
        s.top_margin, s.bottom_margin = Cm(2.5), Cm(2.5)
        s.header_distance, s.footer_distance = Cm(1.25), Cm(1.25)
        # compatibility mode 15 (no "Compatibility Mode" banner in Word)
        settings = self.doc.settings.element
        compat = settings.find(qn("w:compat"))
        if compat is None:
            compat = OxmlElement("w:compat")
            settings.append(compat)
        for cs in list(compat.findall(qn("w:compatSetting"))):
            compat.remove(cs)
        cs = OxmlElement("w:compatSetting")
        cs.set(qn("w:name"), "compatibilityMode")
        cs.set(qn("w:uri"), "http://schemas.microsoft.com/office/word")
        cs.set(qn("w:val"), "15")
        compat.append(cs)
        cp = self.doc.core_properties
        cp.title, cp.subject, cp.author, cp.keywords = TITLE, "Project blackbook (report)", "", "compliance; RBAC; audit log; rule engine"
        cp.comments = "Generated from Markdown sources by tools/build_docx.py"

    def setup_styles(self):
        st = self.doc.styles
        # document defaults: Times New Roman, en-GB
        dd = st.element.find(qn("w:docDefaults"))
        if dd is not None:
            rpr = dd.find(".//" + qn("w:rPr"))
            if rpr is not None:
                set_fonts(rpr)
                lang = rpr.find(qn("w:lang"))
                if lang is None:
                    lang = OxmlElement("w:lang")
                    rpr.append(lang)
                lang.set(qn("w:val"), "en-GB")
                lang.set(qn("w:eastAsia"), "en-GB")
        n = st["Normal"]
        n.font.name, n.font.size = FONT, Pt(12)
        set_fonts(n.element)
        pf = n.paragraph_format
        pf.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        pf.line_spacing = 1.5
        pf.space_before, pf.space_after = Pt(0), Pt(4)
        pf.widow_control = True

        def heading(name, size, align, before, after, caps=False, pagebreak=False, italic=False):
            h = st[name]
            h.font.name, h.font.size, h.font.bold, h.font.italic = FONT, Pt(size), True, italic
            h.font.color.rgb = RGBColor(0, 0, 0)
            set_fonts(h.element)
            p = h.paragraph_format
            p.alignment, p.space_before, p.space_after = align, Pt(before), Pt(after)
            p.keep_with_next, p.line_spacing = True, 1.15
            p.page_break_before = pagebreak
            h.font.all_caps = caps

        heading("Heading 1", 14, WD_ALIGN_PARAGRAPH.CENTER, 0, 18, pagebreak=True)
        heading("Heading 2", 13, WD_ALIGN_PARAGRAPH.LEFT, 14, 6)
        heading("Heading 3", 12, WD_ALIGN_PARAGRAPH.LEFT, 10, 4)

        def new_style(name, base="Normal"):
            s = st.add_style(name, WD_STYLE_TYPE.PARAGRAPH)
            s.base_style = st[base]
            s.font.name = FONT
            set_fonts(s.element)
            return s

        fh = new_style("Front Heading")
        fh.font.size, fh.font.bold = Pt(14), True
        fh.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.CENTER
        fh.paragraph_format.space_after, fh.paragraph_format.line_spacing = Pt(18), 1.15
        fh.paragraph_format.keep_with_next = True

        c1 = new_style("Figure Caption", "Caption") if "Caption" in [x.name for x in st] else new_style("Figure Caption")
        for nm in ("Figure Caption", "Table Caption"):
            s = c1 if nm == "Figure Caption" else new_style("Table Caption", "Caption")
            s.font.name, s.font.size, s.font.bold, s.font.italic = FONT, Pt(11), False, False
            s.font.color.rgb = RGBColor(0, 0, 0)
            set_fonts(s.element)
            p = s.paragraph_format
            p.alignment, p.line_spacing = WD_ALIGN_PARAGRAPH.CENTER, 1.0
            p.space_before, p.space_after = Pt(4), Pt(12) if nm == "Figure Caption" else Pt(5)
            p.keep_with_next = nm == "Table Caption"
        st["Table Caption"].paragraph_format.space_before = Pt(10)

        tt = new_style("Table Text")
        tt.font.size = Pt(10)
        tt.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.LEFT
        tt.paragraph_format.line_spacing, tt.paragraph_format.space_after, tt.paragraph_format.space_before = 1.0, Pt(1.5), Pt(1.5)

        cd = new_style("Code Block")
        cd.font.name, cd.font.size = "Courier New", Pt(8.5)
        set_fonts(cd.element, "Courier New")
        p = cd.paragraph_format
        p.alignment, p.line_spacing, p.space_after, p.space_before = WD_ALIGN_PARAGRAPH.LEFT, 1.0, Pt(0), Pt(0)
        p.left_indent, p.right_indent = Cm(0.2), Cm(0.2)
        cd.element.get_or_add_pPr().append(parse_xml(f'<w:shd {nsdecls("w")} w:val="clear" w:color="auto" w:fill="F2F2F2"/>'))

        rf = new_style("Reference Entry")
        rf.font.size = Pt(11)
        p = rf.paragraph_format
        p.alignment, p.line_spacing, p.space_after = WD_ALIGN_PARAGRAPH.LEFT, 1.0, Pt(3)
        p.left_indent, p.first_line_indent = Cm(1.1), Cm(-1.1)
        p.tab_stops.add_tab_stop(Cm(1.1))

        li = new_style("List Item")
        p = li.paragraph_format
        p.left_indent, p.first_line_indent, p.space_after = Cm(0.9), Cm(-0.6), Pt(3)
        p.tab_stops.add_tab_stop(Cm(0.9))

        cv = new_style("Cover Text")
        cv.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.CENTER
        cv.paragraph_format.line_spacing, cv.paragraph_format.space_after = 1.15, Pt(6)

        hdr = st["Header"]
        hdr.font.name, hdr.font.size, hdr.font.italic = FONT, Pt(10), True
        hdr.paragraph_format.line_spacing, hdr.paragraph_format.alignment = 1.0, WD_ALIGN_PARAGRAPH.RIGHT
        ftr = st["Footer"]
        ftr.font.name, ftr.font.size = FONT, Pt(11)
        ftr.paragraph_format.line_spacing, ftr.paragraph_format.alignment = 1.0, WD_ALIGN_PARAGRAPH.CENTER

        # TOC / list-of-figures styles (Word fills them when the fields are updated)
        W = nsdecls("w")
        tab = '<w:tabs><w:tab w:val="right" w:leader="dot" w:pos="8505"/></w:tabs>'
        for lvl, ind, bold, bef in ((1, 0, "<w:b/>", 50), (2, 340, "", 0), (3, 680, "", 0)):
            add_raw_style(st.element, f'''<w:style {W} w:type="paragraph" w:styleId="TOC{lvl}"><w:name w:val="toc {lvl}"/>
              <w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:uiPriority w:val="39"/><w:unhideWhenUsed/>
              <w:pPr>{tab}<w:spacing w:before="{bef}" w:after="10" w:line="240" w:lineRule="auto"/><w:ind w:left="{ind}"/><w:jc w:val="left"/></w:pPr>
              <w:rPr>{bold}<w:sz w:val="22"/></w:rPr></w:style>''')
        add_raw_style(st.element, f'''<w:style {W} w:type="paragraph" w:styleId="TableofFigures"><w:name w:val="table of figures"/>
              <w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:uiPriority w:val="99"/><w:unhideWhenUsed/>
              <w:pPr>{tab}<w:spacing w:before="0" w:after="20" w:line="240" w:lineRule="auto"/><w:jc w:val="left"/></w:pPr><w:rPr><w:sz w:val="22"/></w:rPr></w:style>''')

    # ---- paragraph helpers ------------------------------------------------------------------
    def par(self, style=None, align=None, keep_next=None):
        p = self.doc.add_paragraph(style=style)
        if self.pb_next:
            p.paragraph_format.page_break_before = True
            self.pb_next = False
        if align is not None:
            p.alignment = align
        if keep_next is not None:
            p.paragraph_format.keep_with_next = keep_next
        return p

    def bookmark(self, p, name, start=True):
        if start:
            self.bm_id += 1
            el = OxmlElement("w:bookmarkStart")
            el.set(qn("w:id"), str(self.bm_id))
            el.set(qn("w:name"), name)
        else:
            el = OxmlElement("w:bookmarkEnd")
            el.set(qn("w:id"), str(self.bm_id))
        p._p.append(el)

    def cite_text(self, keys):
        nums = sorted({self.n.cite[k] for k in keys})
        out, i = [], 0
        while i < len(nums):
            j = i
            while j + 1 < len(nums) and nums[j + 1] == nums[j] + 1:
                j += 1
            if j - i >= 2:
                out.append(f"[{nums[i]}]–[{nums[j]}]")
            else:
                out.extend(f"[{x}]" for x in nums[i:j + 1])
            i = j + 1
        return ", ".join(out)

    TOKEN = re.compile(
        r"(?P<ph>\[\[(?P<phx>.+?)\]\])|(?P<cite>\[@(?P<citex>[^\]]+)\])|(?P<x>\{(?P<xk>(?:fig|tab):[A-Za-z0-9_]+)\})"
        r"|(?P<b>\*\*(?P<bx>.+?)\*\*)|(?P<c>`(?P<cx>[^`]+)`)|(?P<i>\*(?P<ix>[^*]+?)\*)")

    def inline(self, p, text, bold=False, italic=False, size=None):
        pos = 0
        for m in self.TOKEN.finditer(text):
            if m.start() > pos:
                self.run(p, text[pos:m.start()], bold, italic, size)
            if m.group("ph"):
                r = self.run(p, "[" + m.group("phx") + "]", bold, italic, size)
                r.font.highlight_color = WD_COLOR_INDEX.YELLOW
            elif m.group("cite"):
                keys = [k.strip().lstrip("@") for k in re.split(r"[;,]\s*", m.group("citex"))]
                self.run(p, self.cite_text(keys), bold, italic, size)
            elif m.group("x"):
                key = m.group("xk")
                label = self.n.x[key]
                fld(p, f"REF _Ref_{key.replace(':', '_')} \\h", label)
            elif m.group("b"):
                self.inline(p, m.group("bx"), True, italic, size)
            elif m.group("c"):
                # inline commands, keys and identifiers: Times New Roman italic, same size as the text
                self.run(p, m.group("cx"), bold, True, size)
            elif m.group("i"):
                self.inline(p, m.group("ix"), bold, True, size)
            pos = m.end()
        if pos < len(text):
            self.run(p, text[pos:], bold, italic, size)

    def run(self, p, text, bold=False, italic=False, size=None):
        parts = text.split("\x0b")
        r = None
        for k, part in enumerate(parts):
            r = p.add_run(part)
            if k < len(parts) - 1:
                r.add_break()
            r.bold = bold or None
            r.italic = italic or None
            if size:
                r.font.size = Pt(size)
        return r

    # ---- block renderers ---------------------------------------------------------------------
    def build(self):
        first_chapter_seen = False
        i = 0
        blocks = self.blocks
        while i < len(blocks):
            b = blocks[i]
            t = b["t"]
            if t == "cover":
                self.cover()
                # next block is the pagebreak that ends the cover: becomes a section break
                if i + 1 < len(blocks) and blocks[i + 1]["t"] == "pb":
                    i += 1
                self.new_section("lowerRoman", 2, borders=False)
            elif t == "pb":
                self.pb_next = True
            elif t == "front":
                p = self.par("Front Heading")
                p.add_run(b["text"].upper())
            elif t == "h1":
                if b["numbered"] and not first_chapter_seen:
                    first_chapter_seen = True
                    self.new_section("decimal", 1)
                text = (f"CHAPTER {b['chap']}: " if b["numbered"] else "") + b["text"].upper()
                p = self.par("Heading 1")
                p.add_run(text)
            elif t == "h2":
                self.par("Heading 2").add_run(b["text"])
            elif t == "h3":
                self.par("Heading 3").add_run(b["text"])
            elif t == "p":
                p = self.par()
                if "" in b["text"]:
                    p.alignment = WD_ALIGN_PARAGRAPH.LEFT
                self.inline(p, b["text"])
            elif t == "li":
                p = self.par("List Item")
                p.add_run(b["marker"] + "\t")
                self.inline(p, b["text"])
            elif t == "fig":
                self.figure(b)
            elif t == "tab":
                self.table(b)
            elif t == "code":
                for k, ln in enumerate(b["lines"]):
                    p = self.par("Code Block", keep_next=k < min(len(b["lines"]) - 1, 6) or None)
                    p.add_run(ln if ln else " ")
                self.par("Normal").paragraph_format.space_after = Pt(0)
            elif t == "toc":
                p = self.par("Normal")
                p.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.LEFT
                fld(p, 'TOC \\o "1-2" \\h \\z \\u', "Right-click and choose Update Field to build the table of contents.")
            elif t == "lof":
                p = self.par("Normal")
                fld(p, 'TOC \\h \\z \\c "Figure"', "Right-click and choose Update Field to build the list of figures.")
            elif t == "lot":
                p = self.par("Normal")
                fld(p, 'TOC \\h \\z \\c "Table"', "Right-click and choose Update Field to build the list of tables.")
            elif t == "sig":
                self.signatures(b)
            elif t == "references":
                self.references()
            else:
                raise SystemExit("unknown block " + t)
            i += 1
        self.doc.save(OUT)

    def new_section(self, fmt, start, borders=None):
        sec = self.doc.add_section(WD_SECTION.NEW_PAGE)
        sp = sec._sectPr
        for el in sp.findall(qn("w:pgBorders")):
            sp.remove(el)
        for el in sp.findall(qn("w:pgNumType")):
            sp.remove(el)
        pg = OxmlElement("w:pgNumType")
        pg.set(qn("w:fmt"), fmt)
        pg.set(qn("w:start"), str(start))
        # schema order: ... pgMar, paperSrc, pgBorders, lnNumType, pgNumType, cols ...
        cols = sp.find(qn("w:cols"))
        if cols is not None:
            cols.addprevious(pg)
        else:
            sp.append(pg)
        # shrink the empty paragraph that python-docx leaves behind to carry the previous section's properties
        lastp = self.doc.paragraphs[-1]
        lastp.paragraph_format.space_before = Pt(0)
        lastp.paragraph_format.space_after = Pt(0)
        lastp.paragraph_format.line_spacing = Pt(1)
        self.section_idx += 1
        if self.section_idx == 1:   # front matter: header + footer with page number
            sec.header.is_linked_to_previous = False
            sec.footer.is_linked_to_previous = False
            hp = sec.header.paragraphs[0]
            hp.add_run(TITLE + ("  |  Project Report (content draft)" if FINAL else "  |  Project Report"))
            hp._p.get_or_add_pPr().append(parse_xml(
                f'<w:pBdr {nsdecls("w")}><w:bottom w:val="single" w:sz="4" w:space="3" w:color="808080"/></w:pBdr>'))
            fp = sec.footer.paragraphs[0]
            fld(fp, "PAGE", "1")
        self.pb_next = False

    def cover(self):
        # page border for the cover section
        sp = self.doc.sections[0]._sectPr
        pgmar = sp.find(qn("w:pgMar"))
        pgmar.addnext(parse_xml(
            f'<w:pgBorders {nsdecls("w")} w:offsetFrom="page">'
            + "".join(f'<w:{s} w:val="double" w:sz="6" w:space="24" w:color="000000"/>' for s in ("top", "left", "bottom", "right"))
            + "</w:pgBorders>"))

        def line(text, size=12, bold=False, italic=False, after=6, before=0, ph=False):
            p = self.par("Cover Text")
            p.paragraph_format.space_after, p.paragraph_format.space_before = Pt(after), Pt(before)
            self.inline(p, text, bold, italic, size)
            return p

        if FINAL:
            line("D. Y. Patil University", 18, True, after=30, before=8)
            p = self.par("Cover Text")
            p.add_run().add_picture(LOGO, width=Cm(4.6))
            p.paragraph_format.space_after = Pt(26)
            line("A PROJECT REPORT ON", 12, True, after=10)
            line(TITLE, 26, True, after=10)
            line("A web-based guidance, records and audit platform for the statutory compliance of Indian businesses", 13, italic=True, after=40)
            line("Submitted by", 12, after=4)
            line("Varun Sharma", 14, True, after=2)
            line("Roll No. 23IT1017", 12, after=2)
            line("Fourth Year", 12, after=40)
            line("Academic Year 2026–2027", 12, True, after=40)
            line("Content draft for guide review", 11, italic=True)
            return
        line("[[Institution name]]", 18, True, after=4, before=8)
        line("[[Department / school name]]", 14, True, after=2)
        line("[[University affiliation, if any]]", 11, after=26)
        p = self.par("Cover Text")
        p.add_run().add_picture(LOGO, width=Cm(4.6))
        p.paragraph_format.space_after = Pt(22)
        line("A PROJECT REPORT ON", 12, True, after=10)
        line(TITLE, 26, True, after=10)
        line("A web-based guidance, records and audit platform for the statutory compliance of Indian businesses", 13, italic=True, after=34)
        line("Submitted in partial fulfilment of the requirements for the award of the degree of", 12, after=2)
        line("[[Degree and programme]]", 13, True, after=26)
        line("Submitted by", 12, after=2)
        line("[[Student name(s)]]", 13, True, after=1)
        line("[[Enrolment / roll number(s)]]", 12, after=22)
        line("Under the guidance of", 12, after=2)
        line("[[Guide name and designation]]", 13, True, after=26)
        line("Academic year [[20XX–20XX]]", 12, True)

    def figure(self, b):
        p = self.par(align=WD_ALIGN_PARAGRAPH.CENTER, keep_next=True)
        p.paragraph_format.line_spacing = 1.0
        p.paragraph_format.space_before, p.paragraph_format.space_after = Pt(8), Pt(2)
        run = p.add_run()
        run.add_picture(b["path"], width=Cm(b["w"]))
        for dp in run._r.iter(qn("wp:docPr")):
            dp.set("descr", f"Figure {b['num']}: {b['cap']}")
            dp.set("title", b["cap"])
        self.caption("Figure", b)

    def caption(self, kind, b):
        p = self.par("Figure Caption" if kind == "Figure" else "Table Caption")
        label = b["num"].rsplit(".", 1)
        name = f"_Ref_{'fig' if kind == 'Figure' else 'tab'}_{b['key']}"
        self.bookmark(p, name, True)
        p.add_run(f"{kind} {label[0]}.").bold = True
        res = fld(p, f"SEQ {kind} \\* ARABIC" + (" \\r 1" if b["first"] else ""), label[1])
        res.bold = True
        self.bookmark(p, name, False)
        r = p.add_run(": ")
        r.bold = True
        self.inline(p, b["cap"])

    def table(self, b):
        self.caption("Table", b)
        rows = b["rows"]
        ncol = len(rows[0])
        widths = b["widths"] or [1] * ncol
        tot = sum(widths)
        wcm = [TEXT_WIDTH_CM * w / tot for w in widths]
        tbl = self.doc.add_table(rows=len(rows), cols=ncol)
        tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
        tbl.autofit = False
        tblPr = tbl._tbl.tblPr
        for tag in ("w:tblBorders", "w:tblLayout", "w:tblCellMar"):
            for el in tblPr.findall(qn(tag)):
                tblPr.remove(el)
        tblPr.append(parse_xml(f'<w:tblLayout {nsdecls("w")} w:type="fixed"/>'))
        tblPr.append(parse_xml(
            f'<w:tblBorders {nsdecls("w")}>'
            + "".join(f'<w:{s} w:val="single" w:sz="{sz}" w:space="0" w:color="{col}"/>'
                      for s, sz, col in (("top", 8, "000000"), ("left", 4, "A6A6A6"), ("bottom", 8, "000000"),
                                          ("right", 4, "A6A6A6"), ("insideH", 4, "A6A6A6"), ("insideV", 4, "A6A6A6")))
            + "</w:tblBorders>"))
        tblPr.append(parse_xml(
            f'<w:tblCellMar {nsdecls("w")}><w:top w:w="30" w:type="dxa"/><w:left w:w="85" w:type="dxa"/>'
            f'<w:bottom w:w="30" w:type="dxa"/><w:right w:w="85" w:type="dxa"/></w:tblCellMar>'))
        center_re = re.compile(r"^[\d,.;:●\-– ]*$")
        for ri, row in enumerate(rows):
            tr = tbl.rows[ri]
            trPr = tr._tr.get_or_add_trPr()
            trPr.append(OxmlElement("w:cantSplit"))
            if ri == 0:
                trPr.append(OxmlElement("w:tblHeader"))
            for ci in range(ncol):
                cell = tr.cells[ci]
                cell.width = Cm(wcm[ci])
                txt = row[ci] if ci < len(row) else ""
                p = cell.paragraphs[0]
                p.style = self.doc.styles["Table Text"]
                plain = txt.replace("**", "")
                if ri > 0 and ci > 0 and center_re.match(plain):
                    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                if ri == 0 and ci > 0 and ncol > 4:
                    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                # short tables stay on one page; long ones may break, keeping at least 3 rows together at each end
                n = len(rows)
                if ri < n - 1 and (n <= 8 or ri < 3 or ri >= n - 3):
                    p.paragraph_format.keep_with_next = True
                self.inline(p, txt, bold=(ri == 0), size=10)
                if ri == 0:
                    cell._tc.get_or_add_tcPr().append(
                        parse_xml(f'<w:shd {nsdecls("w")} w:val="clear" w:color="auto" w:fill="E7E6E6"/>'))
        sp = self.par("Normal")
        sp.paragraph_format.space_after, sp.paragraph_format.line_spacing = Pt(2), 1.0
        for r in sp.runs:
            r.font.size = Pt(4)

    def signatures(self, b):
        items = b["items"]
        n = max(len(items), 1)
        tbl = self.doc.add_table(rows=1, cols=n if n > 1 else 2)
        tbl.autofit = False
        tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
        total = TEXT_WIDTH_CM
        cells = tbl.rows[0].cells
        for k in range(len(cells)):
            cells[k].width = Cm(total / len(cells))
        targets = cells if n > 1 else [cells[1]]
        for cell, item in zip(targets, items):
            label, _, rest = item.partition(":")
            p = cell.paragraphs[0]
            p.style = self.doc.styles["Table Text"]
            p.paragraph_format.space_before = Pt(46)
            p.add_run("______________________")
            p2 = cell.add_paragraph(style="Table Text")
            r = p2.add_run(label.strip())
            r.bold = True
            p2.paragraph_format.space_before = Pt(2)
            if rest.strip():
                p3 = cell.add_paragraph(style="Table Text")
                self.inline(p3, rest.strip(), size=10)
        self.par("Normal").paragraph_format.space_after = Pt(6)

    def references(self):
        for key, num in sorted(self.n.cite.items(), key=lambda kv: kv[1]):
            p = self.par("Reference Entry")
            p.add_run(f"[{num}]\t")
            self.inline(p, self.n.refs[key], size=11)
        unused = [k for k in self.n.refs if k not in self.n.cite]
        if unused:
            print("WARNING: reference entries never cited:", ", ".join(unused))


def main():
    global SRC, OUT, FINAL
    args = sys.argv[1:]
    if "--src" in args:
        SRC = os.path.abspath(args[args.index("--src") + 1])
    if "--out" in args:
        OUT = os.path.abspath(args[args.index("--out") + 1])
    FINAL = "--final" in args
    refs = parse_refs(os.path.join(SRC, "07_references.md"))
    blocks = []
    for name in sorted(os.listdir(SRC)):
        if name.endswith(".md") and name != "07_references.md":
            blocks.extend(parse_md(os.path.join(SRC, name)))
    nums = Numbers(blocks, refs)
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    Builder(blocks, nums).build()
    words = sum(len(re.sub(r"[#*`|:\[\]{}-]", " ", t).split()) for b in blocks for t in Numbers.texts(b))
    print(f"built {OUT}")
    print(f"figures: {sum(1 for b in blocks if b['t']=='fig')}, tables: {sum(1 for b in blocks if b['t']=='tab')}, "
          f"citations: {len(nums.cite)}, approx words (paragraphs, lists, captions, cells): {words}")


if __name__ == "__main__":
    main()
