// 天線研讀系統 L2 共享 JavaScript 核心路由與選單控制
const landmarksL2 = {1: 'Lecture 2: Circuit Parameters', 2: '課程大綱', 3: 'Section 2.1: Transmission Line Theory', 4: '3D-Type Transmission Lines', 5: '平面傳輸線：微帶線與共面波導', 6: '高頻傳輸線分佈參數電路描述', 7: '集中參數假設在高頻下的失效', 8: '分佈參數網絡：單位電感與電容', 9: '微元等效電路與 KVL/KCL 方程', 10: '高頻電報方程 (Telegrapher’s Eq)', 11: '達朗貝爾波動方程式與相位速度', 12: '入射波 (Incident) 與反射波 (Reflected)', 13: '低頻近似與電氣尺寸 (Electrical Size)', 14: '特徵阻抗 (Characteristic Impedance)', 15: '2.2 頻域分析 (Frequency-Domain)', 18: '弦波行波與相量域 (Phasor Domain)', 19: '頻域電報方程與複傳播常數', 21: '反射係數 (Reflection Coefficient)', 22: '輸入阻抗 (Input Impedance) 變換', 23: '負載端反射係數與阻抗關係式', 25: '電壓源終端戴維寧等效與電壓分配', 26: '阻抗變換公式與特殊極限情況', 27: '無損傳輸線上的平均功率流', 28: '入射功率與反射功率分配關係', 29: '反射損耗 (Return Loss) 與插損', 30: '工作帶寬評估：RL > 10dB 標準', 31: '輸入阻抗的五種實務特殊場景', 32: '終端短路 (Short) 傳輸線阻抗行為', 33: '終端開路 (Open) 傳輸線阻抗行為', 34: '終端匹配 (Match) 傳輸線阻抗行為', 35: '半波長變換器 (Half-Wave TL)', 36: '四分之一波長阻抗變換器', 37: '電壓駐波 (Standing Wave) 物理現象', 39: '一般負載下的廣義駐波振幅特徵', 40: '電壓駐波比 (VSWR) 定義與計算', 41: '駐波比 VSWR 與反射損耗對照表', 42: '2.3 史密斯圓圖 (Smith Chart) 靈魂', 43: 'Z 複數平面與 Γ 複數平面對照映射', 44: 'Γ 平面上的旋轉：朝波源前進', 45: 'Γ 平面複數阻抗標記實務演練', 47: 'Γ 平面上電壓波與電流波振幅讀取', 48: '利用 Γ 平面找尋最大/最小電壓位置', 49: '實務量測儀器：開槽線 (Slotted Line)', 50: '利用開槽線量測未知天線阻抗步驟', 53: '為什麼需要史密斯圓圖？', 54: 'Z 平面共形映射到 Γ 平面的數學本質', 55: '歸一化阻抗 (Normalized Impedance)', 58: '等電阻圓 (Constant r Circle) 繪製', 59: '等電抗圓 (Constant x Circle) 繪製', 60: '史密斯圓圖實務讀數與反射係數轉換', 62: '導納圓圖：四分之一波長的旋轉', 63: '圓圖三大 Landmark 點：短/開/匹配', 64: 'EX 2.2 阻抗求解：問題定義與動態傳輸線 (1/4)', 65: 'EX 2.2 阻抗求解：歸一化與負載定位 (2/4)', 66: 'EX 2.2 阻抗求解：阻抗沿傳輸線旋轉 (3/4)', 67: 'EX 2.2 阻抗求解：輸入阻抗與導納直讀 (4/4)', 68: '史密斯圓圖之設計與分析強大特色', 69: '天線串聯傳輸線在圓圖上的繞行軌跡', 70: '天線串聯電感在等電阻圓的順時針軌跡', 71: '天線串聯電容在等電阻圓的逆時針軌跡', 72: '阻抗串聯多元件綜合求解 (EX 2.3 問題定義)', 73: 'EX 2.3 步驟 1 & 2：傳輸線同心圓旋轉軌跡', 74: 'EX 2.3 步驟 3：串聯電容等電阻圓平移與終值', 75: '串聯 RL 網絡複數阻抗之頻率掃描軌跡', 76: '串聯 RC 網絡複數阻抗之頻率掃描軌跡', 77: '並聯電路引進導納平面 (Y Chart) 的必要性', 78: '史密斯圓圖上阻抗到導納的對角投影直讀', 79: '導納引入：阻抗沿傳輸線旋轉四分之一波長之導體思維', 80: 'Z-Chart 至 Y-Chart 變換 (1)：等電阻圓與等電導圓之映射對偶', 81: 'Z-Chart 至 Y-Chart 變換 (2)：等電抗圓與等電納圓之映射對偶', 82: '標準阻抗-導納雙重圓圖 (Z-Y Combined Smith Chart) 架構', 83: '導納圓圖實戰讀數：自訂負載阻抗之對角投影快速求解', 84: '雙重圓圖綜合應用：自訂負載阻抗與特定長度傳輸線輸入導納', 85: '並聯元件設計軌跡 (1)：並聯電容在等電導圓之順時針旋轉', 86: '並聯元件設計軌跡 (2)：並聯電感在等電導圓之逆時針旋轉', 87: '四元件並串聯複合匹配網絡求解 (EX 2.4 問題定義)', 88: 'EX 2.4 步驟 1：匹配網絡中各無源元件之歸一化感抗與電納', 89: 'EX 2.4 步驟 2 & 3：負載定位與串聯電感 L1 阻抗點及導納投影', 90: 'EX 2.4 步驟 4：並聯電容 C1 調諧滑動軌跡與阻抗投影 z2', 91: 'EX 2.4 步驟 5：串聯電感 L2 調諧滑動軌跡與導納投影 y3', 92: 'EX 2.4 步驟 6：並聯電容 C2 調諧與最終輸入端阻抗 Zin 求解', 93: '並聯 RC 網絡之複數導納隨頻率變化軌跡與動態頻率掃描', 94: '並聯 RL 網絡之複數導納隨頻率變化軌跡與動態頻率掃描', 95: '有損傳輸線 (Lossy Transmission Lines) 章節導論', 96: '無損傳輸線兩大核心結論回顧 (阻抗變換與功率流)', 97: '從無損到有損：分佈電阻與電導之物理微元模型', 98: '極低頻率 (DC) 限制下之傳輸線行為與極限逼近', 99: '有損電報方程推導 (1)：KVL phasor 微元電路建模', 100: '有損電報方程推導 (2)：KCL phasor 微元電路建模', 101: '有損電報方程之複數解析解與傳播常數求解器', 102: '傳輸線兩大經典特例 (一)：無損極限與泰勒近似解', 103: '傳輸線兩大經典特例 (二)：高頻低損耗近似與電導阻損分拆', 104: '有損傳播行波與衰減站立波時域干涉物理意義', 105: '無損 vs 有損傳輸線終極對比 (複數雙曲正切阻抗螺旋演變)', 106: '有損輸入阻抗 (一)：線上反射係數與複數阻抗分佈', 107: '有損輸入阻抗 (二)：邊界條件與負載反射常理解析', 108: '有損輸入阻抗 (三)：雙曲正切阻抗變換公式與螺旋收斂', 109: '有損傳輸線時間平均功率 (一)：基本相量定義與複合功率流', 110: '有損傳輸線時間平均功率 (二)：插入損耗與分貝衰減計算', 111: '實用語音射頻同軸電纜隨頻率高頻衰減數據庫與選型掃描儀', 112: '三維導波結構電磁分析 (一)：單位長度幾何分佈 L\' 與 C\' 求解器', 113: '三維導波結構電磁分析 (二)：高頻趨膚深度與表面電阻 Rs 模擬器', 114: '常用高頻介質材料之電磁特徵與波長縮水天線尺寸對照盤', 115: '實用技術議題：同軸屏蔽接地 vs 雙導敞開 EM 干涉 field 仿真儀', 116: '常用標準型同軸電纜參數對照表與高頻分貝衰減估算盤', 117: '同軸電纜設計深度探討：30Ω 耐壓 vs 77Ω 低損耗黃金折衷規律', 118: '常見微波高頻同軸連接器（Type-N, TNC, APC-7, SMA）展示館', 119: '高頻平面傳輸構造（微帶線、槽線、共面波導、共面雙線）剖析儀', 120: '平面傳輸結構場洩漏輻射損耗與相鄰線路電磁串擾 (Crosstalk) 模擬器', 121: '微帶線有效介電常數與相速度/導波波長縮水規律與貼片天線饋電範例', 122: '微帶線精密經驗公式 (Experienced Formulation) 雙向電學求解器 (一)', 123: '微帶線精密經驗公式 (Experienced Formulation) 雙向電學求解器 (二)', 68: '史密斯圓圖之設計與分析強大特色', 69: '天線串聯傳輸線在圓圖上的軌跡', 70: '天線串聯電感/電容在圓圖上的動作', 72: '阻抗串聯電路圓圖綜合設計 (EX 2.3)', 75: '天線複數阻抗隨頻率變化的軌跡', 77: '並聯電路難題：引進導納圓圖 (Y Chart)', 79: 'Z 圓圖旋轉 180 度演變為導納圓圖', 80: '從 Z 圓圖至 Y 圓圖的等電導/電納映射', 82: '標準阻抗-導納圓圖 (Z-Y Smith Chart)', 83: 'Z-Y 圓圖並聯元件設計軌跡實務', 87: '並串聯射頻匹配網絡圓圖設計 (EX 2.4)', 93: '歸一化導納隨頻率變化的軌跡特徵', 95: '2.4 有損傳輸線 (Lossy TL)', 97: '有損線微元模型：導體損耗與介質損', 99: '有損電報方程相量表示與傳播常數', 102: '低損耗高頻近似 (Low Loss Approx)', 103: '導體損耗衰減與介質損耗衰減常數', 104: '有損線電壓相量波衰減物理意義', 105: '有損線 vs. 無損線完整參數對比表', 108: '暗損線輸入阻抗的雙曲正切 (tanh) 變換', 110: '有損線功率流衰減與插入損耗 (IL)', 111: '實務同軸線 (Coaxial Cable) 衰減指標', 112: '3D 傳輸線微波電磁結構參數對照', 113: '表面電阻 Rs 與趨膚效應 (Skin Effect)', 114: '常用介質材料介電常數與材料波長 $\\lambda_g$', 115: '雙線與同軸線的實務漏場 (Field Leakage)', 116: '射頻同軸線規格表 (RG-8A/213A/141A)', 117: '為什麼微波射頻界選用 50 歐姆作為標準？', 118: '射頻連接器 (SMA, N, TNC, APC-7) 特性', 119: 'PCB 平面微波結構：微帶線與共面波導', 120: '微帶線場外洩與鄰線串擾 (Crosstalk) 問題', 121: '微帶線有效介電常數 ($\\epsilon_{eff}$) 定義', 122: '微帶線特徵阻抗解析經驗公式 (w/h)', 123: '微帶線合成與物理寬度設計經驗公式', 124: '2.5 天線阻抗 (Antenna Impedance)', 125: '天線發發射模式等效電路與能量分配', 126: '輸入電阻的兩大去向：輻射與發熱', 127: '輻射電阻 ($R_r$) 數學定義與偶極天線計算', 128: '損耗電阻 ($R_L$)、趨膚效應與介質損耗', 129: '天線電抗 ($X_A$) 的能量儲存與共振物理', 130: '天線反射係數 $\\Gamma_L$ 與接受功率關係', 131: '天線反射損耗 Return Loss 對照表', 132: '接收天線等效電路與互易定理定理 (Reciprocity)'};

