const DESTINATIONS_API_BASE = "https://travel-website-api.sean-ai-0857.workers.dev";

const DEFAULT_DESTINATIONS = [
  {
    id: "kyoto",
    region: "japan",
    regionLabel: "日本關西",
    location: "日本・京都 & 嵐山",
    title: "京都古都楓紅慢旅",
    seasons: ["春", "秋", "冬"],
    seasonText: "春櫻 / 秋楓推薦",
    duration: "建議 5–6 天",
    flightTime: "約 2 小時 45 分（直飛關西）",
    climate: "春秋 12–22°C 舒爽宜人",
    pace: "靜謐慢活 · 文化茶道",
    baseDailyPerPerson: 9500,
    flightPerPerson: 14500,
    priceLabel: "NT$ 48,500 起",
    image: "images/hero-kyoto.jpg",
    tags: ["古寺茶道", "溫泉旅宿", "京懷石"],
    description:
      "避開白天觀光人潮，清晨漫步嵐山竹林與東山石板小徑，入住百年町家改建的精品旅宿，在茶香與紅葉間感受千年古都的靜謐。",
    itinerary: [
      "Day 1：抵達關西機場 → 專車入住京都東山町家 → 鴨川畔迎賓晚餐",
      "Day 2：清晨限定清水寺與二三年坂散步 → 宇治百年茶屋私房品茗",
      "Day 3：嵐山竹林晨光 → 保津川遊船 → 嵐山溫泉懷石料理",
      "Day 4：南禪寺水路閣與哲學之道 → 祇園藝伎文化導覽",
      "Day 5：錦市場在地晨食 → 自由探索選物店 → 滿載而歸"
    ]
  },
  {
    id: "santorini",
    region: "europe",
    regionLabel: "歐洲經典",
    location: "希臘・聖托里尼 Oia",
    title: "愛琴海藍白懸崖夕陽",
    seasons: ["春", "夏", "秋"],
    seasonText: "5–10 月最佳",
    duration: "建議 7–9 天",
    flightTime: "約 15 小時（含轉機）",
    climate: "地中海型氣候 · 晴朗乾燥",
    pace: "浪漫度假 · 放空看海",
    baseDailyPerPerson: 13500,
    flightPerPerson: 36000,
    priceLabel: "NT$ 98,000 起",
    image: "images/dest-santorini.jpg",
    tags: ["洞穴海景房", "夕陽帆船", "火山酒莊"],
    description:
      "入住伊亞懸崖上的純白洞穴套房，推開窗即是湛藍愛琴海。安排私人雙體帆船出海、火山岩酒莊品酒，把世界最美的日落收進眼底。",
    itinerary: [
      "Day 1–2：雅典衛城古蹟巡禮 → 內陸航班直飛聖托里尼",
      "Day 3：入住 Oia 懸崖無邊際泳池套房 → 自由漫步藍頂教堂巷弄",
      "Day 4：半日雙體帆船出海（紅沙灘、火山溫泉、船上現烤海鮮）",
      "Day 5：百年火山酒莊品酒 → 費拉至伊亞海岸線景觀健行",
      "Day 6–7：愛琴海慢活早餐 → 返回雅典採購返程"
    ]
  },
  {
    id: "swiss",
    region: "europe",
    regionLabel: "歐洲經典",
    location: "瑞士・格林德瓦 & 少女峰",
    title: "阿爾卑斯翠湖與雪峰之夏",
    seasons: ["春", "夏", "秋", "冬"],
    seasonText: "四季皆宜",
    duration: "建議 7–10 天",
    flightTime: "約 14 小時（含轉機）",
    climate: "高山涼爽 · 日夜溫差大",
    pace: "戶外健行 · 景觀列車",
    baseDailyPerPerson: 15000,
    flightPerPerson: 38000,
    priceLabel: "NT$ 112,000 起",
    image: "images/dest-swiss.jpg",
    tags: ["景觀火車", "高山湖健行", "山谷木屋"],
    description:
      "搭乘瑞士全景觀列車穿梭於雪白冰川與翡翠湖泊之間，入住格林德瓦艾格峰正對面的景觀木屋，以最從容的步伐走進明信片般的仙境。",
    itinerary: [
      "Day 1–2：蘇黎世抵達 → 搭黃金列車前往琉森湖畔漫步",
      "Day 3：前進格林德瓦 → 搭艾格快線直上少女峰歐洲之巔",
      "Day 4：First 山區懸崖步道 → 巴克普高山湖野餐健行",
      "Day 5：布里恩茨湖蒸汽船 → 龍疆秘境小鎮攝影",
      "Day 6–7：策馬特馬特洪峰日出 → 冰河列車返回蘇黎世"
    ]
  },
  {
    id: "taiwan",
    region: "taiwan",
    regionLabel: "台灣秘境",
    location: "台灣・九份山城 & 東北角",
    title: "東北角晨霧與山海慢旅",
    seasons: ["春", "夏", "秋", "冬"],
    seasonText: "全年週末首選",
    duration: "建議 2–3 天",
    flightTime: "台北出發約 55 分鐘車程",
    climate: "山海微涼 · 晨霧夢幻",
    pace: "週末輕旅 · 攝影茶席",
    baseDailyPerPerson: 5200,
    flightPerPerson: 0,
    priceLabel: "NT$ 10,800 起",
    image: "images/dest-taiwan.jpg",
    tags: ["山海民宿", "茶樓夕陽", "秘境步道"],
    description:
      "不需要請長假也能徹底放鬆。傍晚在九份老茶樓遠眺基隆嶼燈火，隔日清晨走訪鼻頭角稜線與陰陽海，重新愛上台灣山海交會的溫度。",
    itinerary: [
      "Day 1：水湳洞十三層遺址 → 金瓜石祈堂老街 → 入住九份海景民宿",
      "Day 1 晚：避開人潮的夜九份燈籠散步 → 景觀茶樓品高山烏龍",
      "Day 2：清晨山城晨霧攝影 → 鼻頭角稜線步道 → 東北角現撈海鮮",
      "Day 3：正濱漁港與和平島地質公園 → 悠閒返程"
    ]
  }
];

