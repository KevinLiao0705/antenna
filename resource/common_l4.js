// 天線研讀系統 L4 共享 JavaScript 核心路由與選單控制
const landmarksL4 = {
    1: 'Lecture 4 | Radiation Parameters (天線輻射參數)',
    2: 'Contents | 課程大綱與四大核心區塊',
    3: '4.1 Radiation Parameters (天線輻射參數引言)',
    4: 'Polarization (1/3) - Definition of E-Plane (天線極化與電場方向)',
    5: 'Polarization (2/3) - Circular Polarization (圓極化與左右手物理)',
    6: 'Polarization (3/3) - Elliptical Polarization (橢圓極化與軸比 AR)',
    7: 'Spherical Coordinate System in Antenna Analysis (天線分析球座標)',
    8: 'Conversion Between Polarization Basis (極化基底互換與交叉極化)',
    9: 'Pattern: Definition of Radiation Pattern (輻射方向圖與場強定義)',
    10: 'Pattern: 3D Normalized Power Patterns (3D 功率方向圖投影)',
    11: 'Pattern: 3D Omnidirectional vs. Directional (全向與定向 3D 對比)',
    12: 'Pattern: 2D Polar Coordinate Rendering (2D 極座標方向圖與主副瓣)',
    13: 'Pattern: Principal Plane Pattern (1/4) - E-Plane & H-Plane',
    14: 'Pattern: Principal Plane Pattern (2/4) - HPBW & FNBW (波束寬)',
    15: 'Pattern: Principal Plane Pattern (3/4) - Example of Horn (喇叭實例)',
    16: 'Pattern: Some Examples of 3D Patterns (高方向性 3D 投影展示)',
    17: 'Pattern: Decibel Scale Rendering (分貝對數尺度與副瓣電平 SLL)',
    18: 'Pattern: Related Terminologies Summary (方向圖常用學術名詞)',
    19: 'Directivity: Definition of Directivity (方向性係數 D₀ 數學定義)',
    20: 'Directivity: Computational Example (1/2) - EX 4.1 各向同性',
    21: 'Directivity: Computational Example (2/2) - cos^n θ (高方向性)',
    22: 'Approach 1: Original Definition of Directivity (幾何立體角定義)',
    23: 'Directivity: Directivity Pattern (2/2) (方向性係數方向圖歸一)',
    24: 'Directivity: Maximum Directivity Expression (最大方向性代數根)',
    25: 'Directivity: Why This Definition? (空間能量集中度物理含義)',
    26: 'Beam Area: Definition of Beam Solid Angle (波束立體角 ΩA 定義)',
    27: 'Beam Efficiency: Definition of Main & Stray Beam (波束效率)',
    28: 'Beam Area and Directivity (1/2) - Formula Derivation (幾何互比)',
    29: 'Beam Area and Directivity (2/2) - Approximate Formula (Kraus近似)',
    30: 'Radiation Efficiency: Loss vs. Radiation Resistance (效率本質)',
    31: 'Radiation Efficiency: Mathematical Properties (效率傳輸損耗)',
    32: 'Gain: The Revision of Directivity (增益：方向性與效率修正)',
    33: 'Effective Aperture: Definition of Receiving Area (等效接收面積)',
    34: 'Aperture Efficiency: Physical vs. Effective Aperture (孔徑效率)',
    35: 'Realized Gain: Source-to-Antenna Mismatching (實現增益與失配)',
    36: 'Friis Transmission Formula (1/4) - Derivation (傳輸公式推導)',
    37: 'Friis Transmission Formula (2/4) - Free Space Path Loss (自由衰減)',
    38: 'Friis Transmission Formula (3/4) - Polarization Loss Factor (PLF)',
    39: 'Friis Transmission Formula (4/4) - Impedance Mismatch Factor',
    40: 'Contents | 4.2 Link Budget (鏈路預算大綱)',
    41: 'Objective of Link Budget Calculation (鏈路預算目的與裕度)',
    42: 'Power in Log Scale: dB & dBm (對數功率尺度換算本質)',
    43: 'Path Loss Estimation: Convenient Log Formula (路徑損耗對數估算)',
    44: 'Link Budget Calculation (1/3) - AP-to-Client Scenario (基地台場景)',
    45: 'Link Budget Calculation (2/3) - AP-to-Client Budget (下行預算)',
    46: 'Link Budget Calculation (3/3) - Client-to-AP Budget (上行預算)',
    47: 'Calculation of the Required TX Power (最小發射功率逆向反算)',
    48: 'A Closer Look to the Receiver Structure (接收機各級級聯功率電平)',
    49: 'Contents | 4.3 Performance Limits (性能極限與小天線大綱)',
    50: 'Performance Limits: Electrically Small Antennas (電小天線定義)',
    51: 'Maximum Dimension & Chu-Harrington Limit (Q 值極限天花板)',
    52: 'WLAN Notebook Antenna Example (筆記型電腦天線工業佈局)',
    53: 'Dual-Band Planar Monopole Antenna Example (雙頻單極結構拆解)',
    54: 'WLAN Laptop Computer Antenna Example (筆電轉軸內藏天線工程)',
    55: 'Dual-Band Flat-Plate Antenna Layout (雙頻平板多層基板走線)',
    56: 'Dual-Band Monopole Antenna Physical Tuning (實體阻抗微調)',
    57: 'Dual-Band Branched Monopole Antenna Topology (分支單極天線總結)',
    58: 'Contents | 4.4 How Do We Obtain Radiation (如何計算輻射大綱)',
    59: 'Procedure for Finding the Radiation Pattern (電流到遠場經典三步)',
    60: 'Relating current I(r\') with E and H (1/2) - Vector Potential A',
    61: 'Relating current I(r\') with E and H (2/2) - Infinitesimal Dipole',
    62: 'The Power Density Sav from E and H (坡印廷能流密度與有功功率)',
    63: 'Turning Sav into Radiation Intensity U (能流向輻射強度 U 的球轉換)',
    64: 'Total Radiated Power Pr by Area Integration (總輻射功率球面積分)'
};

