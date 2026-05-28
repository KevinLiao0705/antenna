import fitz # PyMuPDF
import sys
import os

pdf_path = r"d:\a1\antiGravity\antenna\resource\Antennas_110_L4.pdf"

if not os.path.exists(pdf_path):
    print(f"Error: PDF not found at {pdf_path}")
    sys.exit(1)

doc = fitz.open(pdf_path)
total_pages = len(doc)
print(f"Total Pages in L4: {total_pages}\n")

print("--- EXTRAS ---")
for page_num in range(total_pages):
    page = doc[page_num]
    text = page.get_text()
    lines = [line.strip() for line in text.split("\n") if line.strip()]
    
    # Usually the first 1-3 lines contain slide titles in lecture PDFs
    title = "UNAVAILABLE"
    if lines:
        # Filter out common header stuff like date or page numbers
        candidate_titles = []
        for l in lines[:4]:
            if len(l) > 3 and not l.isdigit() and not "lecture" in l.lower() and not "page" in l.lower():
                candidate_titles.append(l)
        if candidate_titles:
            title = " | ".join(candidate_titles[:2])
            
    print(f"Page {page_num + 1:03d}: {title}")