let DESTINATIONS = JSON.parse(localStorage.getItem("wanderlust_destinations") || "null") || DEFAULT_DESTINATIONS;
let savedIds = JSON.parse(localStorage.getItem("wanderlust_saved") || "[]");
let compareIds = [];
let currentRegion = "all";
let currentSeason = "all";
let currentKeyword = "";
let activeModalId = null;

const grid = document.getElementById("destinationsGrid");
const emptyState = document.getElementById("emptyState");
const savedCountEl = document.getElementById("savedCount");
const toastEl = document.getElementById("toast");

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toastEl.classList.add("hidden"), 2600);
}

// 主題切換
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("wanderlust_theme", theme);
  document.getElementById("themeIcon").textContent = theme === "dark" ? "☀️" : "🌙";
}

applyTheme(localStorage.getItem("wanderlust_theme") || "light");

document.getElementById("themeToggleBtn").addEventListener("click", () => {
  const next = (document.documentElement.getAttribute("data-theme") || "light") === "dark" ? "light" : "dark";
  applyTheme(next);
  showToast(next === "dark" ? "已切換至夜間深色模式" : "已切換至日間淺色模式");
});

window.addEventListener("scroll", () => {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
  document.getElementById("scrollProgress").style.width = `${pct}%`;
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

// 讀取 URL 篩選參數（從主頁搜尋列跳轉過來）
function applyUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get("q");
  const region = params.get("region");
  const season = params.get("season");
  if (q) {
    currentKeyword = q;
    document.getElementById("searchKeyword").value = q;
  }
  if (region) {
    currentRegion = region;
    document.getElementById("searchRegion").value = region;
    document.querySelectorAll("#filterTabs .tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.region === region);
    });
  }
  if (season) {
    currentSeason = season;
    document.getElementById("searchSeason").value = season;
  }
}

