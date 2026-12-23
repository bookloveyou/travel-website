const DESTINATIONS = [
  {
    id: "kyoto",
    region: "japan",
    regionLabel: "日本關西",
    location: "日本・京都 & 嵐山",
    title: "京都古都楓紅慢旅",
    seasons: ["春", "秋", "冬"],
    seasonText: "春櫻 / 秋楓推薦",
    duration: "建議 5–6 天",
    baseDailyPerPerson: 9500,
    flightPerPerson: 14500,
    priceLabel: "NT$ 48,500 起",
    image: "images/hero-kyoto.svg",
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
    baseDailyPerPerson: 13500,
    flightPerPerson: 36000,
    priceLabel: "NT$ 98,000 起",
    image: "images/dest-santorini.svg",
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
    baseDailyPerPerson: 15000,
    flightPerPerson: 38000,
    priceLabel: "NT$ 112,000 起",
    image: "images/dest-swiss.svg",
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
    baseDailyPerPerson: 5200,
    flightPerPerson: 0,
    priceLabel: "NT$ 10,800 起",
    image: "images/dest-taiwan.svg",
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

const TIER_CONFIG = {
  standard: {
    label: "精選設計旅宿",
    multiplier: 0.85,
    perks: [
      "高評價設計旅宿與特色精品飯店",
      "精選在地交通票券與景點快速通關",
      "專屬中文行程手冊與即時線上管家"
    ]
  },
  boutique: {
    label: "五星精品度假",
    multiplier: 1.0,
    perks: [
      "嚴選五星景觀飯店／百年町家套房",
      "機場專車接送＋1 次在地特色私房餐飲",
      "1 對 1 行程規劃師全程彈性調整"
    ]
  },
  luxury: {
    label: "頂級私人秘境",
    multiplier: 1.45,
    perks: [
      "頂級奢華度假村／私人泳池景觀套房",
      "全程專車司導＋米其林或私人主廚饗宴",
      "客製化專屬包船、私密導覽與禮賓服務"
    ]
  }
};

let currentRegion = "all";
let currentSeason = "all";
let currentKeyword = "";
let currentTier = "boutique";
let activeModalId = null;
let savedIds = JSON.parse(localStorage.getItem("wanderlust_saved") || "[]");

const grid = document.getElementById("destinationsGrid");
const emptyState = document.getElementById("emptyState");
const savedCountEl = document.getElementById("savedCount");
const toastEl = document.getElementById("toast");

function formatTWD(amount) {
  const rounded = Math.round(amount / 100) * 100;
  return "NT$ " + rounded.toLocaleString("en-US");
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toastEl.classList.add("hidden"), 2600);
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

function renderDestinations() {
  const kw = currentKeyword.trim().toLowerCase();
  const filtered = DESTINATIONS.filter((d) => {
    const matchRegion = currentRegion === "all" || d.region === currentRegion;
    const matchSeason = currentSeason === "all" || d.seasons.includes(currentSeason);
    const matchKeyword =
      !kw ||
      d.title.toLowerCase().includes(kw) ||
      d.location.toLowerCase().includes(kw) ||
      d.description.toLowerCase().includes(kw) ||
      d.tags.some((t) => t.toLowerCase().includes(kw));
    return matchRegion && matchSeason && matchKeyword;
  });

  grid.innerHTML = "";
  emptyState.classList.toggle("hidden", filtered.length > 0);

  filtered.forEach((d) => {
    const isSaved = savedIds.includes(d.id);
    const card = document.createElement("article");
    card.className = "dest-card";
    card.innerHTML = `
      <div class="card-media">
        <img src="${d.image}" alt="${d.title}" loading="lazy" />
        <span class="pill">${d.regionLabel} · ${d.seasonText}</span>
        <button class="fav-btn ${isSaved ? "saved" : ""}" data-save="${d.id}" aria-label="收藏行程">
          ${isSaved ? "♥" : "♡"}
        </button>
      </div>
      <div class="card-body">
        <div class="card-meta">
          <span>${d.location}</span>
          <span>${d.duration}</span>
        </div>
        <h3>${d.title}</h3>
        <p class="card-desc">${d.description}</p>
        <div class="card-tags">
          ${d.tags.map((t) => `<span class="tag">#${t}</span>`).join("")}
        </div>
        <div class="card-footer">
          <div class="card-price">
            <strong>${d.priceLabel}</strong>
            <span> / 人</span>
          </div>
          <button class="btn-outline btn-sm" data-detail="${d.id}">查看行程 →</button>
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
  document.getElementById("modalItinerary").innerHTML = d.itinerary
    .map((step) => `<li>${step}</li>`)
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
          <img src="${d.image}" alt="${d.title}" />
          <div class="saved-item-info">
            <strong>${d.title}</strong>
            <span>${d.location} · ${d.priceLabel}</span>
          </div>
          <button class="remove-saved" data-remove-saved="${d.id}">移除</button>
        </div>
      `;
    })
    .join("");
}

function updatePlanner() {
  const destId = document.getElementById("planDest").value;
  const days = Number(document.getElementById("planDays").value);
  const guests = Number(document.getElementById("planGuests").value);
  const dest = DESTINATIONS.find((d) => d.id === destId) || DESTINATIONS[0];
  const tier = TIER_CONFIG[currentTier];

  document.getElementById("planDaysValue").textContent = `${days} 天`;
  document.getElementById("planGuestsValue").textContent = `${guests} 位旅人`;
  document.getElementById("planSummaryTag").textContent = tier.label;
  document.getElementById("planSummaryTitle").textContent = `${dest.location.split("・")[0]}・${dest.title}`;
  document.getElementById("planSummaryMeta").textContent = `${days} 天 ${Math.max(1, days - 1)} 夜 · ${guests} 位旅人`;

  const perPerson = dest.flightPerPerson + dest.baseDailyPerPerson * days * tier.multiplier;
  const total = perPerson * guests;

  document.getElementById("planTotalPrice").textContent = formatTWD(total);
  document.getElementById("planPerPerson").textContent = `平均每人約 ${formatTWD(perPerson)}`;
  document.getElementById("planHighlights").innerHTML = tier.perks
    .map((p) => `<li>${p}</li>`)
    .join("");
}

// Event Listeners
window.addEventListener("scroll", () => {
  document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 36);
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

document.getElementById("filterTabs").addEventListener("click", (e) => {
  const btn = e.target.closest(".tab");
  if (!btn) return;
  document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
  btn.classList.add("active");
  currentRegion = btn.dataset.region;
  document.getElementById("searchRegion").value = currentRegion;
  renderDestinations();
});

document.getElementById("heroSearchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  currentKeyword = document.getElementById("searchKeyword").value;
  currentRegion = document.getElementById("searchRegion").value;
  currentSeason = document.getElementById("searchSeason").value;

  document.querySelectorAll(".tab").forEach((t) => {
    t.classList.toggle("active", t.dataset.region === currentRegion);
  });
  renderDestinations();
  document.getElementById("destinations").scrollIntoView({ behavior: "smooth" });
});

grid.addEventListener("click", (e) => {
  const saveBtn = e.target.closest("[data-save]");
  if (saveBtn) {
    toggleSave(saveBtn.dataset.save);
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

document.getElementById("modalPlanBtn").addEventListener("click", () => {
  if (activeModalId) {
    document.getElementById("planDest").value = activeModalId;
    updatePlanner();
    closeModal();
    document.getElementById("planner").scrollIntoView({ behavior: "smooth" });
  }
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

["planDest", "planDays", "planGuests"].forEach((id) => {
  document.getElementById(id).addEventListener("input", updatePlanner);
});

document.getElementById("tierSelector").addEventListener("click", (e) => {
  const btn = e.target.closest(".tier-btn");
  if (!btn) return;
  document.querySelectorAll(".tier-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  currentTier = btn.dataset.tier;
  updatePlanner();
});

document.getElementById("applyPlanToContactBtn").addEventListener("click", () => {
  const title = document.getElementById("planSummaryTitle").textContent;
  const meta = document.getElementById("planSummaryMeta").textContent;
  const tag = document.getElementById("planSummaryTag").textContent;
  const total = document.getElementById("planTotalPrice").textContent;

  document.getElementById("userDest").value = title;
  document.getElementById("userNote").value = `透過預算規劃器帶入：${meta}｜${tag}｜預估預算 ${total}`;
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  showToast("已將行程預算方案帶入諮詢表單！");
});

document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("userName").value.trim();
  showToast(`感謝 ${name}！我們已收到您的旅遊諮詢，將於 24 小時內與您聯繫。`);
  e.target.reset();
});

// Init
updateSavedUI();
updatePlanner();
