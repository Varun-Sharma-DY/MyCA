"""Minimal SVG drawing kit used to generate the blackbook diagrams.

Design rules (so figures stay legible at 16 cm print width):
  * canvas width is 900 user units  -> 1 unit = 0.178 mm, so 15-unit text is ~7.6 pt in print
  * only a restrained palette; meaning is carried by line style as well as colour (prints in greyscale)
"""
from xml.sax.saxutils import escape

FONT = "Arial, Helvetica, sans-serif"

PALETTE = {
    "ui":     ("#E6EEF9", "#2F4A7A"),   # presentation / primary
    "state":  ("#EEF2FB", "#4A5E8F"),
    "svc":    ("#E7F3EC", "#2E6B3A"),   # services / domain logic
    "repo":   ("#F3EDF8", "#6B3FA0"),   # repositories
    "data":   ("#FBF3DC", "#8A6A12"),   # storage
    "engine": ("#E3F4F2", "#1F6F68"),   # rule engine
    "grey":   ("#F3F4F6", "#6B7280"),
    "warn":   ("#FFF4E5", "#B45309"),   # planned / simulated / not connected
    "white":  ("#FFFFFF", "#374151"),
    "ext":    ("#FFFFFF", "#111827"),
}


class Canvas:
    def __init__(self, w, h):
        self.w, self.h = w, h
        self.items = []

    # ---------------------------------------------------------------- text
    def text(self, x, y, s, size=15, anchor="middle", weight="normal", fill="#111827", italic=False):
        style = ' font-style="italic"' if italic else ""
        self.items.append(
            f'<text x="{x:.1f}" y="{y:.1f}" font-family="{FONT}" font-size="{size}" '
            f'text-anchor="{anchor}" font-weight="{weight}" fill="{fill}"{style}>{escape(s)}</text>'
        )

    def lines(self, cx, cy, lines, size=15, anchor="middle", weight="normal", fill="#111827", lh=None, first_bold=False):
        lh = lh or size * 1.25
        n = len(lines)
        y0 = cy - (n - 1) * lh / 2 + size * 0.35
        for i, ln in enumerate(lines):
            w = "bold" if (first_bold and i == 0) else weight
            self.text(cx, y0 + i * lh, ln, size, anchor, w, fill)

    # ---------------------------------------------------------------- shapes
    def rect(self, x, y, w, h, style="white", lines=None, size=15, rx=6, dash=False, weight="normal",
             first_bold=False, sw=1.5, anchor="middle", pad=10):
        fill, stroke = PALETTE[style]
        d = ' stroke-dasharray="6,4"' if dash else ""
        self.items.append(
            f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{rx}" fill="{fill}" '
            f'stroke="{stroke}" stroke-width="{sw}"{d}/>'
        )
        if lines:
            if isinstance(lines, str):
                lines = lines.split("\n")
            if anchor == "start":
                self.lines(x + pad, y + h / 2, lines, size, "start", weight, first_bold=first_bold)
            else:
                self.lines(x + w / 2, y + h / 2, lines, size, "middle", weight, first_bold=first_bold)

    def frame(self, x, y, w, h, title, style="grey", size=15, dash=True):
        """Titled boundary box (title sits inside the top-left corner)."""
        fill, stroke = PALETTE[style]
        d = ' stroke-dasharray="7,4"' if dash else ""
        self.items.append(
            f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="8" fill="none" '
            f'stroke="{stroke}" stroke-width="1.6"{d}/>'
        )
        self.text(x + 10, y + size + 4, title, size, "start", "bold", stroke)

    def ellipse(self, cx, cy, rx, ry, lines, style="ui", size=14):
        fill, stroke = PALETTE[style]
        self.items.append(
            f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="{rx}" ry="{ry}" fill="{fill}" stroke="{stroke}" stroke-width="1.5"/>'
        )
        if isinstance(lines, str):
            lines = lines.split("\n")
        self.lines(cx, cy, lines, size)

    def diamond(self, cx, cy, w, h, lines, style="warn", size=14):
        fill, stroke = PALETTE[style]
        pts = f"{cx},{cy-h/2} {cx+w/2},{cy} {cx},{cy+h/2} {cx-w/2},{cy}"
        self.items.append(f'<polygon points="{pts}" fill="{fill}" stroke="{stroke}" stroke-width="1.5"/>')
        if isinstance(lines, str):
            lines = lines.split("\n")
        self.lines(cx, cy, lines, size)

    def terminal(self, cx, cy, w, h, text, size=15):
        self.items.append(
            f'<rect x="{cx-w/2:.1f}" y="{cy-h/2:.1f}" width="{w}" height="{h}" rx="{h/2}" fill="#111827" stroke="#111827"/>'
        )
        self.text(cx, cy + size * 0.35, text, size, "middle", "bold", "#FFFFFF")

    def cylinder(self, x, y, w, h, lines, style="data", size=15):
        fill, stroke = PALETTE[style]
        ry = 9
        self.items.append(
            f'<path d="M{x},{y+ry} a{w/2},{ry} 0 0 1 {w},0 v{h-2*ry} a{w/2},{ry} 0 0 1 -{w},0 z" '
            f'fill="{fill}" stroke="{stroke}" stroke-width="1.5"/>'
            f'<path d="M{x},{y+ry} a{w/2},{ry} 0 0 0 {w},0" fill="none" stroke="{stroke}" stroke-width="1.5"/>'
        )
        if isinstance(lines, str):
            lines = lines.split("\n")
        self.lines(x + w / 2, y + h / 2 + ry / 2, lines, size)

    def store(self, x, y, w, h, tag, name, size=14):
        """DFD data store: open-ended rectangle with id cell."""
        fill, stroke = PALETTE["data"]
        self.items.append(
            f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" fill="{fill}" stroke="none"/>'
            f'<line x1="{x}" y1="{y}" x2="{x+w}" y2="{y}" stroke="{stroke}" stroke-width="1.5"/>'
            f'<line x1="{x}" y1="{y+h}" x2="{x+w}" y2="{y+h}" stroke="{stroke}" stroke-width="1.5"/>'
            f'<line x1="{x+38}" y1="{y}" x2="{x+38}" y2="{y+h}" stroke="{stroke}" stroke-width="1.5"/>'
        )
        self.text(x + 19, y + h / 2 + size * 0.35, tag, size, "middle", "bold", stroke)
        if isinstance(name, str):
            name = name.split("\n")
        self.lines(x + 38 + (w - 38) / 2, y + h / 2, name, size)

    def process(self, x, y, w, h, tag, lines, style="svc", size=14):
        """DFD process: rounded rectangle with a numbered header strip."""
        fill, stroke = PALETTE[style]
        self.items.append(
            f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="12" fill="{fill}" stroke="{stroke}" stroke-width="1.6"/>'
            f'<line x1="{x}" y1="{y+24}" x2="{x+w}" y2="{y+24}" stroke="{stroke}" stroke-width="1.2"/>'
        )
        self.text(x + w / 2, y + 17, tag, 13, "middle", "bold", stroke)
        if isinstance(lines, str):
            lines = lines.split("\n")
        self.lines(x + w / 2, y + 24 + (h - 24) / 2, lines, size)

    def actor(self, cx, y, name, size=14):
        s = "#111827"
        self.items.append(
            f'<g stroke="{s}" stroke-width="2" fill="none">'
            f'<circle cx="{cx}" cy="{y+8}" r="8"/>'
            f'<line x1="{cx}" y1="{y+16}" x2="{cx}" y2="{y+40}"/>'
            f'<line x1="{cx-14}" y1="{y+24}" x2="{cx+14}" y2="{y+24}"/>'
            f'<line x1="{cx}" y1="{y+40}" x2="{cx-12}" y2="{y+58}"/>'
            f'<line x1="{cx}" y1="{y+40}" x2="{cx+12}" y2="{y+58}"/></g>'
        )
        if isinstance(name, str):
            name = name.split("\n")
        for i, ln in enumerate(name):
            self.text(cx, y + 76 + i * size * 1.2, ln, size, "middle", "bold")

    # ---------------------------------------------------------------- connectors
    def arrow(self, pts, dash=False, head=True, color="#374151", width=1.6, both=False):
        d = " ".join(f"{'M' if i == 0 else 'L'}{x:.1f},{y:.1f}" for i, (x, y) in enumerate(pts))
        da = ' stroke-dasharray="6,4"' if dash else ""
        me = ' marker-end="url(#ah)"' if head else ""
        ms = ' marker-start="url(#ahs)"' if both else ""
        self.items.append(
            f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{width}"{da}{me}{ms}/>'
        )

    def line(self, x1, y1, x2, y2, color="#6B7280", width=1.3, dash=False):
        da = ' stroke-dasharray="6,4"' if dash else ""
        self.items.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{color}" stroke-width="{width}"{da}/>')

    def tag(self, x, y, s, size=13, anchor="middle", fill="#374151", bg=True, italic=False):
        """Small label with white backing so it stays readable on top of lines."""
        if bg:
            w = len(s) * size * 0.5 + 6
            bx = x - w / 2 if anchor == "middle" else (x - 3 if anchor == "start" else x - w + 3)
            self.items.append(f'<rect x="{bx:.1f}" y="{y-size:.1f}" width="{w:.1f}" height="{size+5}" fill="#FFFFFF" opacity="0.9"/>')
        self.text(x, y, s, size, anchor, "normal", fill, italic)

    # ---------------------------------------------------------------- output
    def svg(self):
        defs = (
            '<defs>'
            '<marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">'
            '<path d="M0,0 L10,5 L0,10 z" fill="#374151"/></marker>'
            '<marker id="ahs" viewBox="0 0 10 10" refX="1" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">'
            '<path d="M10,0 L0,5 L10,10 z" fill="#374151"/></marker>'
            '</defs>'
        )
        body = "\n".join(self.items)
        return (
            f'<svg xmlns="http://www.w3.org/2000/svg" width="{self.w}" height="{self.h}" viewBox="0 0 {self.w} {self.h}">'
            f'{defs}<rect width="{self.w}" height="{self.h}" fill="#FFFFFF"/>{body}</svg>'
        )

    def save(self, path):
        with open(path, "w", encoding="utf-8") as f:
            f.write(self.svg())