function updateSavedUI() {
  localStorage.setItem("wanderlust_saved", JSON.stringify(savedIds));
  savedCountEl.textContent = savedIds.length;
  renderDestinations();
  renderSavedDrawer();
}

function toggleSave(id) {
  const dest = DESTINATIONS.find((d) => d.id === id);
  if (!dest) return;
  if (savedIds.includes(id)) {
    savedIds = savedIds.filter((item) => item !== id);
    showToast(`已將「${dest.title}」移出收藏`);
  } else {
    savedIds.push(id);
    showToast(`已收藏「${dest.title}」`);
  }
  updateSavedUI();
  if (activeModalId === id) {
    document.getElementById("modalSaveBtn").textContent = savedIds.includes(id)
      ? "♥ 已加入收藏"
      : "♡ 加入收藏";
  }
}

function toggleCompare(id) {
  const dest = DESTINATIONS.find((d) => d.id === id);
  if (!dest) return;
  if (compareIds.includes(id)) {
    compareIds = compareIds.filter((item) => item !== id);
  } else {
    if (compareIds.length >= 3) {
      showToast("最多可同時比較 3 個目的地");
      return;
    }
    compareIds.push(id);
  }
  renderDestinations();
  updateCompareDock();
}

function updateCompareDock() {
  const dock = document.getElementById("compareDock");
  const namesEl = document.getElementById("compareDockNames");
  if (compareIds.length === 0) {
    dock.classList.add("hidden");
    return;
  }
  dock.classList.remove("hidden");
  const names = compareIds
    .map((id) => DESTINATIONS.find((d) => d.id === id)?.location.split("・")[1] || id)
    .join(" vs ");
  namesEl.textContent = `已選 ${compareIds.length} 個：${names}`;
}

