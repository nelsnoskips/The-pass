"""Framed certificate: walnut moulding with mitred corners, a cream mat
with a bevel cut, the logo printed on paper, and a faint glass sheen."""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

W, H = 640, 800
FR = 46          # moulding width
MAT = 64         # mat width
rng = np.random.default_rng(7)

def grain(w, h, seed):
    r = np.random.default_rng(seed)
    # long streaks along x: low-frequency noise in y, stretched in x
    base = r.normal(size=(h, max(4, w // 60)))
    base = np.array(Image.fromarray(((base - base.min()) / np.ptp(base) * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC), dtype=np.float32) / 255
    fine = r.normal(size=(h, max(4, w // 8)))
    fine = np.array(Image.fromarray(((fine - fine.min()) / np.ptp(fine) * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC), dtype=np.float32) / 255
    rows = r.normal(size=(h, 1)).repeat(w, 1)
    rows = np.array(Image.fromarray(((rows - rows.min()) / np.ptp(rows) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8)), dtype=np.float32) / 255
    g = 0.45 * base + 0.25 * fine + 0.30 * rows
    dark = np.array([52, 34, 22], np.float32)
    light = np.array([112, 76, 50], np.float32)
    rgb = dark + (light - dark) * g[..., None]
    return rgb

def moulding_strip(length, seed):
    # profile across the width: rounded outer edge, flat face, inner lip
    g = grain(length, FR, seed)
    t = np.linspace(0, 1, FR)[:, None]
    shade = 0.78 + 0.32 * np.sin(np.clip(t * 1.6, 0, 1) * np.pi / 2)  # outer roll lit
    shade = shade - 0.35 * np.clip((t - 0.86) / 0.14, 0, 1)             # inner lip shadow
    shade[0:2] *= 0.7                                                   # outer edge
    return g * shade[..., None]

def build(logo_path, out_path, seed):
    img = np.zeros((H, W, 3), np.float32)
    # four sides with mitres: draw full strips then mask by triangles
    top = moulding_strip(W, seed)                      # (FR, W)
    bottom = moulding_strip(W, seed + 1)[::-1]         # lit edge outward
    left = np.transpose(moulding_strip(H, seed + 2), (1, 0, 2))   # (H, FR)
    right = np.transpose(moulding_strip(H, seed + 3), (1, 0, 2))[:, ::-1]
    yy, xx = np.mgrid[0:H, 0:W]
    m_top = (yy < FR) & (xx >= yy) & (W - 1 - xx >= yy)
    m_bot = (H - 1 - yy < FR) & (xx >= H - 1 - yy) & (W - 1 - xx >= H - 1 - yy)
    m_left = (xx < FR) & ~m_top & ~m_bot
    m_right = (W - 1 - xx < FR) & ~m_top & ~m_bot
    img[:FR][m_top[:FR]] = top[m_top[:FR]]
    bsl = slice(H - FR, H)
    img[bsl][m_bot[bsl]] = bottom[m_bot[bsl]]
    img[:, :FR][m_left[:, :FR]] = left[m_left[:, :FR]]
    img[:, W - FR:][m_right[:, W - FR:]] = right[m_right[:, W - FR:]]
    # light from top-left: dim bottom and right sides a touch
    img[m_bot] *= 0.82
    img[m_right] *= 0.88
    # mitre seams
    seam = np.zeros((H, W), bool)
    for d in range(FR):
        for (y, x) in ((d, d), (d, W - 1 - d), (H - 1 - d, d), (H - 1 - d, W - 1 - d)):
            seam[y, x] = True
    img[seam] *= 0.75

    # mat
    x0, y0, x1, y1 = FR, FR, W - FR, H - FR
    mat = np.array([238, 234, 224], np.float32) + rng.normal(0, 2.2, size=(y1 - y0, x1 - x0, 1))
    img[y0:y1, x0:x1] = mat
    # shadow the moulding casts on the mat (top and left)
    for i in range(10):
        a = 0.22 * (1 - i / 10) ** 2
        img[y0 + i, x0:x1] *= 1 - a
        img[y0:y1, x0 + i] *= 1 - a
    # bevel window
    bx0, by0, bx1, by1 = x0 + MAT, y0 + MAT, x1 - MAT, y1 - MAT
    BV = 6
    core = np.array([250, 248, 242], np.float32)
    img[by0 - BV:by1 + BV, bx0 - BV:bx1 + BV] = core
    img[by1:by1 + BV, bx0 - BV:bx1 + BV] *= 0.93   # bottom bevel in shade
    img[by0 - BV:by1 + BV, bx1:bx1 + BV] *= 0.95   # right bevel
    # paper
    paper = np.array([252, 251, 248], np.float32) + rng.normal(0, 1.6, size=(by1 - by0, bx1 - bx0, 1))
    img[by0:by1, bx0:bx1] = paper
    for i in range(5):   # bevel's shadow on the paper, top/left
        a = 0.10 * (1 - i / 5)
        img[by0 + i, bx0:bx1] *= 1 - a
        img[by0:by1, bx0 + i] *= 1 - a

    # logo, printed: multiply onto paper, slightly softened ink
    logo = Image.open(logo_path).convert("RGB")
    pw, ph = bx1 - bx0, by1 - by0
    s = min(pw * 0.78 / logo.width, ph * 0.70 / logo.height)
    lw, lh = int(logo.width * s), int(logo.height * s)
    logo = logo.resize((lw, lh), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.35))
    L = np.array(logo, np.float32) / 255
    ink = 0.94 * L + 0.06       # ink never fully black on paper
    lx = bx0 + (pw - lw) // 2
    ly = by0 + int((ph - lh) * 0.42)
    img[ly:ly + lh, lx:lx + lw] *= ink

    out = np.clip(img, 0, 255)
    # glass: faint diagonal sheen over the opening and mat
    gy, gx = np.mgrid[0:H, 0:W]
    d = (gx / W) * 0.9 + (gy / H) * -0.55
    band = np.exp(-((d - 0.18) / 0.10) ** 2) * 0.10 + np.exp(-((d - 0.42) / 0.03) ** 2) * 0.05
    inside = (gx >= x0) & (gx < x1) & (gy >= y0) & (gy < y1)
    out[inside] = out[inside] + (255 - out[inside]) * band[inside][:, None]
    # a touch of overall lighting falloff, top-left key
    fall = 1.03 - 0.10 * ((gx / W) * 0.4 + (gy / H) * 0.6)
    out = np.clip(out * fall[..., None], 0, 255).astype(np.uint8)
    Image.fromarray(out).save(out_path, "WEBP", quality=88, method=6)

if __name__ == "__main__":
    build(sys.argv[1], sys.argv[2], int(sys.argv[3]))