const SECTION_MAP_L4 = [
    { id: 1, name: "4.1 極化物理與方向圖幾何", start: 1, end: 15, file: "Antenna_Study_L4_Sec1.html" },
    { id: 2, name: "4.1 方向性係數與效率本質", start: 16, end: 35, file: "Antenna_Study_L4_Sec2.html" },
    { id: 3, name: "4.2 Friis 方程式與鏈路預算", start: 36, end: 48, file: "Antenna_Study_L4_Sec3.html" },
    { id: 4, name: "4.3 電小天線與雙頻實務", start: 49, end: 57, file: "Antenna_Study_L4_Sec4.html" },
    { id: 5, name: "4.4 遠場麥克斯韋輻射推導", start: 58, end: 64, file: "Antenna_Study_L4_Sec5.html" }
];

// 邏輯頁面轉實體 DOM 卡片頁面的路由轉換函數 - 徹底消除空白頁
function getRealPageIdL4(pageNum) {
    // Sec 1 (1 ~ 15)
    if (pageNum >= 1 && pageNum <= 3) return 1;
    if (pageNum >= 4 && pageNum <= 6) return 4;
    if (pageNum === 7 || pageNum === 8) return pageNum;
    if (pageNum >= 9 && pageNum <= 11) return 9;
    if (pageNum === 12 || pageNum === 13) return 12;
    if (pageNum === 14 || pageNum === 15) return 14;
    
    // Sec 2 (16 ~ 35)
    if (pageNum >= 16 && pageNum <= 18) return 16;
    if (pageNum >= 19 && pageNum <= 25) return 19;
    if (pageNum >= 26 && pageNum <= 31) return 26;
    if (pageNum >= 32 && pageNum <= 35) return 32;
    
    // Sec 3 (36 ~ 48)
    if (pageNum >= 36 && pageNum <= 39) return 36;
    if (pageNum >= 40 && pageNum <= 48) return 40;
    
    // Sec 4 (49 ~ 57)
    if (pageNum >= 49 && pageNum <= 51) return 49;
    if (pageNum === 52 || pageNum === 53) return 52;
    if (pageNum >= 54 && pageNum <= 57) return 54;
    
    // Sec 5 (58 ~ 64)
    if (pageNum === 58 || pageNum === 59) return 58;
    if (pageNum === 60 || pageNum === 61) return 60;
    if (pageNum === 62 || pageNum === 63) return 62;
    if (pageNum === 64) return 64;
    
    return pageNum;
}

