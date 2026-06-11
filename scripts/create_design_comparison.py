from pathlib import Path
from shutil import copyfile

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "design-reference.png"
CAPTURE = (
    ROOT
    / "output"
    / "playwright"
    / "portfolio-qa"
    / ".playwright-cli"
    / "page-2026-06-11T18-25-49-609Z.png"
)
FINAL_CAPTURE = ROOT / "output" / "playwright" / "portfolio-qa" / "final-desktop.png"
COMPARISON = ROOT / "output" / "playwright" / "portfolio-qa" / "design-comparison.png"

PANEL_WIDTH = 1400
PANEL_HEIGHT = 972
HEADER_HEIGHT = 50
GAP = 18
BG = "#03060B"


def fit(image: Image.Image) -> Image.Image:
    return image.resize((PANEL_WIDTH, PANEL_HEIGHT), Image.Resampling.LANCZOS)


reference = Image.open(SOURCE).convert("RGB")
reference_crop_height = int(reference.width / (PANEL_WIDTH / PANEL_HEIGHT))
reference = reference.crop((0, 0, reference.width, reference_crop_height))
reference = fit(reference)

capture = Image.open(CAPTURE).convert("RGB")
capture = fit(capture)
copyfile(CAPTURE, FINAL_CAPTURE)

canvas = Image.new(
    "RGB",
    (PANEL_WIDTH * 2 + GAP, PANEL_HEIGHT + HEADER_HEIGHT),
    BG,
)
draw = ImageDraw.Draw(canvas)
font_path = Path("C:/Windows/Fonts/arialbd.ttf")
font = ImageFont.truetype(str(font_path), 17) if font_path.exists() else ImageFont.load_default()
draw.text((18, 16), "SOURCE REFERENCE", fill="#D8DEE9", font=font)
draw.text((PANEL_WIDTH + GAP + 18, 16), "IMPLEMENTATION", fill="#D8DEE9", font=font)
canvas.paste(reference, (0, HEADER_HEIGHT))
canvas.paste(capture, (PANEL_WIDTH + GAP, HEADER_HEIGHT))
canvas.save(COMPARISON, "PNG", optimize=True)
