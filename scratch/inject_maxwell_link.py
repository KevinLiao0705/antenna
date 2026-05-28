# -*- coding: utf-8 -*-
import os

html_files = [
    r"d:\a1\antiGravity\antenna\Antenna_Study_L2_Sec1.html",
    r"d:\a1\antiGravity\antenna\Antenna_Study_L2_Sec2.html",
    r"d:\a1\antiGravity\antenna\Antenna_Study_L2_Sec3.html",
    r"d:\a1\antiGravity\antenna\Antenna_Study_L2_Sec4.html",
    r"d:\a1\antiGravity\antenna\Antenna_Study_L2_Sec5.html"
]

maxwell_btn_html = """
            <!-- 麥克斯韋方程入口 -->
            <a href="Maxwell_Equations_Visualizer.html" class="maxwell-btn" style="
                display: flex;
                align-items: center;
                gap: 8px;
                background: linear-gradient(135deg, rgba(56, 189, 248, 0.15), rgba(52, 211, 153, 0.15));
                border: 1px solid rgba(52, 211, 153, 0.3);
                border-radius: 10px;
                padding: 10px 14px;
                margin: 5px 0 15px;
                color: #34d399;
                text-decoration: none;
                font-weight: 600;
                font-size: 0.88rem;
                transition: all 0.3s ease;
                box-shadow: 0 4px 15px rgba(52, 211, 153, 0.1);
            " onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 6px 20px rgba(52, 211, 153, 0.25)';" onmouseout="this.style.transform='none'; this.style.boxShadow='0 4px 15px rgba(52, 211, 153, 0.1)';">
                <i class="fa-solid fa-compass-drafting"></i>
                <span>麥克斯韋方程可視化</span>
                <span style="margin-left: auto; font-size: 0.75rem; background: rgba(52, 211, 153, 0.2); padding: 2px 6px; border-radius: 12px; color: white;">LIVE</span>
            </a>
"""

for filepath in html_files:
    if not os.path.exists(filepath):
        print(f"Warning: File {filepath} not found.")
        continue
        
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
        
    # Check if already injected to prevent multiple injections
    if "Maxwell_Equations_Visualizer.html" in content:
        print(f"File {os.path.basename(filepath)} already has maxwell button.")
        continue
        
    # Find the newly added exercise button's closing tag </a> to place this underneath
    target_pos = content.find('Antenna_Study_L2_Questions.html')
    if target_pos == -1:
        print(f"Error: Could not locate exercise button in {os.path.basename(filepath)}")
        continue
        
    # Find the next </a> tag after the target pos
    closing_pos = content.find('</a>', target_pos)
    if closing_pos == -1:
        print(f"Error: Could not find closing a tag in {os.path.basename(filepath)}")
        continue
        
    insert_idx = closing_pos + 4
    
    new_content = content[:insert_idx] + maxwell_btn_html + content[insert_idx:]
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_content)
        
    print(f"Successfully injected Maxwell button into {os.path.basename(filepath)}")
