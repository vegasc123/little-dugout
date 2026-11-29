# Builds the store's hero video: ball -> cap -> jersey 360 turns (Adobe Firefly clips),
# each opening on a held front frame where logos "stamp" onto the product, white-flash
# transitions, and a Little Dugout end card. Output: hero.mp4 (1280x720, 24 fps, no audio).
import glob, subprocess, math
import numpy as np
from PIL import Image, ImageFilter

import sys
W, H, FPS = 1920, 1080, 24
S = W / 1280          # positions below are written for 1280x720 and scaled
NAVY_DEEP = (17, 28, 51)
SRC = {k: glob.glob(f'/mnt/user-data/uploads/*{k}-360{s}.mp4')[0] for k, s in [('ball', ''), ('cap', ''), ('jersey', '-b')]}

def frames(path, start, end, speed=1.5):
    """Decoded RGB frames from start..end seconds, sped up by `speed`."""
    cmd = ['ffmpeg', '-v', 'error', '-ss', str(start), '-to', str(end), '-i', path,
           '-vf', f'setpts=PTS/{speed},fps={FPS},scale={W}:{H}:flags=lanczos,unsharp=5:5:0.5', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']
    raw = subprocess.run(cmd, capture_output=True, check=True).stdout
    return [np.frombuffer(raw[i:i + W * H * 3], np.uint8).reshape(H, W, 3) for i in range(0, len(raw), W * H * 3)]

def still(path, t):
    return frames(path, t, t + 0.2, 1)[0]

def logo(name, width):
    im = Image.open(f'/home/claude/vid/logos/{name}.png').convert('RGBA')
    im = im.crop(im.getbbox()); width = round(width * S)
    return im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)

def ease_out_back(t):
    c = 1.4; t -= 1
    return 1 + (c + 1) * t ** 3 + c * t ** 2

def stamp(base, lg, cx, cy, t_in, t, hold):
    """Logo pops onto the product: scale 1.3 -> 1 with fade-in, then fades out at the end of `hold`."""
    if t < t_in or t > t_in + hold: return base
    k = (t - t_in)
    grow = min(1, k / 0.28)
    s = 1.3 - 0.3 * ease_out_back(grow)
    a = min(1, k / 0.18) * min(1, (t_in + hold - t) / 0.18)
    l = lg.resize((max(1, round(lg.width * s)), max(1, round(lg.height * s))), Image.LANCZOS)
    alpha = np.asarray(l)[..., 3].astype(float) * a / 255
    shadow = Image.fromarray((alpha * 120).astype(np.uint8)).filter(ImageFilter.GaussianBlur(6 * S))
    img = Image.fromarray(base).convert('RGBA')
    cx, cy = cx * S, cy * S
    x, y = round(cx - l.width / 2), round(cy - l.height / 2)
    sh = Image.new('RGBA', l.size, (0, 0, 0, 0)); sh.putalpha(shadow)
    img.alpha_composite(sh, (x + round(3 * S), y + round(5 * S)))
    ll = l.copy(); ll.putalpha(Image.fromarray((alpha * 255).astype(np.uint8)))
    img.alpha_composite(ll, (x, y))
    return np.asarray(img.convert('RGB'))

def zoom(fr, z, cx, cy):
    if abs(z - 1) < 1e-4: return fr
    cx, cy = cx * S, cy * S
    im = Image.fromarray(fr); w, h = W / z, H / z
    box = (cx - w * cx / W, cy - h * cy / H, cx - w * cx / W + w, cy - h * cy / H + h)
    return np.asarray(im.resize((W, H), Image.BICUBIC, box=box))

def hold_segment(base, stamps, dur, cx, cy):
    """Front frame held for `dur` s with a slow push-in while logos stamp on, one after another."""
    out, n = [], round(dur * FPS)
    for i in range(n):
        t = i / FPS
        fr = base
        for lg, x, y, t_in, hold in stamps: fr = stamp(fr, lg, x, y, t_in, t, hold)
        out.append(zoom(fr, 1 + 0.035 * t / dur, cx, cy))
    return out, 1 + 0.035 * (n - 1) / FPS / dur

