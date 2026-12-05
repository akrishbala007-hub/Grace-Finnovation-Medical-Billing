"""Build the Grace Finovation wordmark logo files with text converted to outlines.

Usage: python3 build_logo.py <manrope woff2 dir> <export dir> [repo root]
Needs: pip install fonttools brotli uharfbuzz ; npm i @fontsource/manrope (for the font files).
"""
import io, sys, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
import uharfbuzz as hb

FONT_DIR = sys.argv[1]
OUT = sys.argv[2]
os.makedirs(OUT, exist_ok=True)

def load(weight):
    path = f"{FONT_DIR}/manrope-latin-{weight}-normal.woff2"
    tt = TTFont(path)
    buf = io.BytesIO(); tt.flavor = None; tt.save(buf)
    data = buf.getvalue()
    return TTFont(io.BytesIO(data)), hb.Font(hb.Face(data))

FONTS = {w: load(w) for w in (600, 800)}

def text_path(text, weight, size, x, baseline, tracking_em=0.0):
    """Return (svg path d, advance width) for text at size px, starting at x, on baseline y."""
    tt, hbfont = FONTS[weight]
    upem = tt["head"].unitsPerEm
    buf = hb.Buffer(); buf.add_str(text); buf.guess_segment_properties()
    hb.shape(hbfont, buf, {"kern": True, "liga": True})
    gs = tt.getGlyphSet(); order = tt.getGlyphOrder()
    scale = size / upem
    pen = SVGPathPen(gs, ntos=lambda v: ("%.1f" % v).rstrip("0").rstrip("."))
    cx = x
    for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
        name = order[info.codepoint]
        t = TransformPen(pen, (scale, 0, 0, -scale, cx + pos.x_offset * scale, baseline - pos.y_offset * scale))
        gs[name].draw(t)
        cx += pos.x_advance * scale + tracking_em * size
    return pen.getCommands(), cx - x - tracking_em * size

def coin(cx_left, baseline, S, fill, tick):
    d = 0.76 * S
    top = baseline - 0.68 * S
    k = d / 48
    tx, ty = cx_left, top
    circle = f'<circle cx="{tx + 24*k:.2f}" cy="{ty + 24*k:.2f}" r="{21*k:.2f}" fill="{fill}"/>'
    p = lambda a, b: f"{tx + a*k:.2f} {ty + b*k:.2f}"
    path = f'<path d="M{p(14.5,24.5)}L{p(21,31)}L{p(34,17)}" fill="none" stroke="{tick}" stroke-width="{5.5*k:.2f}" stroke-linecap="round" stroke-linejoin="round"/>'
    return circle + path, d

def wordmark(text_color, coin_fill, tick, sub_color, S=100, sub=True):
    """Horizontal logo. Returns (svg inner, width, height)."""
    track = -0.035
    pad = 0.04 * S
    base = 0.86 * S
    d1, w1 = text_path("grace fin", 800, S, 0, base, track)
    gap = 0.035 * S
    cx = w1 + gap
    c, cw = coin(cx, base, S, coin_fill, tick)
    x2 = cx + cw + gap
    d2, w2 = text_path("vation", 800, S, x2, base, track)
    width = x2 + w2
    parts = [f'<path d="{d1} {d2}" fill="{text_color}"/>', c]
    height = base + 0.24 * S
    if sub:
        sb = base + 0.62 * S
        d3, w3 = text_path("medical billing", 600, 0.36 * S, 0.02 * S, sb, 0.02)
        parts.append(f'<path d="{d3}" fill="{sub_color}"/>')
        height = sb + 0.12 * S
    return "".join(parts), width + pad, height

def svg(inner, w, h, bg=None, title="Grace Finovation Medical Billing"):
    bgrect = f'<rect width="{w:.1f}" height="{h:.1f}" fill="{bg}"/>' if bg else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.1f} {h:.1f}" width="{w:.0f}" height="{h:.0f}" role="img" aria-label="{title}">'
            f'<title>{title}</title>{bgrect}{inner}</svg>\n')

NAVY, INK, GOLD, GOLD_LIGHT, MUTED, NAVY_DEEP = "#0f2a4d", "#0a1b33", "#d4a72c", "#e8c55f", "#4a586c", "#0f2a4d"

# 1. Horizontal logo, for light backgrounds
inner, w, h = wordmark(INK, GOLD, INK, MUTED)
open(f"{OUT}/grace-finovation-logo.svg", "w").write(svg(inner, w, h))
# 2. Horizontal logo, for dark backgrounds
inner, w2, h2 = wordmark("#ffffff", GOLD_LIGHT, NAVY_DEEP, GOLD_LIGHT)
open(f"{OUT}/grace-finovation-logo-white.svg", "w").write(svg(inner, w2, h2))
# 3. Icon: navy tile with the gold check coin
icon = (f'<rect width="48" height="48" rx="12" fill="{NAVY}"/><circle cx="24" cy="24" r="13" fill="{GOLD}"/>'
        f'<path d="M18.3 24.3 22.2 28.2 30 19.8" fill="none" stroke="{NAVY}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>')
