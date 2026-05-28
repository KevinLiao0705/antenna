// 天線研讀系統 L3 共享 JavaScript 核心路由與選單控制
const landmarksL3 = {
    1: 'Lecture 3 | Impedance Matching Networks',
    2: 'Contents | 課程大綱與核心思維',
    3: '3.1 Objective of Impedance Matching (阻抗匹配的目的)',
    4: 'Effect of Reflected Voltage Waves V⁻ e^{jβz} (反射波物理危害)',
    5: 'How to Eliminate the Reflected Voltage Waves? (反射波消除機制)',
    6: 'How Does a Matching Circuit Look Like? (阻抗匹配電路基本架構)',
    7: 'Classification of Matching Circuits (阻抗匹配電路三大分類)',
    8: 'An Example of Matching Circuit: Folded Dipole (天線匹配實例)',
    9: 'More Examples of Matching Circuits: Cycloid Dipole',
    10: 'Is All the Power Delivered Into The Load? (反射損耗下有功功率)',
    11: 'The Best Situation of Power Transfer (共軛匹配與最大功率)',
    12: '3.2 Quarter-Wavelength Transformers 章節導讀',
    13: 'Objective of λg/4 Transformers (阻抗變換段設計目標)',
    14: 'Why Does It Work? (雙程反射相干干涉消逝物理本質)',
    15: 'How to Implement It by Microstrip Lines? (貼片天線匹配實務)',
    16: 'Characteristics of λg/4 Transformers (特徵阻抗平均數 Z₁)',
    17: 'Frequency Response of a λg/4 Transformer (1/4) - EX 3.1 定義',
    18: 'Frequency Response of a λg/4 Transformer (2/4) - 特徵阻抗計算',
    19: 'Frequency Response of a λg/4 Transformer (3/4) - 反射隨頻率響應',
    20: 'Frequency Response of a λg/4 Transformer (4/4) - 阻抗回損與駐波比',
    21: 'Operational Bandwidth of λg/4 Transformers (分數頻寬公式推導)',
    22: 'A Practical Design Situation on λg/4 Transformers (1/4) - EX 3.2',
    23: 'A Practical Design Situation on λg/4 Transformers (2/4) - 介電常數',
    24: 'A Practical Design Situation on λg/4 Transformers (3/4) - 實體寬度',
    25: 'A Practical Design Situation on λg/4 Transformers (4/4) - 佈局與結構',
    26: 'If the Loading Impedance Is Not Purely Real (複數負載挑戰)',
    27: 'Method 1: Inserting a Series Section (串聯傳輸線阻抗旋轉)',
    28: 'Method 2: Inserting a Shunt Stub (並聯傳輸線分支匹配 1/4)',
    29: 'Method 2: Inserting a Shunt Stub (2/4) - 導納平面定位',
    30: 'Method 2: Inserting a Shunt Stub (3/4) - 枝節長度設計',
    31: 'Method 2: Inserting a Shunt Stub (4/4) - 匹配網絡總體特徵',
    32: '3.4 A Review of Smith Chart Operation (史密斯圓圖複習)',
    33: 'A Review of Smith Chart Operation (1/6) - Z 圓圖基底與本質',
    34: 'A Review of Smith Chart Operation (2/6) - 歸一化阻抗標記',
    35: 'A Review of Smith Chart Operation (3/6) - 反射係數與中心旋轉',
    36: 'A Review of Smith Chart Operation (4/6) - 阻抗到導納對角直讀',
    37: 'A Review of Smith Chart Operation (5/6) - 短開匹配三大端點',
    38: 'A Review of Smith Chart Operation (6/6) - 雙重圓圖 Z-Y Combined',
    39: 'Analysis vs. Synthesis (匹配網路設計分析與合成思維)',
    40: 'Matching with Lumped Elements (集中參數匹配網絡導論)',
    41: 'Lumped Elements for Microwave IC (單片積體電路電感電容)',
    42: 'Two Simplest Frames of Matching Problems (L型電路基本拓撲)',
    43: 'Characterization of L-Section Networks (8種L型拓撲設計極限圓)',
    44: 'Smith Chart Solutions (1/9) - EX 3.3 圓圖幾何設計起點',
    45: 'Smith Chart Solutions (2/9) - 負載阻抗定位與歸一化',
    46: 'Smith Chart Solutions (3/9) - 串並聯路徑選擇與設計思維',
    47: 'Smith Chart Solutions (4/9) - 並聯電容導納等電導圓滑動',
    48: 'Smith Chart Solutions (5/9) - 串聯電感阻抗等電阻圓旋轉',
    49: 'Smith Chart Solutions (6/9) - 方案A：元件值與實體電路換算',
    50: 'Smith Chart Solutions (7/9) - 方案B：對偶軌跡幾何尋解',
    51: 'Smith Chart Solutions (8/9) - 方案B元件值計算與對比',
    52: 'Smith Chart Solutions (9/9) - 方案A與方案B匹配路徑對比',
    53: 'Which One Has Better Bandwidth? (匹配網路頻寬比較)',
    54: 'Dynamic Ranges of L-Shape Network (L型電路阻抗匹配極限區)',
    55: 'Derivation of Analytic Solutions (1/5) - KVL/KCL代數推導',
    56: 'Derivation of Analytic Solutions (2/5) - 阻抗實部與虛部解耦',
    57: 'Derivation of Analytic Solutions (3/5) - 虛數抗值分步求解',
    58: 'Derivation of Analytic Solutions (4/5) - 電感元件解析式',
    59: 'Derivation of Analytic Solutions (5/5) - 電容元件解析式',
    60: 'Analytic Solutions (1/2) - 窄帶阻抗匹配極限解析解',
    61: 'Analytic Solutions (2/2) - 寬帶折衷與多方案選擇',
    62: 'Characteristics of L-Shape Circuits (L型電路頻率特性)',
    63: 'Real-World Capacitors (實際電容高頻非理想寄生模型)',
    64: 'Real-World Inductors (實際電感高頻非理想寄生模型)',
    65: '3.6 Matching with Single Stub (單枝節分佈參數匹配導論)',
    66: 'Shunt Stubs (並聯單枝節匹配電路架構)',
    67: 'Series Stubs (串聯單枝節匹配電路架構)',
    68: 'From LC to Single-Stub Matching Circuit (集中到分佈演進)',
    69: 'Design Idea of Shunt Stubs (並聯單枝節長度與位置設計思維)',
    70: 'Smith Chart Solutions of Shunt-Stub Matching (1/8) - EX 3.4',
    71: 'Smith Chart Solutions of Shunt-Stub Matching (2/8) - 負載定位',
    72: 'Smith Chart Solutions of Shunt-Stub Matching (3/8) - 旋轉至1+jb圓',
    73: 'Smith Chart Solutions of Shunt-Stub Matching (4/8) - 線長 d 求解',
    74: 'Smith Chart Solutions of Shunt-Stub Matching (5/8) - 枝節電納阻消',
    75: 'Smith Chart Solutions of Shunt-Stub Matching (6/8) - 枝節長度 l 定位',
    76: 'Smith Chart Solutions of Shunt-Stub Matching (7/8) - 短路長度計算',
    77: 'Smith Chart Solutions of Shunt-Stub Matching (8/8) - 開路長度計算',
    78: 'Design Idea of Series Stubs (串聯單枝節設計物理思維)',
    79: 'Smith Chart Solutions of Series-Stub Matching (1/7) - EX 3.5',
    80: 'Smith Chart Solutions of Series-Stub Matching (2/7) - 阻抗沿線旋轉',
    81: 'Smith Chart Solutions of Series-Stub Matching (3/7) - 旋轉至1+jx圓',
    82: 'Smith Chart Solutions of Series-Stub Matching (4/7) - 串聯線長 d 求解',
    83: 'Smith Chart Solutions of Series-Stub Matching (5/7) - 短路開路枝節電抗',
    84: 'Smith Chart Solutions of Series-Stub Matching (6/7) - 短路枝節長度計算',
    85: 'Smith Chart Solutions of Series-Stub Matching (7/7) - 開路枝節長度計算',
    86: 'Analytic Solutions of Shunt Stub (Opened-Circuit) (並聯枝節解析式)',
    87: 'Derivation of Analytic Solutions (1/2) - 參數有理化方程',
    88: 'Derivation of Analytic Solutions (2/2) - 位置與長度解析根求解',
    89: 'Characteristics of Matching with Single Stubs (單枝節頻率響應)',
    90: '3.7 Matching with Double Stub (雙枝節分佈參數匹配導論)',
    91: 'Design Idea of Double-Stub Matching (1/2) - 解決位置無法微調痛點',
    92: 'Design Idea of Double-Stub Matching (2/2) - 固定距離 d 並聯雙枝節',
    93: 'Why Fix the Spacing d between the Two Stubs? (微調調諧優勢)',
    94: 'Smith Chart Solutions of Double-Stub Matching (1/11) - EX 3.6',
    95: 'Smith Chart Solutions of Double-Stub Matching (2/11) - 歸一導納定位',
    96: 'Smith Chart Solutions of Double-Stub Matching (3/11) - 輔助圓幾何繪製',
    97: 'Smith Chart Solutions of Double-Stub Matching (4/11) - 負載與第一並聯',
    98: 'Smith Chart Solutions of Double-Stub Matching (5/11) - 移動至輔助圓交點',
    99: 'Smith Chart Solutions of Double-Stub Matching (6/11) - 第一電納值求解',
    100: 'Smith Chart Solutions of Double-Stub Matching (7/11) - 旋轉距離 d 至匹配圓',
    101: 'Smith Chart Solutions of Double-Stub Matching (8/11) - 匹配圓上第二並聯點',
    102: 'Smith Chart Solutions of Double-Stub Matching (9/11) - 第二電納與匹配合攏',
    103: 'Smith Chart Solutions of Double-Stub Matching (10/11) - 雙短路枝節實體長度',
    104: 'Smith Chart Solutions of Double-Stub Matching (11/11) - 圓圖匹配禁區本質',
    105: '3.8 Q Factor and Bandwidth (Q值與頻寬關係)',
    106: 'Q Factor (品質因數 Q 的電磁能量物理定義)',
    107: 'Constant Q Path on Smith Chart (史密斯圓圖等 Q 值軌跡)',
    108: 'The Relation between Q and Bandwidth (品質因數與帶寬數學關係)',
    109: 'How to Expand the Impedance Bandwidth? (擴展阻抗頻寬工程法)',
    110: 'Multi-L-Section Matching Circuit (多節 L 型階梯匹配網絡)',
    111: 'Multi-Section Matching Transformers (多節阻抗變換器理論)',
    112: 'Matching Circuits Have Their Limits (阻抗匹配終極極限)',
    113: 'The Bode-Fano Criterion (1/2) - 並聯 RC 負載匹配極限',
    114: 'The Bode-Fano Criterion (2/2) - 串聯 RL 負載匹配極限',
    115: 'Tradeoff Between BW and Γm (頻寬與最小反射的 Bode-Fano 限制)',
    116: 'The Bode-Fano Criterion (1/2) - 積分物理推導',
    117: 'The Bode-Fano Criterion (2/2) - 窄帶深匹配 vs. 寬帶淺匹配折衷',
    118: '3.9 Insertion Loss Characterization (插入損耗與整流器匹配導論)',
    119: 'Insertion Loss Characterization (插入損耗與換能器增益)',
    120: 'Input Impedance of the Rectifier (射頻整流器動態複數阻抗)',
    121: 'Topology of Matching Circuits (不同工業頻段整流匹配拓撲)',
    122: 'Results of 900-MHz Networks (900 MHz 工業頻段匹配結果)',
    123: 'Results of 1.8-GHz Networks (1.8 GHz 工業頻段匹配結果)',
    124: 'Results of 2.4-GHz Networks (2.4 GHz 工業頻段匹配結果)',
    125: 'Results of 5.8-GHz Networks (5.8 GHz 工業頻段匹配結果)',
    126: 'Associated Return Loss (反射回波損耗與頻率選擇性對比)',
    127: 'Transducer Power Gain (換能器增益與整流效率實測)',
    128: 'Example: Reconfigurable Matching Network (可重構可變匹配電路)',
    129: 'Performance Characterization (多狀態動態調諧效能評估)'
};

