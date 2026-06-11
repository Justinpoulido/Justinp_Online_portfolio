from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parents[1]
SIZE = 128
image = Image.new("RGB", (SIZE, SIZE), "#07101D")
draw = ImageDraw.Draw(image)

for inset, color in [(3, "#D18A26"), (5, "#15233A")]:
    draw.rounded_rectangle(
        (inset, inset, SIZE - inset - 1, SIZE - inset - 1),
        radius=28,
        outline=color,
        width=3 if inset == 3 else 1,
    )

font_path = Path("C:/Windows/Fonts/arialbd.ttf")
font = ImageFont.truetype(str(font_path), 49) if font_path.exists() else ImageFont.load_default()
text = "JP"
box = draw.textbbox((0, 0), text, font=font)
text_width = box[2] - box[0]
text_height = box[3] - box[1]
draw.text(
    ((SIZE - text_width) / 2, (SIZE - text_height) / 2 - box[1] - 2),
    text,
    font=font,
    fill="#F3B354",
)

image.save(ROOT / "app" / "icon.png", format="PNG")
image.resize((64, 64), Image.Resampling.LANCZOS).save(
    ROOT / "public" / "favicon.ico",
    format="ICO",
    sizes=[(16, 16), (32, 32), (48, 48), (64, 64)],
)
