# -*- coding: utf-8 -*-
import os

filepath = r"d:\a1\antiGravity\antenna\Maxwell_Equations_Visualizer.html"

if not os.path.exists(filepath):
    print(f"Error: File {filepath} not found.")
    exit(1)

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Inject CSS Styles
css_to_inject = """
        /* Symbol Table Styling */
        .symbol-table-section {
            background: var(--panel-bg);
            border: 1px solid var(--border-glow);
            border-radius: var(--card-radius);
            padding: 2rem;
            margin-bottom: 3.5rem;
            backdrop-filter: blur(20px);
            box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
        }

        .symbol-table-title {
            font-size: 1.3rem;
            font-weight: 700;
            color: var(--neon-blue);
            margin-bottom: 1.2rem;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .table-responsive {
            width: 100%;
            overflow-x: auto;
        }

        .symbol-table {
            width: 100%;
            border-collapse: collapse;
            text-align: left;
            font-size: 0.92rem;
        }

        .symbol-table th {
            border-bottom: 2px solid rgba(255, 255, 255, 0.1);
            color: var(--neon-cyan);
            padding: 0.8rem 1rem;
            font-weight: 700;
        }

        .symbol-table td {
            border-bottom: 1px solid rgba(255, 255, 255, 0.05);
            padding: 0.8rem 1rem;
            color: #cbd5e1;
        }

        .symbol-table tr:hover td {
            background: rgba(255, 255, 255, 0.02);
            color: var(--text-primary);
        }
"""

style_tag_pos = content.find('</style>')
if style_tag_pos == -1:
    print("Error: Could not find </style> tag.")
    exit(1)

content = content[:style_tag_pos] + css_to_inject + content[style_tag_pos:]

# 2. Inject HTML Table
html_to_inject = """
        <!-- 物理量與符號定義對照表 -->
        <section class="symbol-table-section">
            <h3 class="symbol-table-title">
                <i class="fa-solid fa-list-check"></i> 核心電磁物理量與符號定義對照表
            </h3>
            <div class="table-responsive">
                <table class="symbol-table">
                    <thead>
                        <tr>
                            <th>符號</th>
                            <th>物理量名稱</th>
                            <th>物理學定義與描述</th>
                            <th>國際標準單位 (SI)</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style="font-weight: 700; color: var(--neon-cyan);">$\\mathbf{E}$</td>
                            <td><strong>電場強度</strong><br><span style="font-size: 0.75rem; color: var(--text-muted);">Electric Field</span></td>
                            <td>描述單位電荷在電場中所受到的靜電力作用。</td>
                            <td>伏特/米 ($\\text{V/m}$)</td>
                        </tr>
                        <tr>
                            <td style="font-weight: 700; color: var(--neon-cyan);">$\\mathbf{D}$</td>
                            <td><strong>電位移向量</strong><br><span style="font-size: 0.75rem; color: var(--text-muted);">Electric Flux Density</span></td>
                            <td>描述電介質在電場中的極化與感應電位移響應，物理關係為 $\\mathbf{D} = \\epsilon \\mathbf{E}$。</td>
                            <td>庫侖/平方米 ($\\text{C/m}^2$)</td>
                        </tr>
                        <tr>
                            <td style="font-weight: 700; color: var(--neon-green);">$\\mathbf{H}$</td>
                            <td><strong>磁場強度</strong><br><span style="font-size: 0.75rem; color: var(--text-muted);">Magnetic Field</span></td>
                            <td>描述磁介質中的高頻磁場激發狀態與流動強度。</td>
                            <td>安培/米 ($\\text{A/m}$)</td>
                        </tr>
                        <tr>
                            <td style="font-weight: 700; color: var(--neon-green);">$\\mathbf{B}$</td>
                            <td><strong>磁感應強度</strong><br><span style="font-size: 0.75rem; color: var(--text-muted);">Magnetic Flux Density</span></td>
                            <td>描述運動電荷在磁場中所受到的洛倫茲力作用，物理關係為 $\\mathbf{B} = \\mu \\mathbf{H}$。</td>
                            <td>特斯拉 ($\\text{T}$) 或 韋伯/平方米 ($\\text{Wb/m}^2$)</td>
                        </tr>
                        <tr>
                            <td style="font-weight: 700; color: var(--neon-pink);">$\\mathbf{J}$</td>
                            <td><strong>自由電流密度</strong><br><span style="font-size: 0.75rem; color: var(--text-muted);">Current Density</span></td>
                            <td>描述單位截面積在單位時間內通過的自由導體電荷流量。</td>
                            <td>安培/平方米 ($\\text{A/m}^2$)</td>
                        </tr>
                        <tr>
                            <td style="font-weight: 700; color: var(--neon-pink);">$\\rho$</td>
                            <td><strong>自由電荷密度</strong><br><span style="font-size: 0.75rem; color: var(--text-muted);">Charge Density</span></td>
                            <td>描述單位體積空間或金屬表面分布的有源電荷總量。</td>
                            <td>庫侖/立方米 ($\\text{C/m}^3$)</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
"""

header_tag_pos = content.find('</header>')
if header_tag_pos == -1:
    print("Error: Could not find </header> tag.")
    exit(1)

insert_pos = header_tag_pos + 9
content = content[:insert_pos] + html_to_inject + content[insert_pos:]

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Successfully injected Symbol Table and CSS Styles into Maxwell HTML!")