const SECTION_MAP = [
    { id: 1, name: "2.1 傳輸線理論", start: 1, end: 14, file: "Antenna_Study_L2_Sec1.html" },
    { id: 2, name: "2.2 頻域分析", start: 15, end: 41, file: "Antenna_Study_L2_Sec2.html" },
    { id: 3, name: "2.3 史密斯圓圖", start: 42, end: 94, file: "Antenna_Study_L2_Sec3.html" },
    { id: 4, name: "2.4 有損傳輸線", start: 95, end: 123, file: "Antenna_Study_L2_Sec4.html" },
    { id: 5, name: "2.5 天線阻抗", start: 124, end: 132, file: "Antenna_Study_L2_Sec5.html" }
];

// 動態渲染側邊欄選單
function renderSidebar(currentSectionId, currentPageNum) {
    // Dynamically update unlocked count and progress fill across all partition files
    const UNLOCKED_PAGE_LIMIT = 132;
    const unlockedEl = document.getElementById("unlocked-count");
    if (unlockedEl) {
        unlockedEl.innerText = `${UNLOCKED_PAGE_LIMIT} / 132 頁`;
    }
    const progressFillEl = document.getElementById("progress-fill");
    if (progressFillEl) {
        progressFillEl.style.width = `${(UNLOCKED_PAGE_LIMIT / 132 * 100).toFixed(2)}%`;
    }

    const container = document.getElementById("pageListContainer");
    if (!container) return;
    container.innerHTML = "";
    
    // 加載章節切換下拉選單 (Chapter Selection Dropdown) - 極具質感的 premium 設計
    const navHeader = document.querySelector(".sidebar-header");
    if (navHeader && !document.getElementById("sectionSelector")) {
        const selectDiv = document.createElement("div");
        selectDiv.style.width = "90%";
        selectDiv.style.margin = "10px auto 5px auto";
        selectDiv.style.fontFamily = "var(--font-inter)";
        
        let selectHtml = `<select id="sectionSelector" style="width:100%; background:rgba(255,255,255,0.05); color:white; border:1px solid rgba(255,255,255,0.15); border-radius:6px; padding:6px 10px; font-size:0.75rem; font-weight:600; outline:none; cursor:pointer;">`;
        SECTION_MAP.forEach(sec => {
            const selected = sec.id === currentSectionId ? "selected" : "";
            selectHtml += `<option value="${sec.id}" ${selected} style="background:#0f172a; color:white;">${sec.name}</option>`;
        });
        selectHtml += `</select>`;
        selectDiv.innerHTML = selectHtml;
        navHeader.parentNode.insertBefore(selectDiv, navHeader.nextSibling);
        
        document.getElementById("sectionSelector").onchange = function(e) {
            const secId = parseInt(e.target.value);
            const targetSec = SECTION_MAP.find(s => s.id === secId);
            if (targetSec) {
                window.location.href = targetSec.file;
            }
        };
    }

    // 渲染頁面項目
    for(let i = 1; i <= 132; i++) {
        let title = landmarksL2[i] || `第 ${i} 頁：電路參數研討`;
        let isUnlocked = (i <= 132);
        let li = document.createElement("li");
        li.id = `menu-${i}`;
        
        if (isUnlocked) {
            li.className = "page-item unlocked";
            if (i === currentPageNum) {
                li.className += " active";
            }
            li.onclick = () => loadPage(i);
            
            let metaText = "已解鎖";
            if (i === 50) {
                metaText = "研讀中";
            } else if (i === currentPageNum) {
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
            li.onclick = () => showLockedMessageL2(i, title);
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
function loadPage(pageNum) {
    const targetSec = SECTION_MAP.find(s => pageNum >= s.start && pageNum <= s.end);
    if (!targetSec) return;
    
    if (targetSec.id === CURRENT_SECTION_ID) {
        // 本地切換
        document.querySelectorAll('.page-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelectorAll('.page-content-card').forEach(card => {
            card.classList.remove('active');
        });
        
        const clickedMenu = document.getElementById(`menu-${pageNum}`);
        const targetContent = document.getElementById(`page-${pageNum}`);
        
        if (clickedMenu && targetContent) {
            clickedMenu.classList.add('active');
            targetContent.classList.add('active');
            
            // Typeset LaTeX
            if (window.MathJax) {
                if (window.MathJax.typesetPromise) {
                    window.MathJax.typesetPromise([targetContent]);
                } else if (window.MathJax.typeset) {
                    window.MathJax.typeset([targetContent]);
                }
            }
            
            // 更新 URL 參數而不重新整理
            history.pushState(null, null, "?page=" + pageNum);
            
            // 捲動至頂部
            window.scrollTo({ top: 0, behavior: 'smooth' });
            console.log("Switched locally to page " + pageNum);
            
            // 如果此頁面有動態畫布初始化，在 100ms 後呼叫以確保 DOM 已就緒
            const initFunc = window["initPage" + pageNum];
            if (typeof initFunc === 'function') {
                setTimeout(initFunc, 100);
            }
        }
    } else {
        // 跨 Section 跳轉
        window.location.href = targetSec.file + "?page=" + pageNum;
    }
}

function showLockedMessageL2(pageNum, pageTitle) {
    const toast = document.getElementById('lockToast');
    const toastTitle = document.getElementById('toastTitle');
    const toastSub = document.getElementById('toastSub');
    if (!toast) return;
    
    toastTitle.innerText = `第 ${pageNum} 頁尚未解鎖 🔒`;
    toastSub.innerText = `請在對話中輸入：「我們來討論 L2 第 ${pageNum} 頁 (${pageTitle})」以解鎖深度導讀！`;
    
    toast.classList.add('show');
    
    // Auto hide
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

// 統一初始化
window.addEventListener("DOMContentLoaded", function() {
    const params = new URLSearchParams(window.location.search);
    let pageParam = params.get('page');
    let initialPage = pageParam ? parseInt(pageParam) : DEFAULT_PAGE;
    
    const currentSec = SECTION_MAP.find(s => s.id === CURRENT_SECTION_ID);
    if (initialPage < currentSec.start || initialPage > currentSec.end) {
        initialPage = DEFAULT_PAGE;
    }
    
    renderSidebar(CURRENT_SECTION_ID, initialPage);
    loadPage(initialPage);
});
