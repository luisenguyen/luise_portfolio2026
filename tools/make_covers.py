"""v34: one clean 4:3 cover per project (1200x900 WebP).
styles: flat (piece on a soft tinted backdrop), phone (vertical piece in a phone frame), browser (page capture in a
browser window), tri (three vertical posters), bleed (photo mockup cropped to 4:3).
The backdrop's edge colour is the project's tint, so the project page can extend the cover to 16:9 with that colour."""
import json, sys, os, colorsys
from PIL import Image, ImageDraw, ImageFilter
SITE = sys.argv[1]; SPEC = json.load(open(sys.argv[2])); OUT = os.path.join(SITE, 'img/cover'); os.makedirs(OUT, exist_ok=True)
W, H = 1200, 900

def tint_of(im):
    sm = im.convert('RGB').resize((48, 48)); px = list(sm.getdata())
    # weight saturated pixels more so the tint follows the design's main colour, not white margins
    acc = [0, 0, 0]; wsum = 0
    for r, g, b in px:
        h, l, s = colorsys.rgb_to_hls(r/255, g/255, b/255)
        w = 0.15 + s * (1 - abs(l - .5) * 1.6)
        acc[0] += r*w; acc[1] += g*w; acc[2] += b*w; wsum += w
    r, g, b = [a/wsum/255 for a in acc]
    h, l, s = colorsys.rgb_to_hls(r, g, b)
    r, g, b = colorsys.hls_to_rgb(h, 0.935, min(s, .7) * .55)
    return tuple(int(round(c*255)) for c in (r, g, b))

def backdrop(t):
    bg = Image.new('RGB', (W, H), t)
    glow = Image.new('L', (W, H), 0); d = ImageDraw.Draw(glow)
    d.ellipse((W*.18, H*.12, W*.82, H*.92), fill=150)
    glow = glow.filter(ImageFilter.GaussianBlur(120))
    bg.paste(Image.new('RGB', (W, H), (255, 255, 255)), (0, 0), glow)
    # edges back to the exact tint (the hero extends the cover with this colour)
    edge = Image.new('L', (W, H), 255); d = ImageDraw.Draw(edge); d.rectangle((40, 30, W-40, H-30), fill=0)
    edge = edge.filter(ImageFilter.GaussianBlur(26))
    bg.paste(Image.new('RGB', (W, H), t), (0, 0), edge)
    return bg

def rmask(size, rad):
    s = 4; m = Image.new('L', (size[0]*s, size[1]*s), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, size[0]*s-1, size[1]*s-1), rad*s, fill=255)
    return m.resize(size, Image.LANCZOS)

def shadow(bg, box, rad, t, strength=.30, blur=26, dy=18):
    x, y, w, h = box
    sh = Image.new('L', (W, H), 0); ImageDraw.Draw(sh).rounded_rectangle((x+8, y+dy, x+w-8, y+h+dy), rad, fill=int(255*strength))
    sh = sh.filter(ImageFilter.GaussianBlur(blur))
    dark = tuple(int(c*.35) for c in t)
    bg.paste(Image.new('RGB', (W, H), dark), (0, 0), sh)

def place(bg, im, x, y, rad, t, **kw):
    shadow(bg, (x, y, im.width, im.height), rad, t, **kw)
    bg.paste(im, (x, y), rmask(im.size, rad))

def fit(im, mw, mh):
    r = min(mw/im.width, mh/im.height); return im.resize((max(1, round(im.width*r)), max(1, round(im.height*r))), Image.LANCZOS)

def phone(im, h):
    bez = 15; sw = round((h - 2*bez) * im.width / im.height); sh_ = h - 2*bez
    scr = im.resize((sw, sh_), Image.LANCZOS)
    fw, fh = sw + 2*bez, h
    frame = Image.new('RGB', (fw, fh), (24, 20, 30))
    frame.paste(scr, (bez, bez), rmask((sw, sh_), 34))
    d = ImageDraw.Draw(frame); pw = 86; d.rounded_rectangle(((fw-pw)//2, bez+10, (fw+pw)//2, bez+34), 12, fill=(12, 10, 16))
    return frame

def build(slug, spec):
    style = spec['style']; srcs = [os.path.join(SITE, s) for s in spec['src']]
    ims = [Image.open(s).convert('RGB') for s in srcs]
    if style == 'bleed':
        im = ims[0]; r = W/H
        if im.width/im.height > r: nw = round(im.height*r); x0 = round((im.width-nw) * spec.get('vx', .5)); im = im.crop((x0, 0, x0+nw, im.height))
        else: nh = round(im.width/r); top = round((im.height-nh) * spec.get('vy', .5)); im = im.crop((0, top, im.width, top+nh))
        out = im.resize((W, H), Image.LANCZOS); t = tint_of(out)
        return out, t
    t = tint_of(ims[0]) if 'tint' not in spec else tuple(spec['tint'])
    bg = backdrop(t)
    if style == 'flat':
        im = fit(ims[0], W*spec.get('mw', .78), H*spec.get('mh', .76))
        place(bg, im, (W-im.width)//2, (H-im.height)//2 - 6, 12, t)
    elif style == 'phone':
        fr = phone(ims[0], int(H*.86))
        place(bg, fr, (W-fr.width)//2, (H-fr.height)//2 - 6, 48, t, strength=.36)
    elif style == 'browser':
        im = ims[0]; ww = int(W*.80); im = im.resize((ww, round(im.height*ww/im.width)), Image.LANCZOS)
        maxh = int(H*.78) - 34
        if im.height > maxh: im = im.crop((0, 0, ww, maxh))
        win = Image.new('RGB', (ww, im.height+34), (246, 245, 248)); d = ImageDraw.Draw(win)
        for k, c in enumerate([(255, 95, 87), (255, 189, 46), (40, 200, 64)]): d.ellipse((16+k*20, 11, 28+k*20, 23), fill=c)
        d.rounded_rectangle((90, 8, ww-90, 26), 9, fill=(232, 230, 236))
        win.paste(im, (0, 34))
        place(bg, win, (W-ww)//2, (H-win.height)//2 - 6, 12, t)
    elif style == 'tri':
        hh = int(H*spec.get('th', .70)); parts = [fit(i, W, hh) for i in ims]; gap = 26
        tot = sum(p.width for p in parts) + gap*(len(parts)-1); x = (W-tot)//2
        for k, p in enumerate(parts):
            y = (H-p.height)//2 - 6 + (0 if k == 1 else 22)
            place(bg, p, x, y, 10, t); x += p.width + gap
    return bg, t

tints = {}
for slug, spec in SPEC.items():
    out, t = build(slug, spec)
    out.save(os.path.join(OUT, slug + '.webp'), 'WEBP', quality=80, method=5)
    tints[slug] = '#%02x%02x%02x' % t
json.dump(tints, open(sys.argv[3] if len(sys.argv) > 3 else os.path.join(OUT, '_tints.json'), 'w'), indent=1)
print(len(tints), 'covers')
