# -*- coding: utf-8 -*-
import os

filepath = r"d:\a1\antiGravity\antenna\Maxwell_Equations_Visualizer.html"

if not os.path.exists(filepath):
    print(f"Error: File {filepath} not found.")
    exit(1)

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Inject CSS Styles for Math base section
css_to_inject = """
        /* Div & Curl Section Styling */
        .math-base-section {
            background: var(--panel-bg);
            border: 1px solid var(--border-glow);
            border-radius: var(--card-radius);
            padding: 2.5rem;
            margin-bottom: 3.5rem;
            backdrop-filter: blur(20px);
            box-shadow: 0 10px 40px 0 rgba(0, 0, 0, 0.4);
        }

        .math-base-title {
            font-size: 1.5rem;
            font-weight: 700;
            color: var(--neon-blue);
            margin-bottom: 1.5rem;
            display: flex;
            align-items: center;
            gap: 12px;
            letter-spacing: -0.5px;
        }

        .math-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2.5rem;
        }

        @media (max-width: 768px) {
            .math-grid {
                grid-template-columns: 1fr;
            }
        }

        .math-card {
            background: rgba(0, 0, 0, 0.3);
            border: 1px solid rgba(255, 255, 255, 0.04);
            border-radius: 14px;
            padding: 1.8rem;
            transition: all 0.3s ease;
        }

        .math-card:hover {
            border-color: rgba(0, 242, 254, 0.25);
            background: rgba(0, 0, 0, 0.45);
        }

        .math-card-title {
            font-size: 1.25rem;
            font-weight: 700;
            margin-bottom: 1.2rem;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .math-card-title-div { color: var(--neon-cyan); }
        .math-card-title-curl { color: var(--neon-purple); }

        .math-formula-panel {
            background: rgba(0, 0, 0, 0.4);
            border-radius: 10px;
            padding: 1rem;
            margin: 1rem 0;
            border: 1px solid rgba(255, 255, 255, 0.03);
            font-family: var(--font-mono);
        }
        
        .highlight-cyan { color: var(--neon-cyan); font-weight: 600; }
"""

style_tag_pos = content.find('</style>')
if style_tag_pos == -1:
    print("Error: Could not find </style> tag.")
    exit(1)

content = content[:style_tag_pos] + css_to_inject + content[style_tag_pos:]