const SECTION_MAP_L3 = [
    { id: 1, name: "3.1 阻抗匹配的目的與重要性", start: 1, end: 11, file: "Antenna_Study_L3_Sec1.html" },
    { id: 2, name: "3.2 四分之一波長阻抗變換器", start: 12, end: 25, file: "Antenna_Study_L3_Sec2.html" },
    { id: 3, name: "3.3 複數匹配與圓圖複習", start: 26, end: 38, file: "Antenna_Study_L3_Sec3.html" },
    { id: 4, name: "3.5 L型集中參數匹配網路", start: 39, end: 64, file: "Antenna_Study_L3_Sec4.html" },
    { id: 5, name: "3.6 單枝節分佈參數匹配網路", start: 65, end: 89, file: "Antenna_Study_L3_Sec5.html" },
    { id: 6, name: "3.7 雙枝節分佈參數匹配網路", start: 90, end: 104, file: "Antenna_Study_L3_Sec6.html" },
    { id: 7, name: "3.8 頻寬、Q值與實務整流匹配", start: 105, end: 129, file: "Antenna_Study_L3_Sec7.html" }
];

// 動態渲染側邊欄選單
function renderSidebarL3(currentSectionId, currentPageNum) {
    const UNLOCKED_PAGE_LIMIT = 129; // 預設全部解鎖以便自由研讀
    const unlockedEl = document.getElementById("unlocked-count");
    if (unlockedEl) {
        unlockedEl.innerText = `${UNLOCKED_PAGE_LIMIT} / 129 頁`;
    }
    const progressFillEl = document.getElementById("progress-fill");
    if (progressFillEl) {
        progressFillEl.style.width = `${(UNLOCKED_PAGE_LIMIT / 129 * 100).toFixed(2)}%`;
    }

    const container = document.getElementById("pageListContainer");
    if (!container) return;
    container.innerHTML = "";
    
    // 章節下拉選單 - Premium 設計
    const navHeader = document.querySelector(".sidebar-header");
    if (navHeader && !document.getElementById("sectionSelectorL3")) {
        const selectDiv = document.createElement("div");
        selectDiv.style.width = "90%";
        selectDiv.style.margin = "10px auto 5px auto";
        selectDiv.style.fontFamily = "var(--font-inter)";
        
        let selectHtml = `<select id="sectionSelectorL3" style="width:100%; background:rgba(255,255,255,0.05); color:white; border:1px solid rgba(255,255,255,0.15); border-radius:6px; padding:6px 10px; font-size:0.75rem; font-weight:600; outline:none; cursor:pointer;">`;
        SECTION_MAP_L3.forEach(sec => {
            const selected = sec.id === currentSectionId ? "selected" : "";
            selectHtml += `<option value="${sec.id}" ${selected} style="background:#0f172a; color:white;">${sec.name}</option>`;
        });
        selectHtml += `</select>`;
        selectDiv.innerHTML = selectHtml;
        navHeader.parentNode.insertBefore(selectDiv, navHeader.nextSibling);
        
        document.getElementById("sectionSelectorL3").onchange = function(e) {
            const secId = parseInt(e.target.value);
            const targetSec = SECTION_MAP_L3.find(s => s.id === secId);
            if (targetSec) {
                window.location.href = targetSec.file;
            }
        };
    }

    // 精選練習題解題手冊按鈕 - Premium 漸變霓虹設計
    if (navHeader && !document.getElementById("questionsButtonL3")) {
        const qDiv = document.createElement("div");
        qDiv.id = "questionsButtonL3";
        qDiv.style.width = "90%";
        qDiv.style.margin = "5px auto 12px auto";
        qDiv.style.fontFamily = "var(--font-main)";
        
        qDiv.innerHTML = `
            <a href="Antenna_Study_L3_Questions.html" target="_blank" style="display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; background: linear-gradient(135deg, rgba(0, 242, 254, 0.12) 0%, rgba(177, 99, 255, 0.12) 100%); color: var(--color-primary, #00f2fe); border: 1px solid rgba(0, 242, 254, 0.28); border-radius: 6px; padding: 7px 10px; font-size: 0.72rem; font-weight: 700; text-decoration: none; transition: all 0.3s ease; text-align: center; box-shadow: 0 0 12px rgba(0, 242, 254, 0.05);">
                <i class="fa-solid fa-graduation-cap" style="font-size:0.8rem;"></i> 
                <span>精選練習題解題手冊</span>
            </a>
        `;
        
        const link = qDiv.querySelector("a");
        link.onmouseenter = () => {
            link.style.background = "linear-gradient(135deg, rgba(0, 242, 254, 0.2) 0%, rgba(177, 99, 255, 0.2) 100%)";
            link.style.boxShadow = "0 0 18px rgba(0, 242, 254, 0.3)";
            link.style.borderColor = "var(--color-primary, #00f2fe)";
            link.style.transform = "translateY(-1px)";
        };
        link.onmouseleave = () => {
            link.style.background = "linear-gradient(135deg, rgba(0, 242, 254, 0.12) 0%, rgba(177, 99, 255, 0.12) 100%)";
            link.style.boxShadow = "0 0 12px rgba(0, 242, 254, 0.05)";
            link.style.borderColor = "rgba(0, 242, 254, 0.28)";
            link.style.transform = "translateY(0)";
        };
        
        const selector = document.getElementById("sectionSelectorL3");
        if (selector && selector.parentNode) {
            selector.parentNode.parentNode.insertBefore(qDiv, selector.parentNode.nextSibling);
        }
    }

    // 渲染頁面項目
    for(let i = 1; i <= 129; i++) {
        let title = landmarksL3[i] || `第 ${i} 頁：阻抗匹配研討`;
        let isUnlocked = (i <= UNLOCKED_PAGE_LIMIT);
        let li = document.createElement("li");
        li.id = `menu-${i}`;
        
        if (isUnlocked) {
            li.className = "page-item unlocked";
            if (i === currentPageNum) {
                li.className += " active";
            }
            li.onclick = () => loadPageL3(i);
            
            let metaText = "已解鎖";
            if (i === currentPageNum) {
                metaText = "研讀中";
            }
            
            li.innerHTML = `
                <div class="page-info">
                    <span class="page-num">${String(i).padStart(3, '0')}</span>
                    <span class="page-title">${title}</span>
                </div>
                <span class="page-meta">${metaText}</span>
            `;
        } else {
            li.className = "page-item locked";
            li.onclick = () => showLockedMessageL3(i, title);
            li.innerHTML = `
                <div class="page-info">
                    <span class="page-num">${String(i).padStart(3, '0')}</span>
                    <span class="page-title">${title}</span>
                </div>
                <span class="page-meta"><i class="fa-solid fa-lock"></i></span>
            `;
        }
        container.appendChild(li);
    }
}

