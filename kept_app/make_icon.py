# --------------------------------------------------
# Draw the Kept app icon
# --------------------------------------------------

# Makes web/icon.png (used inside the app) and Kept.icns (the Mac app icon).
# Run once: python3 make_icon.py

import os
import shutil
import subprocess
from PIL import Image, ImageDraw, ImageFilter

APP_DIR = os.path.dirname(os.path.abspath(__file__))
SIZE = 1024
TOP_LEFT = (16, 185, 129)      # Emerald
BOTTOM_RIGHT = (14, 165, 233)  # Sky blue


def gradient(size):
    # Diagonal blend from emerald (top left) to sky blue (bottom right)
    small = Image.new('RGB', (64, 64))
    for x in range(64):
        for y in range(64):
            t = (x + y) / 126
            small.putpixel((x, y), tuple(int(a + (b - a) * t) for a, b in zip(TOP_LEFT, BOTTOM_RIGHT)))
    return small.resize((size, size), Image.BICUBIC)


def draw_icon():
    icon = Image.new('RGBA', (SIZE, SIZE), (0, 0, 0, 0))

    # Rounded square (Mac icons leave a margin around the shape)
    margin = 100
    mask = Image.new('L', (SIZE, SIZE), 0)
    ImageDraw.Draw(mask).rounded_rectangle([margin, margin, SIZE - margin, SIZE - margin], radius=185, fill=255)

    # Soft shadow under the square
    shadow = Image.new('RGBA', (SIZE, SIZE), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle([margin, margin + 18, SIZE - margin, SIZE - margin + 18], radius=185, fill=(0, 0, 0, 90))
    icon = Image.alpha_composite(icon, shadow.filter(ImageFilter.GaussianBlur(22)))

    background = gradient(SIZE).convert('RGBA')
    icon.paste(background, (0, 0), mask)

    # Receipt: white paper with a zigzag bottom edge
    draw = ImageDraw.Draw(icon)
    left, right, top, bottom = 330, 694, 250, 740
    teeth = 6
    width = (right - left) / teeth
    paper = [(left, top), (right, top), (right, bottom)]
    for i in range(teeth):
        x = right - i * width
        paper += [(x - width / 2, bottom - 42), (x - width, bottom)]
    draw.rounded_rectangle([left, top, right, top + 80], radius=36, fill='white')
    draw.polygon(paper[:1] + [(left, top + 40), (right, top + 40)] + paper[2:] + [(left, bottom)], fill='white')

    # Two short lines of "text" on the receipt
    line = (190, 235, 225)
    draw.rounded_rectangle([395, 330, 630, 362], radius=16, fill=line)
    draw.rounded_rectangle([395, 400, 560, 432], radius=16, fill=line)

    # Green checkmark: the charge matched a receipt
    check = [(420, 560), (488, 628), (612, 490)]
    draw.line(check, fill=TOP_LEFT, width=58, joint='curve')
    for x, y in (check[0], check[-1]):
        draw.ellipse([x - 29, y - 29, x + 29, y + 29], fill=TOP_LEFT)
    return icon


def save_icns(icon):
    # macOS builds .icns files from a folder of PNGs at set sizes
    iconset = os.path.join(APP_DIR, 'Kept.iconset')
    os.makedirs(iconset, exist_ok=True)
    for size in (16, 32, 128, 256, 512):
        icon.resize((size, size), Image.LANCZOS).save(os.path.join(iconset, f'icon_{size}x{size}.png'))
        icon.resize((size * 2, size * 2), Image.LANCZOS).save(os.path.join(iconset, f'icon_{size}x{size}@2x.png'))
    subprocess.run(['iconutil', '-c', 'icns', iconset, '-o', os.path.join(APP_DIR, 'Kept.icns')], check=True)
    shutil.rmtree(iconset)


icon = draw_icon()
icon.resize((256, 256), Image.LANCZOS).save(os.path.join(APP_DIR, 'web', 'icon.png'))
save_icns(icon)
print('Made web/icon.png and Kept.icns')
