from pathlib import Path
from shutil import copyfile

import fitz
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import letter
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.pdfgen import canvas


ROOT = Path(__file__).resolve().parents[1]
OUTPUT_DIR = ROOT / "output" / "pdf"
PUBLIC_DIR = ROOT / "public"
OUTPUT_FILE = OUTPUT_DIR / "Justin-Poulido-Resume.pdf"
PUBLIC_FILE = PUBLIC_DIR / "Justin-Poulido-Resume.pdf"
PREVIEW_DIR = ROOT / "tmp" / "pdfs"
PREVIEW_FILE = PREVIEW_DIR / "justin-poulido-resume-preview.png"

PAGE_WIDTH, PAGE_HEIGHT = letter
MARGIN = 46
INK = HexColor("#172033")
MUTED = HexColor("#5E6878")
BLUE = HexColor("#315FE8")
GOLD = HexColor("#D88718")
LINE = HexColor("#DCE1E9")
PALE = HexColor("#F5F7FA")


def wrapped_lines(text: str, font: str, size: float, max_width: float) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        candidate = f"{current} {word}".strip()
        if stringWidth(candidate, font, size) <= max_width:
            current = candidate
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def draw_wrapped(
    pdf: canvas.Canvas,
    text: str,
    x: float,
    y: float,
    max_width: float,
    font: str = "Helvetica",
    size: float = 8.5,
    leading: float = 12,
    color=MUTED,
) -> float:
    pdf.setFont(font, size)
    pdf.setFillColor(color)
    for line in wrapped_lines(text, font, size, max_width):
        pdf.drawString(x, y, line)
        y -= leading
    return y


def section_title(pdf: canvas.Canvas, title: str, x: float, y: float, width: float) -> float:
    pdf.setFillColor(BLUE)
    pdf.setFont("Helvetica-Bold", 8)
    pdf.drawString(x, y, title.upper())
    pdf.setStrokeColor(LINE)
    pdf.setLineWidth(0.7)
    pdf.line(x, y - 6, x + width, y - 6)
    return y - 21