// 邏輯頁面轉實體 DOM 卡片頁面的路由轉換函數 - 徹底消除空白頁
function getRealPageIdL3(pageNum) {
    if (pageNum >= 1 && pageNum <= 11) return pageNum;
    
    // Sec 2
    if (pageNum >= 12 && pageNum <= 16) return pageNum;
    if (pageNum >= 17 && pageNum <= 20) return 17;
    if (pageNum === 21) return 21;
    if (pageNum >= 22 && pageNum <= 25) return 22;
    
    // Sec 3
    if (pageNum >= 26 && pageNum <= 27) return pageNum;
    if (pageNum >= 28 && pageNum <= 31) return 28;
    if (pageNum >= 32 && pageNum <= 38) return 32;
    
    // Sec 4
    if (pageNum === 39) return 39;
    if (pageNum >= 40 && pageNum <= 43) return 40;
    if (pageNum >= 44 && pageNum <= 52) return 44;
    if (pageNum === 53) return 53;
    if (pageNum >= 54 && pageNum <= 64) return 54;
    
    // Sec 5
    if (pageNum === 65) return 65;
    if (pageNum >= 66 && pageNum <= 69) return 66;
    if (pageNum >= 70 && pageNum <= 76) return 70;
    if (pageNum >= 77 && pageNum <= 89) return 77;
    
    // Sec 6
    if (pageNum === 90) return 90;
    if (pageNum >= 91 && pageNum <= 93) return 91;
    if (pageNum >= 94 && pageNum <= 103) return 94;
    if (pageNum === 104) return 104;
    
    // Sec 7
    if (pageNum === 105) return 105;
    if (pageNum >= 106 && pageNum <= 108) return 106;
    if (pageNum >= 109 && pageNum <= 111) return 109;
    if (pageNum >= 112 && pageNum <= 117) return 112;
    if (pageNum >= 118 && pageNum <= 129) return 118;
    
    return pageNum;
}

