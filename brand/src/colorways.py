"""Recoloured versions of the flag-less logo (assets/logo-noflag.png) for colourway mock-ups.

  logo-noflag-blackorange.png  navy/blue -> black, red -> safety orange (silver and white kept)
  logo-noflag-blueleft.png     brand colours, but the left-hand swoosh and the red underline in blue

Run: python3 -I src/colorways.py
"""
import colorsys, os
import numpy as np
from PIL import Image

root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets')
img = np.asarray(Image.open(os.path.join(root, 'logo-noflag.png')).convert('RGBA')).astype(np.float32) / 255
rgb, a = img[..., :3], img[..., 3:]
r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
mx, mn = rgb.max(-1), rgb.min(-1)
v, s = mx, np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
# hue in degrees
d = np.maximum(mx - mn, 1e-6)
h = np.select([mx == r, mx == g], [((g - b) / d) % 6, (b - r) / d + 2], (r - g) / d + 4) * 60
is_red = ((h < 22) | (h > 330)) & (s > 0.45) & (v > 0.35)
is_blue = (h > 195) & (h < 255) & (s > 0.3)


def hsv_to_rgb(hh, ss, vv):
    f = np.vectorize(colorsys.hsv_to_rgb, otypes=[np.float32, np.float32, np.float32])
    return np.stack(f(hh / 360, ss, vv), -1)


def save(out, name):
    Image.fromarray((np.concatenate([out, a], -1) * 255).round().astype(np.uint8), 'RGBA').save(os.path.join(root, name))


# Black and orange
out = rgb.copy()
out[is_blue] = np.stack([v[is_blue] * 0.16] * 3, -1)               # navy -> near-black, shading kept
out[is_red] = hsv_to_rgb(np.full(is_red.sum(), 24.0), np.clip(s[is_red] * 1.05, 0, 1), np.clip(v[is_red] * 1.18, 0, 1))
save(out, 'logo-noflag-blackorange.png')

# Left swoosh + underline in blue (thermometer, needle, REPAIR and the dots stay red)
H, W = r.shape
yy, xx = np.mgrid[0:H, 0:W]
region = (yy > 195) & (yy < 300) & (xx < 1010)
region &= ~((xx >= 136) & (xx <= 164) & (yy < 226))                 # thermometer stem
region &= ~(((xx - 148) ** 2 + (yy - 240) ** 2) < 25 ** 2)          # thermometer bulb
region &= ~((xx >= 212) & (xx <= 272) & (yy < 224))                 # stopwatch needle
region &= ~((xx >= 290) & (yy < 233))                               # REPAIR lettering
m = is_red & region
out = rgb.copy()
out[m] = hsv_to_rgb(np.full(m.sum(), 218.0), np.clip(s[m], 0, 1), np.clip(v[m] * 0.72, 0, 1))
save(out, 'logo-noflag-blueleft.png')
print('wrote colourway bases')