# 2. Inject HTML Section for Math base
html_to_inject = """
        <!-- 電磁向量微積分：散度與旋度的數學奧秘 -->
        <section class="math-base-section">
            <h3 class="math-base-title">
                <i class="fa-solid fa-calculator"></i> 電磁向量微積分：散度與旋度的數學奧秘
            </h3>
            <div class="math-grid">
                
                <!-- 散度 Div Card -->
                <div class="math-card">
                    <h4 class="math-card-title math-card-title-div">
                        <i class="fa-solid fa-expand"></i> 散度 (Divergence, $\\nabla \\cdot$)
                    </h4>
                    <p class="explanation-text" style="font-size:0.92rem; margin-bottom:1rem;">
                        描述向量場在某個微小點處向外發散（或向內匯聚）的<strong>淨源頭強度</strong>。物理上代表單位體積向外噴湧場線的電通量面密度。
                    </p>
                    
                    <div class="math-formula-panel">
                        <div style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase; margin-bottom:5px;">幾何極限定義 (座標無關)</div>
                        <div style="font-size:1rem; text-align:center;">
                            $$\\nabla \\cdot \\mathbf{E} \\equiv \\lim_{\\Delta V \\to 0} \\frac{1}{\\Delta V} \\oint_{S} \\mathbf{E} \\cdot d\\mathbf{S}$$
                        </div>
                    </div>

                    <div class="math-formula-panel">
                        <div style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase; margin-bottom:5px;">直角座標展開式</div>
                        <div style="font-size:1.05rem; text-align:center;">
                            $$\\nabla \\cdot \\mathbf{E} = \\frac{\\partial E_x}{\\partial x} + \\frac{\\partial E_y}{\\partial y} + \\frac{\\partial E_z}{\\partial z}$$
                        </div>
                    </div>

                    <ul style="padding-left:1.2rem; font-size:0.85rem; color:var(--text-secondary); margin-top:1rem;">
                        <li style="margin-bottom:5px;"><span class="highlight-cyan">$\\nabla \\cdot \\mathbf{E} > 0$</span>：空間源點，存在正電荷，發射電場線。</li>
                        <li style="margin-bottom:5px;"><span class="highlight-purple">$\\nabla \\cdot \\mathbf{E} < 0$</span>：空間匯點，存在負電荷，吸收電場線。</li>
                        <li><span class="highlight-green">$\\nabla \\cdot \\mathbf{E} = 0$</span>：無源場，場線流入量等於流出量（如純磁場）。</li>
                    </ul>
                </div>

                <!-- 旋度 Curl Card -->
                <div class="math-card">
                    <h4 class="math-card-title math-card-title-curl">
                        <i class="fa-solid fa-arrows-spin"></i> 旋度 (Curl, $\\nabla \\times$)
                    </h4>
                    <p class="explanation-text" style="font-size:0.92rem; margin-bottom:1rem;">
                        描述向量場在某個微小點處呈現<strong>旋渦狀旋轉流動的強度與旋轉軸方向</strong>。物理上代表單位面積內的最大環量面密度。
                    </p>
                    
                    <div class="math-formula-panel">
                        <div style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase; margin-bottom:5px;">幾何極限定義 (座標無關)</div>
                        <div style="font-size:1rem; text-align:center;">
                            $$(\\nabla \\times \\mathbf{E}) \\cdot \\hat{\\mathbf{n}} \\equiv \\lim_{\\Delta S \\to 0} \\frac{1}{\\Delta S} \\oint_{C} \\mathbf{E} \\cdot d\\mathbf{l}$$
                        </div>
                    </div>

                    <div class="math-formula-panel">
                        <div style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase; margin-bottom:5px;">直角座標展開式</div>
                        <div style="font-size:0.88rem; text-align:center;">
                            $$\\nabla \\times \\mathbf{E} = \\begin{vmatrix}
                            \\hat{\\mathbf{a}}_x & \\hat{\\mathbf{a}}_y & \\hat{\\mathbf{a}}_z \\\\
                            \\frac{\\partial}{\\partial x} & \\frac{\\partial}{\\partial y} & \\frac{\\partial}{\\partial z} \\\\
                            E_x & E_y & E_z
                            \\end{vmatrix}$$
                        </div>
                    </div>

                    <ul style="padding-left:1.2rem; font-size:0.85rem; color:var(--text-secondary); margin-top:1rem;">
                        <li style="margin-bottom:5px;"><span class="highlight-orange">靜電無旋保守場</span>：靜電場旋度處處為零（$\\nabla \\times \\mathbf{E} = 0$），電場線絕不閉合。</li>
                        <li><span class="highlight-pink">時變旋渦非保守場</span>：隨時間變化的磁場會產生旋渦電場（$\\nabla \\times \\mathbf{E} = -\\frac{\\partial \\mathbf{B}}{\\partial t}$），電場線呈閉合環。</li>
                    </ul>
                </div>

            </div>
        </section>
"""

# Find the end of the symbol table section to insert the math base section below it
table_section_end = content.find('<!-- 物理量與符號定義對照表 -->')
if table_section_end == -1:
    # Fallback to header
    print("Could not find table section. Inserting after header.")
    header_tag_pos = content.find('</header>')
    insert_pos = header_tag_pos + 9
else:
    # Find the closing </section> tag after '<!-- 物理量與符號定義對照表 -->'
    section_end_pos = content.find('</section>', table_section_end)
    if section_end_pos == -1:
        print("Error: Could not find closing section tag of table.")
        exit(1)
    insert_pos = section_end_pos + 10

content = content[:insert_pos] + html_to_inject + content[insert_pos:]

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Successfully injected Divergence and Curl Definitions into Maxwell HTML!")