// 跨網頁與本地路由
function loadPageL3(pageNum) {
    const targetSec = SECTION_MAP_L3.find(s => pageNum >= s.start && pageNum <= s.end);
    if (!targetSec) return;
    
    if (targetSec.id === CURRENT_SECTION_ID) {
        // 本地切換
        document.querySelectorAll('.page-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelectorAll('.page-content-card').forEach(card => {
            card.classList.remove('active');
        });
        
        const basePageNum = getRealPageIdL3(pageNum);
        const clickedMenu = document.getElementById(`menu-${pageNum}`);
        const targetContent = document.getElementById(`page-${basePageNum}`);
        
        if (clickedMenu && targetContent) {
            clickedMenu.classList.add('active');
            targetContent.classList.add('active');
            
            // Typeset LaTeX - 極致精確局部渲染優化！
            if (window.MathJax) {
                if (window.MathJax.typesetPromise) {
                    window.MathJax.typesetPromise([targetContent]).catch(err => console.log(err));
                } else if (window.MathJax.typeset) {
                    window.MathJax.typeset([targetContent]);
                }
            }
            
            // 更新 URL 參數而不重新整理
            history.pushState(null, null, "?page=" + pageNum);
            
            // 捲動至頂部
            window.scrollTo({ top: 0, behavior: 'smooth' });
            console.log("L3 Switched locally to page " + pageNum + " (DOM page-" + basePageNum + ")");
            
            // 如果此頁面有動態初始化函數，在 100ms 後呼叫
            const initFunc = window["initPageL3_" + basePageNum];
            if (typeof initFunc === 'function') {
                setTimeout(initFunc, 100);
            }
        }
    } else {
        // 跨 Section 跳轉
        window.location.href = targetSec.file + "?page=" + pageNum;
    }
}

function showLockedMessageL3(pageNum, pageTitle) {
    const toast = document.getElementById('lockToast');
    if (!toast) return;
    const toastTitle = document.getElementById('toastTitle');
    const toastSub = document.getElementById('toastSub');
    
    toastTitle.innerText = `第 ${pageNum} 頁尚未解鎖 🔒`;
    toastSub.innerText = `請在對話中輸入：「我們來討論 L3 第 ${pageNum} 頁 (${pageTitle})」以解鎖深度導讀！`;
    
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

// 統一初始化
window.addEventListener("DOMContentLoaded", function() {
    const params = new URLSearchParams(window.location.search);
    let pageParam = params.get('page');
    let initialPage = pageParam ? parseInt(pageParam) : DEFAULT_PAGE;
    
    const currentSec = SECTION_MAP_L3.find(s => s.id === CURRENT_SECTION_ID);
    if (initialPage < currentSec.start || initialPage > currentSec.end) {
        initialPage = DEFAULT_PAGE;
    }
    
    renderSidebarL3(CURRENT_SECTION_ID, initialPage);
    loadPageL3(initialPage);
});
