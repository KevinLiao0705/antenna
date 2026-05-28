import fitz # PyMuPDF
import json
import os
import sys

# Ensure stdout uses UTF-8 to prevent cp950 encoding errors on Windows
if sys.platform.startswith('win'):
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

pdf_path = r"d:\a1\antiGravity\antenna\resource\Antennas_110_L3.pdf"

if not os.path.exists(pdf_path):
    print(f"Error: {pdf_path} does not exist.")
    exit(1)

doc = fitz.open(pdf_path)
print(f"PDF Opened Successfully!")
print(f"Total Pages: {len(doc)}")

# Get table of contents (TOC)
toc = doc.get_toc()
print("\n--- Table of Contents (TOC) ---")
toc_list = []
if toc:
    for item in toc:
        # replace non-breaking spaces
        title = item[1].replace('\xa0', ' ').replace('\u200b', '').strip()
        print(f"Level {item[0]}: {title} (Page {item[2]})")
        toc_list.append({
            "level": item[0],
            "title": title,
            "page": item[2]
        })
else:
    print("No TOC found in PDF.")

# Save TOC to JSON for further programmatic analysis
with open("scratch/l3_toc.json", "w", encoding="utf-8") as f:
    json.dump(toc_list, f, ensure_ascii=False, indent=4)

# Print first few lines of the text on pages that have "Level 1" to understand sections
print("\n--- Sections Overview ---")
sections = []
for item in toc_list:
    if item["level"] == 1:
        sections.append(item)

# Let's inspect pages
for i, sec in enumerate(sections[:30]): # show up to 30 sections
    p_num = sec["page"] - 1 # 0-indexed page number
    if 0 <= p_num < len(doc):
        page = doc.load_page(p_num)
        text = page.get_text()
        lines = [l.strip() for l in text.split("\n") if l.strip()]
        snippet = " | ".join(lines[:4])
        print(f"Page {sec['page']} ({sec['title']}): {snippet[:120]}...")