def draw_resume() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    PUBLIC_DIR.mkdir(parents=True, exist_ok=True)

    pdf = canvas.Canvas(str(OUTPUT_FILE), pagesize=letter)
    pdf.setTitle("Justin Poulido - Resume")
    pdf.setAuthor("Justin Poulido")

    pdf.setFillColor(INK)
    pdf.setFont("Helvetica-Bold", 25)
    pdf.drawString(MARGIN, PAGE_HEIGHT - 57, "Justin Poulido")
    pdf.setFillColor(BLUE)
    pdf.setFont("Helvetica-Bold", 10)
    pdf.drawString(MARGIN, PAGE_HEIGHT - 76, "DEVELOPER  |  SYSTEMS BUILDER  |  AUTOMATION SPECIALIST")

    pdf.setFillColor(MUTED)
    pdf.setFont("Helvetica", 8.5)
    pdf.drawRightString(PAGE_WIDTH - MARGIN, PAGE_HEIGHT - 55, "jpoulido@gmail.com")
    pdf.drawRightString(PAGE_WIDTH - MARGIN, PAGE_HEIGHT - 70, "Computer Science Student")
    pdf.drawRightString(PAGE_WIDTH - MARGIN, PAGE_HEIGHT - 85, "Web, AI, Cloud, Automation")

    pdf.setFillColor(PALE)
    pdf.roundRect(MARGIN, PAGE_HEIGHT - 139, PAGE_WIDTH - (MARGIN * 2), 34, 6, fill=1, stroke=0)
    draw_wrapped(
        pdf,
        "I build web applications, automate business workflows, and solve real-world operational challenges through software, AI, and intelligent automation.",
        MARGIN + 13,
        PAGE_HEIGHT - 120,
        PAGE_WIDTH - (MARGIN * 2) - 26,
        size=9,
        leading=12,
        color=INK,
    )

    left_x = MARGIN
    left_width = 194
    right_x = 270
    right_width = PAGE_WIDTH - MARGIN - right_x
    y_left = PAGE_HEIGHT - 171
    y_right = y_left

    y_left = section_title(pdf, "Core Skills", left_x, y_left, left_width)
    skills = [
        ("Programming", "JavaScript, TypeScript, Python, C++, SQL"),
        ("Web", "React, Next.js, Tailwind CSS, Vercel"),
        ("Data", "Supabase, PostgreSQL, SQLite"),
        ("Automation", "Airtable, Zapier, Zoho, Microsoft Access"),
        ("AI", "OpenAI, Codex, prompt engineering"),
    ]
    for label, values in skills:
        pdf.setFillColor(INK)
        pdf.setFont("Helvetica-Bold", 8.5)
        pdf.drawString(left_x, y_left, label)
        y_left -= 12
        y_left = draw_wrapped(pdf, values, left_x, y_left, left_width, size=8, leading=11)
        y_left -= 7

    y_left = section_title(pdf, "Selected Strengths", left_x, y_left - 1, left_width)
    strengths = [
        "Business systems automation",
        "AI-assisted software development",
        "Cloud application delivery",
        "Production troubleshooting",
        "Technical workflow documentation",
    ]
    for item in strengths:
        pdf.setFillColor(GOLD)
        pdf.circle(left_x + 2.5, y_left + 2.5, 1.5, fill=1, stroke=0)
        y_left = draw_wrapped(pdf, item, left_x + 11, y_left, left_width - 11, size=8.2, leading=11)
        y_left -= 5

    y_left = section_title(pdf, "Education", left_x, y_left - 2, left_width)
    pdf.setFillColor(INK)
    pdf.setFont("Helvetica-Bold", 9)
    pdf.drawString(left_x, y_left, "Computer Science")
    pdf.setFillColor(MUTED)
    pdf.setFont("Helvetica", 8.2)
    pdf.drawString(left_x, y_left - 13, "Current student")
    pdf.drawString(left_x, y_left - 25, "Software, databases, systems design")

    y_right = section_title(pdf, "Experience Focus", right_x, y_right, right_width)
    roles = [
        (
            "Junior IT / Developer Support",
            "2023 - Present",
            "Supports web applications and business-critical systems while turning recurring issues into durable technical fixes.",
        ),
        (
            "Business Systems Automation",
            "2022 - Present",
            "Designs connected quotation, reporting, document, and communication workflows that reduce repetitive work.",
        ),
        (
            "POS & Zoho Integration Support",
            "2022 - 2023",
            "Diagnosed document, validation, and workflow failures across retail point-of-sale and Zoho environments.",
        ),
        (
            "Web Deployment & Cloud Infrastructure",
            "2021 - Present",
            "Deploys responsive applications with modern hosting, databases, authentication, and source control.",
        ),
    ]
    for role, period, description in roles:
        pdf.setFillColor(INK)
        pdf.setFont("Helvetica-Bold", 9)
        pdf.drawString(right_x, y_right, role)
        pdf.setFillColor(GOLD)
        pdf.setFont("Helvetica", 7.5)
        pdf.drawRightString(right_x + right_width, y_right, period)
        y_right -= 13
        y_right = draw_wrapped(pdf, description, right_x, y_right, right_width, size=8, leading=11)
        y_right -= 12

    y_right = section_title(pdf, "Selected Projects", right_x, y_right - 2, right_width)
    projects = [
        (
            "AI Stock Signal Monitoring Platform",
            "Real-time signal monitoring, AI summaries, alerts, and performance analysis using Next.js, TypeScript, Supabase, and OpenAI.",
        ),
        (
            "Airtable Quotation Automation",
            "Connected records, approvals, PDF generation, and email delivery into one controlled business workflow.",
        ),
        (
            "SurveyGenius AI Survey Tool",
            "AI-assisted survey creation and response analysis designed to move quickly from a research goal to usable findings.",
        ),
        (
            "Vercel + Supabase Applications",
            "Reusable full-stack patterns for authentication, real-time data, secure database access, and cloud deployment.",
        ),
    ]
    for title, description in projects:
        pdf.setFillColor(INK)
        pdf.setFont("Helvetica-Bold", 8.7)
        pdf.drawString(right_x, y_right, title)
        y_right -= 12
        y_right = draw_wrapped(pdf, description, right_x, y_right, right_width, size=7.8, leading=10.5)
        y_right -= 9

    pdf.setStrokeColor(LINE)
    pdf.line(MARGIN, 35, PAGE_WIDTH - MARGIN, 35)
    pdf.setFillColor(MUTED)
    pdf.setFont("Helvetica", 7.5)
    pdf.drawString(MARGIN, 23, "Portfolio resume generated from Justin Poulido's project profile.")
    pdf.drawRightString(PAGE_WIDTH - MARGIN, 23, "jpoulido@gmail.com")

    pdf.save()
    copyfile(OUTPUT_FILE, PUBLIC_FILE)
    PREVIEW_DIR.mkdir(parents=True, exist_ok=True)
    document = fitz.open(OUTPUT_FILE)
    page = document.load_page(0)
    pixmap = page.get_pixmap(matrix=fitz.Matrix(1.6, 1.6), alpha=False)
    pixmap.save(PREVIEW_FILE)
    document.close()


if __name__ == "__main__":
    draw_resume()