// 動態渲染側邊欄選單
function renderSidebarL4(currentSectionId, currentPageNum) {
    const UNLOCKED_PAGE_LIMIT = 64; 
    const unlockedEl = document.getElementById("unlocked-count");
    if (unlockedEl) {
        unlockedEl.innerText = `${UNLOCKED_PAGE_LIMIT} / 64 頁`;
    }
    const progressFillEl = document.getElementById("progress-fill");
    if (progressFillEl) {
        progressFillEl.style.width = `${(UNLOCKED_PAGE_LIMIT / 64 * 100).toFixed(2)}%`;
    }

    const container = document.getElementById("pageListContainer");
    if (!container) return;
    container.innerHTML = "";
    
    // 章節下拉選單 - Premium 設計
    const navHeader = document.querySelector(".sidebar-header");
    if (navHeader && !document.getElementById("sectionSelectorL4")) {
        const selectDiv = document.createElement("div");
        selectDiv.style.width = "90%";
        selectDiv.style.margin = "10px auto 5px auto";
        selectDiv.style.fontFamily = "var(--font-inter)";
        
        let selectHtml = `<select id="sectionSelectorL4" style="width:100%; background:rgba(255,255,255,0.05); color:white; border:1px solid rgba(255,255,255,0.15); border-radius:6px; padding:6px 10px; font-size:0.75rem; font-weight:600; outline:none; cursor:pointer;">`;
        SECTION_MAP_L4.forEach(sec => {
            const selected = sec.id === currentSectionId ? "selected" : "";
            selectHtml += `<option value="${sec.id}" ${selected} style="background:#0f172a; color:white;">${sec.name}</option>`;
        });
        selectHtml += `</select>`;
        selectDiv.innerHTML = selectHtml;
        navHeader.parentNode.insertBefore(selectDiv, navHeader.nextSibling);
        
        document.getElementById("sectionSelectorL4").onchange = function(e) {
            const secId = parseInt(e.target.value);
            const targetSec = SECTION_MAP_L4.find(s => s.id === secId);
            if (targetSec) {
                window.location.href = targetSec.file;
            }
        };
    }

    // 精選練習題解題手冊按鈕 - Premium 漸變霓虹設計 (對接 L4 Questions)
    if (navHeader && !document.getElementById("questionsButtonL4")) {
        const qDiv = document.createElement("div");
        qDiv.id = "questionsButtonL4";
        qDiv.style.width = "90%";
        qDiv.style.margin = "5px auto 12px auto";
        qDiv.style.fontFamily = "var(--font-main)";
        
        qDiv.innerHTML = `
            <a href="Antenna_Study_L4_Questions.html" target="_blank" style="display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; background: linear-gradient(135deg, rgba(0, 242, 254, 0.12) 0%, rgba(177, 99, 255, 0.12) 100%); color: var(--color-primary, #00f2fe); border: 1px solid rgba(0, 242, 254, 0.28); border-radius: 6px; padding: 7px 10px; font-size: 0.72rem; font-weight: 700; text-decoration: none; transition: all 0.3s ease; text-align: center; box-shadow: 0 0 12px rgba(0, 242, 254, 0.05);">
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
        
        const selector = document.getElementById("sectionSelectorL4");
        if (selector && selector.parentNode) {
            selector.parentNode.parentNode.insertBefore(qDiv, selector.parentNode.nextSibling);
        }
    }

    // 渲染頁面項目
    for(let i = 1; i <= 64; i++) {
        let title = landmarksL4[i] || `第 ${i} 頁：天線輻射研討`;
        let isUnlocked = (i <= UNLOCKED_PAGE_LIMIT);
        let li = document.createElement("li");
        li.id = `menu-${i}`;
        
        if (isUnlocked) {
            li.className = "page-item unlocked";
            if (i === currentPageNum) {
                li.className += " active";
            }
            li.onclick = () => loadPageL4(i);
            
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
            li.onclick = () => showLockedMessageL4(i, title);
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

// 跨網頁與本地路由
function loadPageL4(pageNum) {
    const targetSec = SECTION_MAP_L4.find(s => pageNum >= s.start && pageNum <= s.end);
    if (!targetSec) return;
    
    if (targetSec.id === CURRENT_SECTION_ID) {
        // 本地切換
        document.querySelectorAll('.page-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelectorAll('.page-content-card').forEach(card => {
            card.classList.remove('active');
        });
        
        const basePageNum = getRealPageIdL4(pageNum);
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
            console.log("L4 Switched locally to page " + pageNum + " (DOM page-" + basePageNum + ")");
            
            // 如果此頁面有動態初始化函數，在 100ms 後呼叫
            const initFunc = window["initPageL4_" + basePageNum];
            if (typeof initFunc === 'function') {
                setTimeout(initFunc, 100);
            }
        }
    } else {
        // 跨 Section 跳轉
        window.location.href = targetSec.file + "?page=" + pageNum;
    }
}

function showLockedMessageL4(pageNum, pageTitle) {
    const toast = document.getElementById('lockToast');
    if (!toast) return;
    const toastTitle = document.getElementById('toastTitle');
    const toastSub = document.getElementById('toastSub');
    
    toastTitle.innerText = `第 ${pageNum} 頁尚未解鎖 🔒`;
    toastSub.innerText = `請在對話中輸入：「我們來討論 L4 第 ${pageNum} 頁 (${pageTitle})」以解鎖深度導讀！`;
    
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
    
    const currentSec = SECTION_MAP_L4.find(s => s.id === CURRENT_SECTION_ID);
    if (initialPage < currentSec.start || initialPage > currentSec.end) {
        initialPage = DEFAULT_PAGE;
    }
    
    renderSidebarL4(CURRENT_SECTION_ID, initialPage);
    loadPageL4(initialPage);
});