function openCompareModal() {
  if (compareIds.length < 2) {
    showToast("請至少勾選 2 個目的地來進行比較");
    return;
  }
  const items = compareIds.map((id) => DESTINATIONS.find((d) => d.id === id)).filter(Boolean);
  const wrap = document.getElementById("compareTableWrap");
  wrap.innerHTML = `
    <table class="compare-table">
      <thead>
        <tr>
          <th>比較項目</th>
          ${items
            .map(
              (d) => `
            <td>
              <div class="compare-head-card">
                <img src="${escapeHTML(d.image)}" alt="${escapeHTML(d.title)}" />
                <strong>${escapeHTML(d.title)}</strong>
                <div class="muted" style="font-size:0.8rem;">${escapeHTML(d.location)}</div>
              </div>
            </td>
          `
            )
            .join("")}
        </tr>
      </thead>
      <tbody>
        <tr><th>參考起價</th>${items.map((d) => `<td><strong>${escapeHTML(d.priceLabel)}</strong> / 人</td>`).join("")}</tr>
        <tr><th>建議天數</th>${items.map((d) => `<td>${escapeHTML(d.duration)}</td>`).join("")}</tr>
        <tr><th>最佳季節</th>${items.map((d) => `<td>${escapeHTML(d.seasonText)}</td>`).join("")}</tr>
        <tr><th>交通飛航</th>${items.map((d) => `<td>${escapeHTML(d.flightTime || "依行程安排")}</td>`).join("")}</tr>
        <tr><th>氣候特色</th>${items.map((d) => `<td>${escapeHTML(d.climate || "四季皆宜")}</td>`).join("")}</tr>
        <tr><th>旅遊節奏</th>${items.map((d) => `<td>${escapeHTML(d.pace || "深度慢旅")}</td>`).join("")}</tr>
        <tr><th>亮點標籤</th>${items
          .map((d) => `<td>${(d.tags || []).map((t) => `<span class="tag">#${escapeHTML(t)}</span>`).join(" ")}</td>`)
          .join("")}</tr>
      </tbody>
    </table>
  `;
  document.getElementById("compareModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function renderDestinations() {
  const kw = currentKeyword.trim().toLowerCase();
  const filtered = DESTINATIONS.filter((d) => {
    const matchRegion = currentRegion === "all" || d.region === currentRegion;
    const matchSeason = currentSeason === "all" || (d.seasons || []).includes(currentSeason);
    const matchKeyword =
      !kw ||
      d.title.toLowerCase().includes(kw) ||
      d.location.toLowerCase().includes(kw) ||
      d.description.toLowerCase().includes(kw) ||
      (d.tags || []).some((t) => t.toLowerCase().includes(kw));
    return matchRegion && matchSeason && matchKeyword;
  });

  document.getElementById("destCountHeading").textContent = `精選路線（共 ${filtered.length} 個目的地）`;
  grid.innerHTML = "";
  emptyState.classList.toggle("hidden", filtered.length > 0);

  filtered.forEach((d) => {
    const isSaved = savedIds.includes(d.id);
    const isCompared = compareIds.includes(d.id);
    const card = document.createElement("article");
    card.className = "dest-card";
    card.innerHTML = `
      <div class="card-media">
        <img src="${escapeHTML(d.image)}" alt="${escapeHTML(d.title)}" loading="lazy" />
        <span class="pill">${escapeHTML(d.regionLabel)} · ${escapeHTML(d.seasonText)}</span>
        <button class="fav-btn ${isSaved ? "saved" : ""}" data-save="${escapeHTML(d.id)}" aria-label="收藏行程">
          ${isSaved ? "♥" : "♡"}
        </button>
      </div>
      <div class="card-body">
        <div class="card-meta">
          <span>${escapeHTML(d.location)}</span>
          <span>${escapeHTML(d.duration)}</span>
        </div>
        <h3>${escapeHTML(d.title)}</h3>
        <p class="card-desc">${escapeHTML(d.description)}</p>
        <div class="card-tags">
          ${(d.tags || []).map((t) => `<span class="tag">#${escapeHTML(t)}</span>`).join("")}
        </div>
        <div class="card-footer">
          <div class="card-price">
            <strong>${escapeHTML(d.priceLabel)}</strong>
            <span> / 人</span>
          </div>
          <div class="card-actions-inline">
            <button type="button" class="compare-toggle-btn ${isCompared ? "active" : ""}" data-compare="${escapeHTML(d.id)}">
              ${isCompared ? "✓ 已比較" : "⚖ 比較"}
            </button>
            <button class="btn-outline btn-sm" data-detail="${escapeHTML(d.id)}">查看行程 →</button>
          </div>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function openModal(id) {
  const d = DESTINATIONS.find((item) => item.id === id);
  if (!d) return;
  activeModalId = id;
  document.getElementById("modalImg").src = d.image;
  document.getElementById("modalImg").alt = d.title;
  document.getElementById("modalBadge").textContent = `${d.regionLabel} · ${d.duration}`;
  document.getElementById("modalLocation").textContent = d.location;
  document.getElementById("modalTitle").textContent = d.title;
  document.getElementById("modalPrice").textContent = d.priceLabel;
  document.getElementById("modalDesc").textContent = d.description;
  document.getElementById("modalItinerary").innerHTML = (d.itinerary || [])
    .map((step) => `<li>${escapeHTML(step)}</li>`)
    .join("");
  document.getElementById("modalSaveBtn").textContent = savedIds.includes(id)
    ? "♥ 已加入收藏"
    : "♡ 加入收藏";
  document.getElementById("detailModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("detailModal").classList.add("hidden");
  document.body.style.overflow = "";
}

function closeCompareModal() {
  document.getElementById("compareModal").classList.add("hidden");
  document.body.style.overflow = "";
}

function renderSavedDrawer() {
  const listEl = document.getElementById("savedList");
  if (savedIds.length === 0) {
    listEl.innerHTML = `<p class="muted">目前尚未收藏任何行程，點擊卡片右上角的 ♡ 即可加入口袋名單！</p>`;
    return;
  }
  listEl.innerHTML = savedIds
    .map((id) => {
      const d = DESTINATIONS.find((item) => item.id === id);
      if (!d) return "";
      return `
        <div class="saved-item">
          <img src="${escapeHTML(d.image)}" alt="${escapeHTML(d.title)}" />
          <div class="saved-item-info">
            <strong>${escapeHTML(d.title)}</strong>
            <span>${escapeHTML(d.location)} · ${escapeHTML(d.priceLabel)}</span>
          </div>
          <button class="remove-saved" data-remove-saved="${escapeHTML(d.id)}">移除</button>
        </div>
      `;
    })
    .join("");
}

async function loadDestinationsFromCloud() {
  try {
    const res = await fetch(`${DESTINATIONS_API_BASE}/api/destinations`, { method: "GET" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data.ok && Array.isArray(data.destinations) && data.destinations.length > 0) {
      DESTINATIONS = data.destinations;
      localStorage.setItem("wanderlust_destinations", JSON.stringify(DESTINATIONS));
      renderDestinations();
      renderSavedDrawer();
    }
  } catch (err) {
    console.warn("無法從雲端載入精選目的地，改用本機快取：", err);
  }
}

// 事件監聽
document.getElementById("filterTabs").addEventListener("click", (e) => {
  const btn = e.target.closest(".tab");
  if (!btn) return;
  document.querySelectorAll("#filterTabs .tab").forEach((t) => t.classList.remove("active"));
  btn.classList.add("active");
  currentRegion = btn.dataset.region;
  document.getElementById("searchRegion").value = currentRegion;
  renderDestinations();
});

document.getElementById("destSearchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  currentKeyword = document.getElementById("searchKeyword").value;
  currentRegion = document.getElementById("searchRegion").value;
  currentSeason = document.getElementById("searchSeason").value;
  document.querySelectorAll("#filterTabs .tab").forEach((t) => {
    t.classList.toggle("active", t.dataset.region === currentRegion);
  });
  renderDestinations();
});

grid.addEventListener("click", (e) => {
  const saveBtn = e.target.closest("[data-save]");
  if (saveBtn) {
    toggleSave(saveBtn.dataset.save);
    return;
  }
  const cmpBtn = e.target.closest("[data-compare]");
  if (cmpBtn) {
    toggleCompare(cmpBtn.dataset.compare);
    return;
  }
  const detailBtn = e.target.closest("[data-detail]");
  if (detailBtn) {
    openModal(detailBtn.dataset.detail);
  }
});

document.getElementById("closeModalBtn").addEventListener("click", closeModal);
document.getElementById("detailModal").addEventListener("click", (e) => {
  if (e.target.id === "detailModal") closeModal();
});
document.getElementById("modalSaveBtn").addEventListener("click", () => {
  if (activeModalId) toggleSave(activeModalId);
});
document.getElementById("modalBuilderBtn").addEventListener("click", () => {
  if (activeModalId) {
    window.location.href = `index.html?dest=${encodeURIComponent(activeModalId)}#itinerary-builder`;
  }
});
document.getElementById("modalPlanBtn").addEventListener("click", () => {
  if (activeModalId) {
    window.location.href = `index.html?dest=${encodeURIComponent(activeModalId)}#planner`;
  }
});

document.getElementById("clearCompareBtn").addEventListener("click", () => {
  compareIds = [];
  renderDestinations();
  updateCompareDock();
});
document.getElementById("openCompareModalBtn").addEventListener("click", openCompareModal);
document.getElementById("closeCompareModalBtn").addEventListener("click", closeCompareModal);
document.getElementById("compareModal").addEventListener("click", (e) => {
  if (e.target.id === "compareModal") closeCompareModal();
});

document.getElementById("openSavedBtn").addEventListener("click", () => {
  document.getElementById("savedDrawer").classList.remove("hidden");
});
document.getElementById("closeDrawerBtn").addEventListener("click", () => {
  document.getElementById("savedDrawer").classList.add("hidden");
});
document.getElementById("savedDrawer").addEventListener("click", (e) => {
  if (e.target.id === "savedDrawer") {
    document.getElementById("savedDrawer").classList.add("hidden");
  }
  const rm = e.target.closest("[data-remove-saved]");
  if (rm) toggleSave(rm.dataset.removeSaved);
});

// 初始化
applyUrlParams();
updateSavedUI();
loadDestinationsFromCloud();
