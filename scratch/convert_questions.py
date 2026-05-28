# -*- coding: utf-8 -*-
import re
import os

md_path = r"C:\Users\User\.gemini\antigravity\brain\97427a66-8c76-4afa-ab17-37c39d381c87\antenna_l2_100_questions.md"
html_path = r"d:\a1\antiGravity\antenna\Antenna_Study_L2_Questions.html"

if not os.path.exists(md_path):
    print(f"Error: Markdown file not found at {md_path}")
    exit(1)

with open(md_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Splitting sections
question_blocks = re.findall(r"### (\d+)\. ([^\n]+)\n(.*?)(?=\n### \d+\.|\n## |\Z)", content, re.DOTALL)

print(f"Parsed {len(question_blocks)} questions.")

def get_section_id(q_num):
    if 1 <= q_num <= 20: return "sec1"
    elif 21 <= q_num <= 40: return "sec2"
    elif 41 <= q_num <= 70: return "sec3"
    elif 71 <= q_num <= 90: return "sec4"
    elif 91 <= q_num <= 100: return "sec5"
    return "sec1"

def md_to_html_formatting(text):
    # Convert bold markers
    text = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", text)
    # Convert lists starting with - or * (except the custom **題目** and **解法**)
    text = re.sub(r"\n\s*[-*]\s+([^\n]+)", r"\n<li>\1</li>", text)
    
    lines = text.split("\n")
    processed_lines = []
    in_list = False
    for line in lines:
        line_strip = line.strip()
        if line_strip.startswith("<li>") and line_strip.endswith("</li>"):
            if not in_list:
                processed_lines.append("<ul class='list-disc pl-6 my-2'>")
                in_list = True
            processed_lines.append(line_strip)
        else:
            if in_list:
                processed_lines.append("</ul>")
                in_list = False
            if line_strip:
                if not line_strip.startswith("<ul") and not line_strip.endswith("</ul>"):
                    processed_lines.append(f"<p class='my-2 leading-relaxed'>{line_strip}</p>")
            else:
                processed_lines.append("")
    if in_list:
        processed_lines.append("</ul>")
    return "\n".join(processed_lines)

questions_html = []

for q_num_str, q_title, q_body in question_blocks:
    q_num = int(q_num_str)
    sec_id = get_section_id(q_num)
    
    q_text = ""
    sol_text = ""
    
    q_match = re.search(r"\*\s*\*\*題目\*\*：(.*?)(?=\*\s*\*\*解法\*\*：|\Z)", q_body, re.DOTALL)
    sol_match = re.search(r"\*\s*\*\*解法\*\*：(.*)", q_body, re.DOTALL)
    
    if q_match:
        q_text = q_match.group(1).strip()
    if sol_match:
        sol_text = sol_match.group(1).strip()
    
    q_text_html = md_to_html_formatting(q_text)
    sol_text_html = md_to_html_formatting(sol_text)
    
    q_html = f"""
    <div class="question-card" data-num="{q_num}" data-section="{sec_id}">
        <div class="card-header">
            <span class="badge badge-{sec_id}">題號 {q_num_str}</span>
            <h3 class="question-title">{q_title}</h3>
        </div>
        <div class="card-body">
            <div class="question-desc">
                {q_text_html}
            </div>
            <button class="toggle-btn" onclick="toggleSolution({q_num})">
                <span class="btn-icon">👁️</span> <span class="btn-text">顯示解題方法</span>
            </button>
            <div class="solution-container" id="sol-{q_num}" style="max-height: 0px;">
                <div class="solution-inner">
                    <h4 class="sol-header">💡 精密解題步驟：</h4>
                    <div class="sol-body">
                        {sol_text_html}
                    </div>
                </div>
            </div>
        </div>
    </div>
    """
    questions_html.append(q_html)

questions_joined = "\n".join(questions_html)

html_template = """<!DOCTYPE html>
<html lang="zh-TW">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>《天線 Lecture 2: Circuit Parameters》100道精選練習題解題手冊</title>
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700&family=Noto+Sans+TC:wght@300;400;500;700&display=swap" rel="stylesheet">
    
    <!-- MathJax for rendering equations -->
    <script>
        window.MathJax = {
            tex: {
                inlineMath: [['$', '$'], ['\\\\(', '\\\\)']],
                displayMath: [['$$', '$$'], ['\\\\[', '\\\\]']],
                processEscapes: true
            },
            options: {
                skipHtmlTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code']
            }
        };
    </script>
    <script id="MathJax-script" async src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js"></script>

    <style>
        :root {
            --bg-dark: #0a0e17;
            --panel-bg: rgba(16, 22, 36, 0.7);
            --border-glow: rgba(0, 242, 254, 0.15);
            --text-primary: #e2e8f0;
            --text-secondary: #94a3b8;
            --neon-blue: #00f2fe;
            --neon-cyan: #4facfe;
            --neon-purple: #b163ff;
            --neon-green: #00f5a0;
            --neon-orange: #ff9f43;
            --neon-red: #ff4757;
            --card-radius: 16px;
            --font-main: 'Outfit', 'Noto Sans TC', sans-serif;
        }

        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }

        body {
            background-color: var(--bg-dark);
            background-image: 
                radial-gradient(at 10% 20%, rgba(79, 172, 254, 0.05) 0px, transparent 50%),
                radial-gradient(at 90% 80%, rgba(177, 99, 255, 0.05) 0px, transparent 50%);
            color: var(--text-primary);
            font-family: var(--font-main);
            line-height: 1.6;
            min-height: 100vh;
            padding: 2rem 1rem;
        }

        .container {
            max-width: 1100px;
            margin: 0 auto;
            width: 100%;
        }

        /* Header UI */
        header {
            text-align: center;
            margin-bottom: 3rem;
            position: relative;
        }

        .back-link {
            display: inline-flex;
            align-items: center;
            color: var(--neon-blue);
            text-decoration: none;
            font-weight: 500;
            font-size: 0.95rem;
            margin-bottom: 1.5rem;
            transition: all 0.3s ease;
            background: rgba(0, 242, 254, 0.08);
            padding: 0.5rem 1.2rem;
            border-radius: 20px;
            border: 1px solid rgba(0, 242, 254, 0.2);
            backdrop-filter: blur(10px);
        }

        .back-link:hover {
            background: rgba(0, 242, 254, 0.15);
            box-shadow: 0 0 15px rgba(0, 242, 254, 0.3);
            transform: translateY(-2px);
        }

        .back-link span {
            margin-right: 0.5rem;
        }

        h1 {
            font-size: 2.5rem;
            font-weight: 700;
            background: linear-gradient(135deg, var(--neon-blue), var(--neon-purple));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 1rem;
            letter-spacing: -0.5px;
            text-shadow: 0 0 40px rgba(0, 242, 254, 0.1);
        }

        .subtitle {
            color: var(--text-secondary);
            font-size: 1.1rem;
            font-weight: 300;
            max-width: 700px;
            margin: 0 auto 2rem;
        }

        /* Control Panel */
        .control-panel {
            background: var(--panel-bg);
            border: 1px solid var(--border-glow);
            border-radius: var(--card-radius);
            padding: 1.5rem;
            margin-bottom: 2.5rem;
            backdrop-filter: blur(20px);
            box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
        }

        .filter-section {
            display: flex;
            flex-wrap: wrap;
            gap: 0.8rem;
            margin-bottom: 1.5rem;
        }

        .filter-btn {
            background: rgba(255, 255, 255, 0.04);
            border: 1px solid rgba(255, 255, 255, 0.08);
            color: var(--text-secondary);
            padding: 0.6rem 1.2rem;
            border-radius: 12px;
            font-family: var(--font-main);
            font-size: 0.9rem;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .filter-btn:hover {
            background: rgba(255, 255, 255, 0.08);
            color: var(--text-primary);
            border-color: rgba(255, 255, 255, 0.2);
        }

        .filter-btn.active {
            background: linear-gradient(135deg, rgba(0, 242, 254, 0.15), rgba(79, 172, 254, 0.15));
            border-color: var(--neon-blue);
            color: var(--neon-blue);
            box-shadow: 0 0 15px rgba(0, 242, 254, 0.15);
        }

        .search-actions {
            display: grid;
            grid-template-columns: 1fr auto;
            gap: 1rem;
            align-items: center;
        }

        @media (max-width: 768px) {
            .search-actions {
                grid-template-columns: 1fr;
            }
        }

        .search-container {
            position: relative;
        }

        .search-input {
            width: 100%;
            background: rgba(0, 0, 0, 0.3);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 12px;
            padding: 0.8rem 1rem 0.8rem 2.8rem;
            color: var(--text-primary);
            font-family: var(--font-main);
            font-size: 0.95rem;
            outline: none;
            transition: all 0.3s ease;
        }

        .search-input:focus {
            border-color: var(--neon-blue);
            box-shadow: 0 0 15px rgba(0, 242, 254, 0.2);
            background: rgba(0, 0, 0, 0.5);
        }

        .search-icon {
            position: absolute;
            left: 1rem;
            top: 50%;
            transform: translateY(-50%);
            color: var(--text-secondary);
            font-size: 1rem;
            pointer-events: none;
        }

        .action-btns {
            display: flex;
            gap: 0.5rem;
        }

        .action-btn {
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            color: var(--text-primary);
            padding: 0.8rem 1.2rem;
            border-radius: 12px;
            font-family: var(--font-main);
            font-size: 0.9rem;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.3s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
        }

        .action-btn:hover {
            background: rgba(255, 255, 255, 0.1);
            border-color: rgba(255, 255, 255, 0.2);
        }

        .stats-panel {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: 1rem;
            padding-top: 1rem;
            border-top: 1px solid rgba(255, 255, 255, 0.05);
            color: var(--text-secondary);
            font-size: 0.85rem;
        }

        .stats-counter {
            color: var(--neon-blue);
            font-weight: 600;
        }

        /* Question Cards Layout */
        .questions-list {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
        }

        .question-card {
            background: var(--panel-bg);
            border: 1px solid var(--border-glow);
            border-radius: var(--card-radius);
            padding: 1.5rem;
            backdrop-filter: blur(20px);
            box-shadow: 0 4px 20px 0 rgba(0, 0, 0, 0.2);
            transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
            position: relative;
            overflow: hidden;
        }

        .question-card:hover {
            transform: translateY(-2px);
            border-color: rgba(0, 242, 254, 0.3);
            box-shadow: 0 8px 30px 0 rgba(0, 242, 254, 0.08);
        }

        .card-header {
            display: flex;
            align-items: flex-start;
            gap: 1rem;
            margin-bottom: 1.2rem;
        }

        .badge {
            display: inline-block;
            padding: 0.4rem 0.8rem;
            border-radius: 8px;
            font-size: 0.75rem;
            font-weight: 700;
            letter-spacing: 0.5px;
            text-transform: uppercase;
            white-space: nowrap;
        }

        .badge-sec1 { background: rgba(0, 242, 254, 0.12); color: var(--neon-blue); border: 1px solid rgba(0, 242, 254, 0.2); }
        .badge-sec2 { background: rgba(177, 99, 255, 0.12); color: var(--neon-purple); border: 1px solid rgba(177, 99, 255, 0.2); }
        .badge-sec3 { background: rgba(0, 245, 160, 0.12); color: var(--neon-green); border: 1px solid rgba(0, 245, 160, 0.2); }
        .badge-sec4 { background: rgba(255, 159, 67, 0.12); color: var(--neon-orange); border: 1px solid rgba(255, 159, 67, 0.2); }
        .badge-sec5 { background: rgba(255, 71, 87, 0.12); color: var(--neon-red); border: 1px solid rgba(255, 71, 87, 0.2); }

        .question-title {
            font-size: 1.15rem;
            font-weight: 600;
            color: var(--text-primary);
            line-height: 1.4;
        }

        .question-desc {
            background: rgba(0, 0, 0, 0.2);
            border-radius: 10px;
            padding: 1rem 1.2rem;
            margin-bottom: 1.2rem;
            border: 1px solid rgba(255, 255, 255, 0.03);
        }

        .question-desc p {
            font-size: 0.98rem;
            color: #d1d5db;
        }

        /* Buttons styles */
        .toggle-btn {
            background: linear-gradient(135deg, rgba(79, 172, 254, 0.1), rgba(177, 99, 255, 0.1));
            border: 1px solid rgba(0, 242, 254, 0.2);
            color: var(--neon-blue);
            padding: 0.7rem 1.4rem;
            border-radius: 10px;
            font-family: var(--font-main);
            font-size: 0.9rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
        }

        .toggle-btn:hover {
            background: linear-gradient(135deg, rgba(79, 172, 254, 0.2), rgba(177, 99, 255, 0.2));
            box-shadow: 0 0 15px rgba(0, 242, 254, 0.2);
            transform: translateY(-1px);
        }

        .toggle-btn.active {
            background: linear-gradient(135deg, rgba(177, 99, 255, 0.15), rgba(79, 172, 254, 0.15));
            border-color: var(--neon-purple);
            color: var(--neon-purple);
        }

        /* Solution Container (Collapsible) */
        .solution-container {
            overflow: hidden;
            transition: max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .solution-inner {
            margin-top: 1.2rem;
            border-top: 1px dashed rgba(255, 255, 255, 0.1);
            padding-top: 1.2rem;
        }

        .sol-header {
            font-size: 0.95rem;
            font-weight: 700;
            color: var(--neon-green);
            margin-bottom: 0.8rem;
            display: flex;
            align-items: center;
            gap: 0.4rem;
        }

        .sol-body {
            color: #cbd5e1;
            font-size: 0.96rem;
            line-height: 1.7;
        }

        .sol-body p {
            margin-bottom: 0.8rem;
        }

        .sol-body ul {
            margin: 0.8rem 0;
            padding-left: 1.5rem;
        }

        .sol-body li {
            margin-bottom: 0.4rem;
        }

        /* Back to top btn */
        .back-to-top {
            position: fixed;
            bottom: 2rem;
            right: 2rem;
            width: 50px;
            height: 50px;
            background: rgba(10, 14, 23, 0.8);
            border: 1px solid var(--neon-blue);
            color: var(--neon-blue);
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 1.2rem;
            backdrop-filter: blur(10px);
            box-shadow: 0 0 15px rgba(0, 242, 254, 0.25);
            transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            opacity: 0;
            visibility: hidden;
            z-index: 999;
        }

        .back-to-top.visible {
            opacity: 1;
            visibility: visible;
        }

        .back-to-top:hover {
            background: var(--neon-blue);
            color: var(--bg-dark);
            transform: scale(1.1) translateY(-3px);
            box-shadow: 0 0 25px rgba(0, 242, 254, 0.5);
        }

        /* Custom list style */
        .list-disc {
            list-style-type: disc;
        }

        /* Scrollbar styles */
        ::-webkit-scrollbar {
            width: 8px;
        }

        ::-webkit-scrollbar-track {
            background: var(--bg-dark);
        }

        ::-webkit-scrollbar-thumb {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
            background: rgba(0, 242, 254, 0.3);
        }

        .no-results {
            text-align: center;
            padding: 3rem 1rem;
            color: var(--text-secondary);
            border: 1px dashed rgba(255, 255, 255, 0.1);
            border-radius: var(--card-radius);
            background: rgba(0, 0, 0, 0.1);
        }
    </style>
</head>
<body>

    <div class="container">
        
        <!-- Header -->
        <header>
            <a href="Antenna_Study_L2.html" class="back-link">
                <span>←</span> 返回 Lecture 2 主選單
            </a>
            <h1>《天線 Lecture 2: Circuit Parameters》</h1>
            <p class="subtitle">100道精選練習題解題手冊 — 由淺入深，攻克射頻與天線電路學術核心</p>
        </header>

        <!-- Control Panel -->
        <section class="control-panel">
            <!-- Section Filtering Buttons -->
            <div class="filter-section">
                <button class="filter-btn active" onclick="filterSection('all', this)">全部章節 (100題)</button>
                <button class="filter-btn" onclick="filterSection('sec1', this)">1. 傳輸線理論 (1-20)</button>
                <button class="filter-btn" onclick="filterSection('sec2', this)">2. 反射與阻抗變換 (21-40)</button>
                <button class="filter-btn" onclick="filterSection('sec3', this)">3. 史密斯圓圖 (41-70)</button>
                <button class="filter-btn" onclick="filterSection('sec4', this)">4. 有損線與微帶線 (71-90)</button>
                <button class="filter-btn" onclick="filterSection('sec5', this)">5. 天線電抗與匹配 (91-100)</button>
            </div>

            <!-- Search box & Collapse toggle actions -->
            <div class="search-actions">
                <div class="search-container">
                    <span class="search-icon">🔍</span>
                    <input type="text" id="search-input" class="search-input" placeholder="輸入關鍵字或題號（例如 '電報方程' 或 '02'）快速檢索題庫..." oninput="handleSearch()">
                </div>
                <div class="action-btns">
                    <button class="action-btn" onclick="toggleAllSolutions(true)">🔓 顯示所有解答</button>
                    <button class="action-btn" onclick="toggleAllSolutions(false)">🔒 隱藏所有解答</button>
                </div>
            </div>

            <div class="stats-panel">
                <div>當前顯示：<span id="showing-count" class="stats-counter">100</span> / 100 道題</div>
                <div id="filter-status">目前篩選：全部章節</div>
            </div>
        </section>

        <!-- Questions Card List Container -->
        <main class="questions-list" id="questions-container">
            <!-- QUESTIONS_PLACEHOLDER -->
        </main>
        
    </div>

    <!-- Back to top button -->
    <button class="back-to-top" id="backToTopBtn" onclick="scrollToTop()">↑</button>

    <script>
        let currentSectionFilter = 'all';

        // Toggle solution accordion
        function toggleSolution(qNum) {
            const solContainer = document.getElementById(`sol-${qNum}`);
            const btn = solContainer.previousElementSibling;
            const btnText = btn.querySelector('.btn-text');
            const btnIcon = btn.querySelector('.btn-icon');
            
            if (solContainer.style.maxHeight === "0px" || !solContainer.style.maxHeight) {
                // Expand
                solContainer.style.maxHeight = solContainer.scrollHeight + 100 + "px";
                btn.classList.add('active');
                btnText.textContent = "隱藏解題方法";
                btnIcon.textContent = "🙈";
                
                // Trigger MathJax re-render for this card specifically
                if (window.MathJax) {
                    MathJax.typesetPromise([solContainer]);
                }
            } else {
                // Collapse
                solContainer.style.maxHeight = "0px";
                btn.classList.remove('active');
                btnText.textContent = "顯示解題方法";
                btnIcon.textContent = "👁️";
            }
        }

        // Toggle all solutions
        function toggleAllSolutions(show) {
            const cards = document.querySelectorAll('.question-card');
            cards.forEach(card => {
                // Only toggle if card is currently visible
                if (card.style.display !== 'none') {
                    const qNum = card.getAttribute('data-num');
                    const solContainer = document.getElementById(`sol-${qNum}`);
                    const btn = solContainer.previousElementSibling;
                    const btnText = btn.querySelector('.btn-text');
                    const btnIcon = btn.querySelector('.btn-icon');
                    
                    if (show) {
                        solContainer.style.maxHeight = solContainer.scrollHeight + 100 + "px";
                        btn.classList.add('active');
                        btnText.textContent = "隱藏解題方法";
                        btnIcon.textContent = "🙈";
                    } else {
                        solContainer.style.maxHeight = "0px";
                        btn.classList.remove('active');
                        btnText.textContent = "顯示解題方法";
                        btnIcon.textContent = "👁️";
                    }
                }
            });
            
            if (show && window.MathJax) {
                MathJax.typesetPromise();
            }
        }

        // Filter by section
        function filterSection(sectionId, btn) {
            // Update active state of buttons
            const btns = document.querySelectorAll('.filter-btn');
            btns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            currentSectionFilter = sectionId;
            
            const filterStatus = document.getElementById('filter-status');
            const sectionsMapping = {
                'all': '全部章節',
                'sec1': '第一部分：傳輸線理論與波動方程',
                'sec2': '第二部分：頻域反射、駐波與阻抗變換',
                'sec3': '第三部分：史密斯圓圖阻抗與導納匹配',
                'sec4': '第四部分：有損傳輸線、趨膚效應與微帶線',
                'sec5': '第五部分：天線阻抗、諧振、互易與回波損耗'
            };
            filterStatus.textContent = "目前篩選：" + sectionsMapping[sectionId];
            
            applyFilterAndSearch();
        }

        // Search algorithm
        function handleSearch() {
            applyFilterAndSearch();
        }

        function applyFilterAndSearch() {
            const query = document.getElementById('search-input').value.toLowerCase().trim();
            const cards = document.querySelectorAll('.question-card');
            let showingCount = 0;
            
            cards.forEach(card => {
                const sec = card.getAttribute('data-section');
                const num = card.getAttribute('data-num');
                const title = card.querySelector('.question-title').textContent.toLowerCase();
                const desc = card.querySelector('.question-desc').textContent.toLowerCase();
                
                // Matches section filter?
                const matchSec = (currentSectionFilter === 'all' || sec === currentSectionFilter);
                
                // Matches query?
                const matchQuery = !query || 
                                   num.includes(query) || 
                                   title.includes(query) || 
                                   desc.includes(query);
                                   
                if (matchSec && matchQuery) {
                    card.style.display = 'block';
                    showingCount++;
                } else {
                    card.style.display = 'none';
                    // Collapse hidden cards to prevent visual glitch
                    const solContainer = document.getElementById(`sol-${num}`);
                    solContainer.style.maxHeight = "0px";
                    const btn = solContainer.previousElementSibling;
                    const btnText = btn.querySelector('.btn-text');
                    const btnIcon = btn.querySelector('.btn-icon');
                    btn.classList.remove('active');
                    btnText.textContent = "顯示解題方法";
                    btnIcon.textContent = "👁️";
                }
            });
            
            document.getElementById('showing-count').textContent = showingCount;
            
            // Show no results banner if 0 matches
            let noResBanner = document.getElementById('no-results-banner');
            if (showingCount === 0) {
                if (!noResBanner) {
                    noResBanner = document.createElement('div');
                    noResBanner.id = 'no-results-banner';
                    noResBanner.className = 'no-results';
                    noResBanner.innerHTML = '<h3>🔍 未查找到匹配的練習題</h3><p style="margin-top: 0.5rem; color: var(--text-secondary)">嘗試換個關鍵字，例如 "特徵阻抗"、"趨膚效應"、"微帶線" 或特定的題號（如 "15"）。</p>';
                    document.getElementById('questions-container').appendChild(noResBanner);
                }
            } else {
                if (noResBanner) {
                    noResBanner.remove();
                }
            }
        }

        // Back to top behavior
        const backToTopBtn = document.getElementById("backToTopBtn");
        window.onscroll = function() {
            if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
                backToTopBtn.classList.add("visible");
            } else {
                backToTopBtn.classList.remove("visible");
            }
        };

        function scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    </script>
</body>
</html>
"""

final_html = html_template.replace("<!-- QUESTIONS_PLACEHOLDER -->", questions_joined)

with open(html_path, 'w', encoding='utf-8') as f:
    f.write(final_html)

print(f"Successfully generated premium HTML file with 100 questions at: {html_path}")
