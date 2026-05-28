# -*- coding: utf-8 -*-
import os

html_files = [
    r"d:\a1\antiGravity\antenna\Antenna_Study_L2_Sec1.html",
    r"d:\a1\antiGravity\antenna\Antenna_Study_L2_Sec2.html",
    r"d:\a1\antiGravity\antenna\Antenna_Study_L2_Sec3.html",
    r"d:\a1\antiGravity\antenna\Antenna_Study_L2_Sec4.html",
    r"d:\a1\antiGravity\antenna\Antenna_Study_L2_Sec5.html"
]

exercise_btn_html = """
            <!-- 練習題入口 -->
            <a href="Antenna_Study_L2_Questions.html" class="exercise-btn" style="
                display: flex;
                align-items: center;
                gap: 8px;
                background: linear-gradient(135deg, rgba(0, 242, 254, 0.15), rgba(177, 99, 255, 0.15));
                border: 1px solid rgba(0, 242, 254, 0.3);
                border-radius: 10px;
                padding: 10px 14px;
                margin: 15px 0 5px;
                color: #00f2fe;
                text-decoration: none;
                font-weight: 600;
                font-size: 0.88rem;
                transition: all 0.3s ease;
                box-shadow: 0 4px 15px rgba(0, 242, 254, 0.1);
            " onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 6px 20px rgba(0, 242, 254, 0.25)';" onmouseout="this.style.transform='none'; this.style.boxShadow='0 4px 15px rgba(0, 242, 254, 0.1)';">
                <i class="fa-solid fa-graduation-cap"></i>
                <span>100題精選解題手冊</span>
                <span style="margin-left: auto; font-size: 0.75rem; background: rgba(0, 242, 254, 0.2); padding: 2px 6px; border-radius: 12px; color: white;">HOT</span>
            </a>
"""

for filepath in html_files:
    if not os.path.exists(filepath):
        print(f"Warning: File {filepath} not found.")
        continue
        
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
        
    # Check if already injected to prevent multiple injections
    if "Antenna_Study_L2_Questions.html" in content:
        print(f"File {os.path.basename(filepath)} already has exercise button.")
        continue
        
    target_pos = content.find('<ul class="page-list" id="pageListContainer">')
    if target_pos == -1:
        # Fallback
        target_pos = content.find('</ul>\n    </nav>')
        
    if target_pos == -1:
        print(f"Error: Could not locate list in {os.path.basename(filepath)}")
        continue
        
    new_content = content[:target_pos] + exercise_btn_html + "\n        " + content[target_pos:]
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_content)
        
    print(f"Successfully injected button into {os.path.basename(filepath)}")