def ease_zoom_back(seq, z0, cx, cy, n=10):
    """Release the push-in smoothly over the first frames of the spin."""
    return [zoom(f, 1 + (z0 - 1) * max(0, 1 - i / n), cx, cy) for i, f in enumerate(seq)]

def flash(a, b, n=12):
    """Cross through white: a fades to white, white fades to b."""
    w = np.full_like(a[-1], 255)
    # blend over the overlapping tail/head so motion continues through the flash
    out = []
    for i in range(n):
        t = i / (n - 1)
        src = a[len(a) - n + i] if t < .5 else b[i]
        m = 1 - abs(t - .5) * 2           # 0 -> 1 -> 0
        out.append((src * (1 - m) + w * m).astype(np.uint8))
    return a[:len(a) - n] + out + b[n:]

def fade_to(seq, color, n):
    c = np.array(color, np.uint8)
    return seq[:-n] + [(f * (1 - (i + 1) / n) + c * ((i + 1) / n)).astype(np.uint8) for i, f in enumerate(seq[-n:])]

def fade_from(seq, color, n):
    c = np.array(color, np.uint8)
    return [(f * (i / n) + c * (1 - i / n)).astype(np.uint8) for i, f in enumerate(seq[:n])] + seq[n:]

L = {k: logo(k, w) for k, w in [('ld-color', 300), ('ld-reverse', 260), ('luca-navy', 300), ('luca-cream', 260)]}
L['ld-reverse-sm'] = logo('ld-reverse', 230); L['luca-cream-sm'] = logo('luca-cream', 230)

# Ball: front frame at 1.0 s; logos on the clean side of the leather.
b0 = still(SRC['ball'], 1.0)
bh, bz = hold_segment(b0, [(L['ld-color'], 690, 345, .15, 1.05), (L['luca-navy'], 690, 350, 1.25, 1.05)], 2.4, 690, 350)
ball = bh + ease_zoom_back(frames(SRC['ball'], 1.0, 7.6), bz, 690, 350)
ball = fade_from(ball, NAVY_DEEP, 10)

# Cap: front panel at 1.05 s.
c0 = still(SRC['cap'], 1.05)
ch, cz = hold_segment(c0, [(L['luca-cream-sm'], 640, 300, .15, 1.05), (L['ld-reverse-sm'], 640, 295, 1.25, 1.05)], 2.4, 640, 300)
cap = ch + ease_zoom_back(frames(SRC['cap'], 1.05, 7.9), cz, 640, 300)

# Jersey: front at 0.67 s (studio light, two buttons); logos on the chest below the placket.
j0 = still(SRC['jersey'], 0.67)
jh, jz = hold_segment(j0, [(L['ld-reverse'], 640, 375, .15, 1.05), (L['luca-cream'], 640, 380, 1.25, 1.05)], 2.4, 640, 360)
jersey = jh + ease_zoom_back(frames(SRC['jersey'], 0.67, 7.7), jz, 640, 360)

seq = flash(ball, cap)
seq = flash(seq, jersey)
seq = fade_to(seq, NAVY_DEEP, 12)

# End card: Little Dugout logo on navy.
bg = np.zeros((H, W, 3), np.uint8); bg[:] = NAVY_DEEP
end_logo = logo('ld-reverse', 560)
for i in range(round(2.6 * FPS)):
    seq.append(stamp(bg, end_logo, 640, 360, 0.1, i / FPS, 2.35))

enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                        '-an', '-c:v', 'libx264', '-preset', 'slow', '-tune', 'film', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', 'hero-1080.mp4']  # web copies: re-encode at crf 21 (1080p) and crf 22 (720p),
                       stdin=subprocess.PIPE)
for f in seq: enc.stdin.write(np.ascontiguousarray(f).tobytes())
enc.stdin.close(); enc.wait()
print('frames', len(seq), 'seconds', round(len(seq) / FPS, 2))