open(f"{OUT}/grace-finovation-icon.svg", "w").write(svg(icon, 48, 48))
# 4. Coin only
coin_only = (f'<circle cx="24" cy="24" r="21" fill="{GOLD}"/><path d="M14.5 24.5 21 31 34 17" fill="none" stroke="{INK}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>')
open(f"{OUT}/grace-finovation-coin.svg", "w").write(svg(coin_only, 48, 48))
# 5. Square profile logo (Clutch, LinkedIn, Google): navy square, stacked wordmark centred
def stacked(text_color, coin_fill, tick, sub_color, S=100):
    track = -0.035
    b1 = 0.86 * S
    d1, w1 = text_path("grace", 800, S, 0, b1, track)
    b2 = b1 + 1.0 * S
    d2, wf = text_path("fin", 800, S, 0, b2, track)
    gap = 0.035 * S
    c, cw = coin(wf + gap, b2, S, coin_fill, tick)
    x2 = wf + gap + cw + gap
    d3, wv = text_path("vation", 800, S, x2, b2, track)
    b3 = b2 + 0.62 * S
    d4, w4 = text_path("medical billing", 600, 0.36 * S, 0.02 * S, b3, 0.02)
    inner = f'<path d="{d1} {d2} {d3}" fill="{text_color}"/>{c}<path d="{d4}" fill="{sub_color}"/>'
    return inner, x2 + wv, b3 + 0.12 * S
S = 100
inner, ww, hh = stacked("#ffffff", GOLD_LIGHT, NAVY_DEEP, GOLD_LIGHT, S=S)
side = 1024
scale = (side * 0.66) / ww
ox = (side - ww * scale) / 2
oy = (side - hh * scale) / 2
sq = f'<rect width="{side}" height="{side}" fill="{NAVY}"/><g transform="translate({ox:.1f} {oy:.1f}) scale({scale:.4f})">{inner}</g>'
open(f"{OUT}/grace-finovation-square.svg", "w").write(svg(sq, side, side))

# Website assets
WEB = sys.argv[3] if len(sys.argv) > 3 else None
if WEB:
    os.makedirs(f"{WEB}/public/brand", exist_ok=True)
    for fname, args in {"grace-finovation-logo.svg": (INK, GOLD, INK, MUTED), "grace-finovation-logo-white.svg": ("#ffffff", GOLD_LIGHT, NAVY_DEEP, GOLD_LIGHT)}.items():
        inner, w_, h_ = wordmark(*args)
        open(f"{WEB}/public/brand/{fname}", "w").write(svg(inner, w_, h_))

# Website assets
WEB = sys.argv[3] if len(sys.argv) > 3 else None
if WEB:
    os.makedirs(f"{WEB}/public/brand", exist_ok=True)
    for fname, args in {"grace-finovation-logo.svg": (INK, GOLD, INK, MUTED), "grace-finovation-logo-white.svg": ("#ffffff", GOLD_LIGHT, NAVY_DEEP, GOLD_LIGHT)}.items():
        inner, w_, h_ = wordmark(*args)
        open(f"{WEB}/public/brand/{fname}", "w").write(svg(inner, w_, h_))
    inner, w_, h_ = stacked("#ffffff", GOLD_LIGHT, NAVY_DEEP, GOLD_LIGHT)
    open(f"{WEB}/public/brand/grace-finovation-square.svg", "w").write(svg(f'<rect x="-60" y="-60" width="{w_+120:.1f}" height="{h_+120:.1f}" fill="{NAVY}"/>' + inner, w_, h_))
    open(f"{WEB}/app/icon.svg", "w").write(svg(icon, 48, 48).replace(' width="48" height="48" role="img" aria-label="Grace Finovation Medical Billing"><title>Grace Finovation Medical Billing</title>', '>'))
    # TS module with raw path data for generated images (Open Graph)
    track=-0.035; S=100; base=0.86*S
    d1,w1=text_path("grace fin",800,S,0,base,track); gap=0.035*S; cxl=w1+gap; cd=0.76*S
    d2,w2=text_path("vation",800,S,cxl+cd+gap,base,track)
    sb=base+0.62*S; d3,_=text_path("medical billing",600,0.36*S,0.02*S,sb,0.02)
    k=cd/48; top=base-0.68*S
    ts=("// Generated from scripts/brand/build_logo.py. Outlined Manrope paths for the Grace Finovation wordmark.\n"
        f"export const WORDMARK = {{\n  width: {cxl+cd+gap+w2+0.04*S:.1f},\n  height: {sb+0.12*S:.1f},\n"
        f"  text: \"{d1} {d2}\",\n  sub: \"{d3}\",\n"
        f"  coin: {{ cx: {cxl+24*k:.2f}, cy: {top+24*k:.2f}, r: {21*k:.2f}, tick: \"M{cxl+14.5*k:.2f} {top+24.5*k:.2f}L{cxl+21*k:.2f} {top+31*k:.2f}L{cxl+34*k:.2f} {top+17*k:.2f}\", stroke: {5.5*k:.2f} }},\n}};\n")
    open(f"{WEB}/lib/brand-paths.ts","w").write(ts)

# Website component data: paths for light and dark variants at S=100
import json
for name, args in {"light": (INK, GOLD, INK, MUTED), "dark": ("#ffffff", GOLD_LIGHT, NAVY_DEEP, GOLD_LIGHT)}.items():
    inner, w_, h_ = wordmark(*args)
    json.dump({"inner": inner, "w": round(w_, 1), "h": round(h_, 1)}, open(f"{OUT}/_web-{name}.json", "w"))
print("logo", round(w, 1), round(h, 1))
