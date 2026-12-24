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

const QUIZ_QUESTIONS = [
  {
    q: "推開旅宿窗簾的那一刻，你最想看見什麼風景？",
    options: [
      { icon: "🍁", title: "薄霧中的古寺與紅葉庭院", sub: "靜謐古雅、充滿茶香與歷史感", target: "kyoto" },
      { icon: "🌊", title: "一望無際的湛藍海景與白牆", sub: "陽光、泳池與海風交織的度假氛圍", target: "santorini" },
      { icon: "🏔️", title: "壯麗雪峰與翠綠高山草地", sub: "大口呼吸阿爾卑斯的純淨空氣", target: "swiss" },
      { icon: "🏮", title: "山城燈火與太平洋交會的晨霧", sub: "近距離就能逃離日常的山海療癒", target: "taiwan" }
    ]
  },
  {
    q: "你心目中理想的旅行節奏是哪一種？",
    options: [
      { icon: "🍵", title: "清晨散步、午後品茶的慢活文化", sub: "細細品味職人手作與在地美學", target: "kyoto" },
      { icon: "⛵", title: "睡到自然醒、出海看夕陽小酌", sub: "徹底放空，把時間浪費在美好上", target: "santorini" },
      { icon: "🥾", title: "搭景觀火車、走進山林秘境健行", sub: "用雙腳收集世界級的自然大景", target: "swiss" },
      { icon: "📸", title: "說走就走的 2–3 天質感輕旅行", sub: "不用請長假也能拍出大片與吃美食", target: "taiwan" }
    ]
  },
  {
    q: "這趟旅程你最想收藏的回憶體驗是？",
    options: [
      { icon: "♨️", title: "入住百年町家與溫泉懷石料理", sub: "身心都獲得沉澱的東方雅致", target: "kyoto" },
      { icon: "🍷", title: "雙體帆船日落與火山酒莊微醺", sub: "極致浪漫的夢幻海島時刻", target: "santorini" },
      { icon: "🚂", title: "冰河列車窗景與高山湖畔野餐", sub: "彷彿走進明信片的仙境日常", target: "swiss" },
      { icon: "🫖", title: "夜訪無人的老街茶樓與稜線日出", sub: "重新發現身邊最迷人的秘境", target: "taiwan" }
    ]
  },
  {
    q: "這次預計安排的假期長度大概是？",
    options: [
      { icon: "🗓️", title: "5–6 天剛好的亞洲深度遊", sub: "飛航輕鬆、行程豐富不累人", target: "kyoto" },
      { icon: "✈️", title: "7–9 天夢幻歐洲海島長假", sub: "專程為一場世界級夕陽出發", target: "santorini" },
      { icon: "🎒", title: "7–10 天壯遊阿爾卑斯山脈", sub: "一次把雪山、湖泊與小鎮收齊", target: "swiss" },
      { icon: "🚗", title: "2–3 天週末小旅行", sub: "隨時出發、零時差輕鬆充電", target: "taiwan" }
    ]
  }
];

const QUIZ_PERSONAS = {
  kyoto: {
    persona: "靜謐美學收藏家",
    desc: "你懂得欣賞時間沉澱下來的美。比起喧囂打卡，你更渴望在清晨無人的石板路、百年茶屋與溫泉熱氣中，找回內心的平靜節奏。"
  },
  santorini: {
    persona: "愛琴海逐日浪漫派",
    desc: "你是天生的生活享受家！陽光、海浪、微醺美酒與無邊際泳池最能為你充電，聖托里尼的純白懸崖與橘紅落日完全為你而生。"
  },
  swiss: {
    persona: "阿爾卑斯山系探險家",
    desc: "遼闊的山谷、清澈高山湖與景觀列車最能點燃你的靈魂。你熱愛大自然帶來的震撼感，嚮往在純淨空氣中大步探索世界。"
  },
  taiwan: {
    persona: "島嶼晨霧漫遊者",
    desc: "你擅長在日常裡發現不凡的風景！不需要繁瑣轉機，一場結合山海步道、老街茶香與海景民宿的東北角慢旅，就能讓你徹底煥然一新。"
  }
};

const DEFAULT_STORIES = [
  {
    id: "st-1",
    dest: "kyoto",
    author: "林怡君",
    trip: "京都 6 日楓紅慢旅",
    stars: 5,
    quote: "「京都行程幫我們避開了清水寺人潮，清晨六點的嵐山竹林與懷石晚餐是這趟最難忘的回憶。」",
    likes: 28
  },
  {
    id: "st-2",
    dest: "swiss",
    author: "陳柏宇",
    trip: "瑞士阿爾卑斯 8 日",
    stars: 5,
    quote: "「瑞士火車通行證與少女峰山腳木屋銜接得天衣無縫，每天拉開窗簾就是雪山與草地，完全不想回家。」",
    likes: 34
  },
  {
    id: "st-3",
    dest: "taiwan",
    author: "張雅婷",
    trip: "九份東北角 3 日秘境",
    stars: 5,
    quote: "「原來台灣東北角也能玩得這麼有質感！傍晚在九份茶樓看海景、隔天走鼻頭角稜線步道，節奏剛剛好。」",
    likes: 19
  }
];

const PACKING_TEMPLATES = {
  kyoto: {
    "證件與財務": ["護照（效期 6 個月以上）", "日幣現金與海外回饋信用卡", "ICOCA / Suica 交通卡（手機綁定）", "日本 eSIM / 漫遊開通"],
    "衣物與穿搭": ["好走的散步鞋（石板路必備）", "洋蔥式薄外套與圍巾", "摺疊晴雨傘", "穿脫方便的襪子（參觀古寺需脫鞋）"],
    "電子與攝影": ["行動電源與充電線", "相機與備用記憶卡", "輕便腳架（拍晨霧與楓紅）"],
    "在地必備小物": ["零錢收納袋", "保濕護唇膏與護手霜", "摺疊購物袋"]
  },
  santorini: {
    "證件與財務": ["護照與申根旅遊保險證明", "歐元現金與雙幣信用卡", "國際駕照（若需租車）", "歐洲跨國上網 eSIM"],
    "衣物與穿搭": ["純白／亮色系度假洋裝與襯衫", "泳衣與防曬罩衫（帆船必備）", "防滑好走的涼鞋／平底鞋", "墨鏡與寬沿遮陽帽"],
    "電子與攝影": ["歐規雙圓孔轉接頭", "手機防水袋（出海適用）", "高係數海洋友善防曬乳"],
    "在地必備小物": ["暈船藥（雙體帆船備用）", "薄針織外套（海風微涼）", "保濕曬後蘆薈膠"]
  },
  swiss: {
    "證件與財務": ["護照與瑞士半價卡 / Pass QR Code", "信用卡（瑞士幾乎全無現金）", "歐洲上網卡"],
    "衣物與穿搭": ["防風防水衝鋒外套", "保暖中層刷毛衣（上少女峰必備）", "防滑健行鞋與羊毛襪", "抗 UV 太陽眼鏡（防雪地反光）"],
    "電子與攝影": ["瑞士三孔專用轉接頭", "行動電源（低溫耗電較快）", "廣角鏡頭與拭鏡布"],
    "在地必備小物": ["保溫水壺（瑞士山泉水可直接飲用）", "輕量登山健行背包", "防曬乳與護唇膏"]
  },
  taiwan: {
    "證件與財務": ["身分證與健保卡", "悠遊卡與少量現金（茶樓小吃）", "民宿訂房確認資訊"],
    "衣物與穿搭": ["防風薄外套（山城海風較強）", "止滑運動鞋（鼻頭角步道必備）", "輕便雨具／摺疊傘"],
    "電子與攝影": ["相機與行動電源", "備用電池"],
    "在地必備小物": ["防蚊液與防曬乳", "環保水壺", "小毛巾"]
  }
};

// =========================================================
// 全域狀態
// =========================================================
let currentRegion = "all";
let currentSeason = "all";
let currentKeyword = "";
let currentTier = "boutique";
let activeModalId = null;
let savedIds = JSON.parse(localStorage.getItem("wanderlust_saved") || "[]");
let compareIds = [];
let activeMapId = null;
let activeMapRegion = "all";
let mapScale = 1;

// 清晰版世界地圖 (1000x590) 精準像素座標對照表
const DESTINATION_MAP_XY = {
  // 台灣
  taiwan: [821, 246],
  sunmoonlake: [817, 253],
  taroko: [821, 253],
  alishan: [816, 258],
  // 日本
  hokkaido: [860, 183],
  tokyo: [856, 211],
  mtfuji: [852, 213],
  kanazawa: [849, 207],
  kyoto: [844, 218],
  okinawa: [831, 238],
  // 歐洲
  iceland: [415, 118],
  paris: [458, 173],
  swiss: [476, 180],
  prague: [492, 169],
  hallstatt: [492, 179],
  amalfi: [495, 202],
  santorini: [522, 218],
  // 世界精選
  banff: [162, 152],
  bali: [813, 379],
  queenstown: [934, 492],
};

function getMapXY(dest, idx) {
  // 1. 優先讀取 Cloudflare D1 雲端資料庫儲存的地圖座標 (mapX, mapY)
  if (dest.mapX !== null && dest.mapX !== undefined && dest.mapY !== null && dest.mapY !== undefined) {
    return { x: Number(dest.mapX), y: Number(dest.mapY) };
  }
  // 2. 次優先：若資料庫有 GPS 經緯度 (lat, lng)，自動投影換算
  if (dest.lat !== null && dest.lat !== undefined && dest.lng !== null && dest.lng !== undefined) {
    const x = Math.min(970, Math.max(30, Math.round(((Number(dest.lng) + 180) / 360) * 930 + 35)));
    const y = Math.min(560, Math.max(30, Math.round(((90 - Number(dest.lat)) / 180) * 510 + 35)));
    return { x, y };
  }
  // 3. 本地預設校準表與區域 fallback
  const exact = DESTINATION_MAP_XY[dest.id];
  if (exact) return { x: exact[0], y: exact[1] };

  const regionFallback = {
    japan: [850, 210],
    europe: [485, 182],
    taiwan: [818, 252],
    other: [760, 320],
  };
  const base = regionFallback[dest.region] || [520, 240];
  const jitterX = ((idx % 5) - 2) * 14;
  const jitterY = ((idx % 3) - 1) * 12;
  return { x: base[0] + jitterX, y: base[1] + jitterY };
}

function getShortLabel(dest) {
  const parts = String(dest.location || dest.title).split("・");
  const raw = (parts[1] || parts[0] || dest.title).split("&")[0].trim();
  return raw.length > 8 ? raw.slice(0, 8) : raw;
}

// Quiz State
let quizStep = 0;
let quizAnswers = [];

// Builder State
let activeBuilderDest = "kyoto";
let customBuilders = JSON.parse(localStorage.getItem("wanderlust_builders") || "{}");
let draggedIndex = null;

// Packing State
let activePackingDest = "kyoto";
let packingState = JSON.parse(localStorage.getItem("wanderlust_packing") || "{}");

// DOM Elements
const grid = document.getElementById("destinationsGrid");
const emptyState = document.getElementById("emptyState");
const savedCountEl = document.getElementById("savedCount");
const toastEl = document.getElementById("toast");

// =========================================================
// 工具函式
// =========================================================
function formatTWD(amount) {
  const rounded = Math.round(amount / 100) * 100;
  return "NT$ " + rounded.toLocaleString("en-US");
}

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
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toastEl.classList.add("hidden"), 2600);
}

// =========================================================
// 主題切換（深色 / 淺色）與視覺動畫
// =========================================================
function initTheme() {
  const savedTheme = localStorage.getItem("wanderlust_theme") || "light";
  applyTheme(savedTheme);
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("wanderlust_theme", theme);
  document.getElementById("themeIcon").textContent = theme === "dark" ? "☀️" : "🌙";
}

document.getElementById("themeToggleBtn").addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "dark" ? "light" : "dark";
  applyTheme(next);
  showToast(next === "dark" ? "已切換至夜間深色模式" : "已切換至日間淺色模式");
});

function initScrollEffects() {
  const progressEl = document.getElementById("scrollProgress");
  const heroBg = document.getElementById("heroParallax");

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    document.getElementById("navbar").classList.toggle("scrolled", y > 36);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
    progressEl.style.width = `${pct}%`;

    if (heroBg && y < window.innerHeight) {
      heroBg.style.transform = `translateY(${y * 0.22}px)`;
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

// =========================================================
// 1. 互動式探索地圖（初始保持乾淨，點擊景點後顯示出發地、目的地與紅色航線）
// =========================================================
function buildDynamicMap() {
  const pinsLayer = document.getElementById("mapPinsLayer");
  const routesLayer = document.getElementById("mapRoutesLayer");
  const quickBar = document.getElementById("mapQuickBar");
  const heading = document.getElementById("mapHeading");
  if (!pinsLayer || !routesLayer || !quickBar) return;

  const visibleDests =
    activeMapRegion === "all"
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.region === activeMapRegion);

  if (heading) {
    heading.textContent = `互動式探索地圖（共 ${visibleDests.length} 個雲端景點）`;
  }

  // 若目前選中的景點不在篩選清單內，清除選取恢復乾淨地圖
  if (activeMapId && !visibleDests.some((d) => d.id === activeMapId)) {
    activeMapId = null;
  }

  // 動態產生下方快速導覽按鈕
  quickBar.innerHTML = "";
  visibleDests.forEach((d) => {
    const isActive = d.id === activeMapId;
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `map-chip ${isActive ? "active" : ""}`;
    chip.dataset.mapId = d.id;
    chip.textContent = `📍 ${getShortLabel(d)}`;
    quickBar.appendChild(chip);
  });

  renderSelectedMapRoute(activeMapId);
  renderMapInfo(activeMapId);
}

function renderSelectedMapRoute(id) {
  const pinsLayer = document.getElementById("mapPinsLayer");
  const routesLayer = document.getElementById("mapRoutesLayer");
  if (!pinsLayer || !routesLayer) return;

  routesLayer.innerHTML = "";
  pinsLayer.innerHTML = "";

  if (!id) return;

  const idx = DESTINATIONS.findIndex((item) => item.id === id);
  if (idx < 0) return;
  const d = DESTINATIONS[idx];
  const { x, y } = getMapXY(d, idx);

  // 台灣出發基準點 (819, 250)
  const originX = 819;
  const originY = 250;
  const svgNS = "http://www.w3.org/2000/svg";

  // 1. 紅色動態虛線航線（樣式不變）
  const midX = Math.round((originX + x) / 2);
  const dist = Math.hypot(x - originX, y - originY);
  const curveLift = Math.min(110, Math.max(22, dist * 0.25));
  const midY = Math.max(18, Math.round(Math.min(originY, y) - curveLift));

  const path = document.createElementNS(svgNS, "path");
  path.setAttribute("id", `route-${d.id}`);
  path.setAttribute("class", "flight-route active");
  path.setAttribute("fill", "none");
  path.setAttribute("stroke", "#ff1f1f");
  path.setAttribute("stroke-width", "3.4");
  path.setAttribute("stroke-dasharray", "6 6");
  path.setAttribute("d", `M${originX},${originY} Q${midX},${midY} ${x},${y}`);
  routesLayer.appendChild(path);

  // 2. 出發地圓圈圈（台灣，湖水綠 #1f7a8c）
  const originGroup = document.createElementNS(svgNS, "g");
  originGroup.setAttribute("class", "map-pin active");
  originGroup.setAttribute("transform", `translate(${originX}, ${originY})`);

  const originPulse = document.createElementNS(svgNS, "circle");
  originPulse.setAttribute("class", "pin-pulse");
  originPulse.setAttribute("r", "14");
  originPulse.setAttribute("fill", "#1f7a8c");
  originPulse.setAttribute("opacity", "0.32");

  const originCore = document.createElementNS(svgNS, "circle");
  originCore.setAttribute("class", "pin-core");
  originCore.setAttribute("r", "6");
  originCore.setAttribute("fill", "#1f7a8c");
  originCore.setAttribute("stroke", "#ffffff");
  originCore.setAttribute("stroke-width", "2.2");
  originCore.setAttribute("filter", "url(#glow)");

  const originLabel = document.createElementNS(svgNS, "text");
  originLabel.setAttribute("y", "22");
  originLabel.setAttribute("text-anchor", "middle");
  originLabel.setAttribute("class", "pin-label");
  originLabel.textContent = "出發・台灣";

  originGroup.appendChild(originPulse);
  originGroup.appendChild(originCore);
  originGroup.appendChild(originLabel);
  pinsLayer.appendChild(originGroup);

  // 3. 目的地圓圈圈（珊瑚紅 #d9483b）
  const destGroup = document.createElementNS(svgNS, "g");
  destGroup.setAttribute("class", "map-pin active");
  destGroup.setAttribute("data-map-id", d.id);
  destGroup.setAttribute("transform", `translate(${x}, ${y})`);

  const destPulse = document.createElementNS(svgNS, "circle");
  destPulse.setAttribute("class", "pin-pulse");
  destPulse.setAttribute("r", "17");
  destPulse.setAttribute("fill", "#d9483b");
  destPulse.setAttribute("opacity", "0.32");

  const destCore = document.createElementNS(svgNS, "circle");
  destCore.setAttribute("class", "pin-core");
  destCore.setAttribute("r", "7.5");
  destCore.setAttribute("fill", "#d9483b");
  destCore.setAttribute("stroke", "#ffffff");
  destCore.setAttribute("stroke-width", "2.2");
  destCore.setAttribute("filter", "url(#glow)");

  const destLabel = document.createElementNS(svgNS, "text");
  destLabel.setAttribute("y", y < 60 ? "22" : "-13");
  destLabel.setAttribute("text-anchor", "middle");
  destLabel.setAttribute("class", "pin-label");
  destLabel.textContent = getShortLabel(d);

  destGroup.appendChild(destPulse);
  destGroup.appendChild(destCore);
  destGroup.appendChild(destLabel);
  pinsLayer.appendChild(destGroup);
}

function renderMapInfo(id) {
  activeMapId = id;
  document.querySelectorAll(".map-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.mapId === id);
  });

  renderSelectedMapRoute(id);

  const card = document.getElementById("mapInfoCard");
  if (!card) return;

  if (!id) {
    card.innerHTML = `
      <div style="display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; padding: 2rem 1rem; height:100%;">
        <div style="font-size:2.4rem; margin-bottom:0.75rem;">🧭</div>
        <h3>點選下方景點開始探索</h3>
        <p class="muted" style="font-size:0.92rem; margin:0.5rem 0 1.25rem;">
          點擊地圖下方任一景點按鈕，地圖將立刻標記<strong>出發地（台灣）</strong>與<strong>目的地</strong>，並自動聚焦放大顯示專屬紅色航線與行程資訊！
        </p>
        <a href="destinations.html" class="btn-outline btn-sm">瀏覽全部精選目的地 →</a>
      </div>
    `;
    return;
  }

  const d = DESTINATIONS.find((item) => item.id === id);
  if (!d) return;

  card.innerHTML = `
    <div>
      <img class="map-info-thumb" src="${escapeHTML(d.image)}" alt="${escapeHTML(d.title)}" />
      <div style="margin-top: 1rem;">
        <span class="pill">${escapeHTML(d.regionLabel)} · ${escapeHTML(d.seasonText)}</span>
        <h3 style="margin-top: 0.6rem;">${escapeHTML(d.title)}</h3>
        <p class="muted" style="font-size: 0.9rem; margin: 0.4rem 0 0;">${escapeHTML(d.description)}</p>
      </div>
      <div class="map-meta-grid">
        <div class="map-meta-item">
          <small>交通 / 飛航時間</small>
          <strong>${escapeHTML(d.flightTime || "依行程安排")}</strong>
        </div>
        <div class="map-meta-item">
          <small>氣候與節奏</small>
          <strong>${escapeHTML(d.pace || "深度慢旅")}</strong>
        </div>
        <div class="map-meta-item">
          <small>建議天數</small>
          <strong>${escapeHTML(d.duration)}</strong>
        </div>
        <div class="map-meta-item">
          <small>參考起價</small>
          <strong>${escapeHTML(d.priceLabel)}</strong>
        </div>
      </div>
    </div>
    <div class="map-info-actions">
      <button type="button" class="btn-primary btn-sm" data-map-detail="${escapeHTML(d.id)}">查看詳細行程</button>
      <button type="button" class="btn-outline btn-sm" data-map-builder="${escapeHTML(d.id)}">帶入拖曳排程</button>
      <button type="button" class="btn-outline btn-sm" data-map-packing="${escapeHTML(d.id)}">查看打包清單</button>
    </div>
  `;
}

function updateMapZoom(originXPercent = null, originYPercent = null) {
  const svg = document.querySelector(".world-svg");
  if (!svg) return;
  if (originXPercent !== null && originYPercent !== null) {
    svg.style.transformOrigin = `${originXPercent}% ${originYPercent}%`;
  }
  svg.style.transform = `scale(${mapScale})`;
  svg.classList.toggle("zoomed", mapScale > 1.05);
}

function focusZoomOnDest(id) {
  const idx = DESTINATIONS.findIndex((d) => d.id === id);
  if (idx < 0) return;
  const { x, y } = getMapXY(DESTINATIONS[idx], idx);
  const ox = Math.min(92, Math.max(8, (x / 1000) * 100));
  const oy = Math.min(92, Math.max(8, (y / 590) * 100));
  mapScale = Math.max(1.65, mapScale);
  updateMapZoom(ox, oy);
}

document.getElementById("mapPinsLayer")?.addEventListener("click", (e) => {
  const pin = e.target.closest(".map-pin");
  if (!pin) return;
  e.stopPropagation();
  const id = pin.dataset.mapId;
  renderMapInfo(id);
  focusZoomOnDest(id);
});

document.getElementById("worldMapSvg")?.addEventListener("click", (e) => {
  if (e.target.closest(".map-pin")) return;
  const svg = e.currentTarget;
  const rect = svg.getBoundingClientRect();
  const ox = Math.min(95, Math.max(5, ((e.clientX - rect.left) / rect.width) * 100));
  const oy = Math.min(95, Math.max(5, ((e.clientY - rect.top) / rect.height) * 100));
  if (mapScale > 1.05) {
    mapScale = 1;
    updateMapZoom(50, 50);
  } else {
    mapScale = 1.65;
    updateMapZoom(ox, oy);
  }
});

document.getElementById("mapRegionTabs")?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-map-region]");
  if (!btn) return;
  document.querySelectorAll("#mapRegionTabs .tab").forEach((t) => t.classList.remove("active"));
  btn.classList.add("active");
  activeMapRegion = btn.dataset.mapRegion;
  mapScale = 1;
  updateMapZoom(50, 50);
  buildDynamicMap();
});

document.getElementById("mapQuickBar").addEventListener("click", (e) => {
  const chip = e.target.closest(".map-chip");
  if (chip) {
    renderMapInfo(chip.dataset.mapId);
    focusZoomOnDest(chip.dataset.mapId);
  }
});

document.getElementById("mapZoomIn").addEventListener("click", () => {
  mapScale = Math.min(2.4, Number((mapScale + 0.25).toFixed(2)));
  updateMapZoom();
});

document.getElementById("mapZoomOut").addEventListener("click", () => {
  mapScale = Math.max(1, Number((mapScale - 0.25).toFixed(2)));
  updateMapZoom();
});

document.getElementById("mapReset").addEventListener("click", () => {
  mapScale = 1;
  updateMapZoom(50, 50);
  renderMapInfo(null);
  showToast("已重設地圖視角");
});

document.getElementById("mapInfoCard").addEventListener("click", (e) => {
  const detailBtn = e.target.closest("[data-map-detail]");
  if (detailBtn) {
    openModal(detailBtn.dataset.mapDetail);
    return;
  }
  const builderBtn = e.target.closest("[data-map-builder]");
  if (builderBtn) {
    loadBuilderDest(builderBtn.dataset.mapBuilder);
    document.getElementById("itinerary-builder").scrollIntoView({ behavior: "smooth" });
    return;
  }
  const packingBtn = e.target.closest("[data-map-packing]");
  if (packingBtn) {
    activePackingDest = packingBtn.dataset.mapPacking;
    document.getElementById("packingDestSelect").value = activePackingDest;
    renderPacking();
    document.getElementById("packing").scrollIntoView({ behavior: "smooth" });
  }
});

// =========================================================
// 精選目的地卡片 + 收藏 + 並排比較
// =========================================================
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
                <img src="${d.image}" alt="${d.title}" />
                <strong>${d.title}</strong>
                <div class="muted" style="font-size:0.8rem;">${d.location}</div>
              </div>
            </td>
          `
            )
            .join("")}
        </tr>
      </thead>
      <tbody>
        <tr><th>參考起價</th>${items.map((d) => `<td><strong>${d.priceLabel}</strong> / 人</td>`).join("")}</tr>
        <tr><th>建議天數</th>${items.map((d) => `<td>${d.duration}</td>`).join("")}</tr>
        <tr><th>最佳季節</th>${items.map((d) => `<td>${d.seasonText}</td>`).join("")}</tr>
        <tr><th>交通飛航</th>${items.map((d) => `<td>${d.flightTime}</td>`).join("")}</tr>
        <tr><th>氣候特色</th>${items.map((d) => `<td>${d.climate}</td>`).join("")}</tr>
        <tr><th>旅遊節奏</th>${items.map((d) => `<td>${d.pace}</td>`).join("")}</tr>
        <tr><th>亮點標籤</th>${items
          .map((d) => `<td>${d.tags.map((t) => `<span class="tag">#${t}</span>`).join(" ")}</td>`)
          .join("")}</tr>
      </tbody>
    </table>
  `;
  document.getElementById("compareModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function renderDestinations() {
  const countBadge = document.getElementById("homeDestCountBadge");
  if (countBadge) countBadge.textContent = DESTINATIONS.length;
  if (!grid || !emptyState) return;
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
    const isCompared = compareIds.includes(d.id);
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
          <div class="card-actions-inline">
            <button type="button" class="compare-toggle-btn ${isCompared ? "active" : ""}" data-compare="${d.id}">
              ${isCompared ? "✓ 已比較" : "⚖ 比較"}
            </button>
            <button class="btn-outline btn-sm" data-detail="${d.id}">查看行程 →</button>
          </div>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// =========================================================
// 2. 旅遊人格與行程推薦測驗
// =========================================================
function renderQuiz() {
  const qView = document.getElementById("quizQuestionView");
  const rView = document.getElementById("quizResultView");
  const indicator = document.getElementById("quizStepIndicator");
  const progress = document.getElementById("quizProgressFill");

  if (quizStep >= QUIZ_QUESTIONS.length) {
    qView.classList.add("hidden");
    rView.classList.remove("hidden");
    indicator.textContent = "測驗完成 ✦";
    progress.style.width = "100%";

    const counts = { kyoto: 0, santorini: 0, swiss: 0, taiwan: 0 };
    quizAnswers.forEach((ans) => {
      if (counts[ans] !== undefined) counts[ans] += 1;
    });
    const winnerId = Object.keys(counts).reduce((a, b) => (counts[a] >= counts[b] ? a : b));
    const dest = DESTINATIONS.find((d) => d.id === winnerId) || DESTINATIONS[0];
    const persona = QUIZ_PERSONAS[winnerId];
    const matchPct = Math.min(99, 78 + counts[winnerId] * 5);

    rView.innerHTML = `
      <div class="quiz-result-grid">
        <img class="quiz-result-img" src="${dest.image}" alt="${dest.title}" />
        <div>
          <span class="match-badge">✦ 契合度 ${matchPct}% · 你的旅遊人格</span>
          <h3>「${persona.persona}」</h3>
          <p class="muted">${persona.desc}</p>
          <p style="margin: 0.9rem 0;"><strong>最推薦目的地：</strong>${dest.location} — ${dest.title}（${dest.priceLabel}）</p>
          <div class="map-info-actions">
            <button type="button" class="btn-primary btn-sm" id="quizApplyPlannerBtn" data-id="${dest.id}">帶入預算規劃器</button>
            <button type="button" class="btn-outline btn-sm" id="quizApplyBuilderBtn" data-id="${dest.id}">開始拖曳排程</button>
            <button type="button" class="btn-outline btn-sm" id="quizRetryBtn">↺ 重新測驗</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById("quizApplyPlannerBtn").addEventListener("click", (e) => {
      document.getElementById("planDest").value = e.target.dataset.id;
      updatePlanner();
      document.getElementById("planner").scrollIntoView({ behavior: "smooth" });
      showToast("已將推薦行程帶入預算規劃器！");
    });
    document.getElementById("quizApplyBuilderBtn").addEventListener("click", (e) => {
      loadBuilderDest(e.target.dataset.id);
      document.getElementById("itinerary-builder").scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("quizRetryBtn").addEventListener("click", resetQuiz);
    return;
  }

  qView.classList.remove("hidden");
  rView.classList.add("hidden");
  const current = QUIZ_QUESTIONS[quizStep];
  indicator.textContent = `第 ${quizStep + 1} / ${QUIZ_QUESTIONS.length} 題`;
  progress.style.width = `${((quizStep + 1) / QUIZ_QUESTIONS.length) * 100}%`;
  document.getElementById("quizQuestionText").textContent = current.q;
  document.getElementById("quizPrevBtn").disabled = quizStep === 0;

  const optsEl = document.getElementById("quizOptions");
  optsEl.innerHTML = current.options
    .map(
      (opt, idx) => `
      <button type="button" class="quiz-option-btn ${quizAnswers[quizStep] === opt.target ? "selected" : ""}" data-opt-target="${opt.target}" data-opt-idx="${idx}">
        <span class="quiz-option-icon">${opt.icon}</span>
        <div>
          <strong>${opt.title}</strong>
          <span>${opt.sub}</span>
        </div>
      </button>
    `
    )
    .join("");
}

function resetQuiz() {
  quizStep = 0;
  quizAnswers = [];
  renderQuiz();
}

document.getElementById("quizOptions").addEventListener("click", (e) => {
  const btn = e.target.closest(".quiz-option-btn");
  if (!btn) return;
  quizAnswers[quizStep] = btn.dataset.optTarget;
  quizStep += 1;
  renderQuiz();
});

document.getElementById("quizPrevBtn").addEventListener("click", () => {
  if (quizStep > 0) {
    quizStep -= 1;
    renderQuiz();
  }
});

document.getElementById("quizRestartInlineBtn").addEventListener("click", resetQuiz);

// =========================================================
// 3. 自由拖曳行程排程器
// =========================================================
function getDefaultBuilderItems(destId) {
  const d = DESTINATIONS.find((item) => item.id === destId) || DESTINATIONS[0];
  return d.itinerary.map((line, i) => {
    const parts = line.split("：");
    return {
      id: `${destId}-${i}-${Date.now()}`,
      day: parts[0] || `Day ${i + 1}`,
      title: parts[1] || line,
      tag: i === 0 ? "住宿體驗" : "景點探索",
      done: false
    };
  });
}

function getBuilderItems(destId) {
  if (!customBuilders[destId]) {
    customBuilders[destId] = getDefaultBuilderItems(destId);
    saveBuilders();
  }
  return customBuilders[destId];
}

function saveBuilders() {
  localStorage.setItem("wanderlust_builders", JSON.stringify(customBuilders));
}

function loadBuilderDest(destId) {
  activeBuilderDest = destId;
  document.getElementById("builderDestSelect").value = destId;
  renderBuilder();
}

function renderBuilder() {
  const items = getBuilderItems(activeBuilderDest);
  const listEl = document.getElementById("builderList");
  document.getElementById("builderCountLabel").textContent = `共 ${items.length} 個行程`;

  if (items.length === 0) {
    listEl.innerHTML = `<li class="muted" style="text-align:center; padding:1.5rem;">清單目前是空的，請從右側新增行程或點擊「重設預設」。</li>`;
    return;
  }

  listEl.innerHTML = items
    .map(
      (item, index) => `
      <li class="builder-item ${item.done ? "done" : ""}" draggable="true" data-index="${index}">
        <span class="drag-handle" title="按住上下拖曳">☰</span>
        <input type="checkbox" data-toggle-done="${index}" ${item.done ? "checked" : ""} aria-label="標記完成" />
        <div class="builder-item-body">
          <div class="builder-item-meta">
            <span class="builder-day-badge">${escapeHTML(item.day)}</span>
            <span class="tag">#${escapeHTML(item.tag)}</span>
          </div>
          <div class="builder-item-title">${escapeHTML(item.title)}</div>
        </div>
        <div class="builder-item-actions">
          <button type="button" class="mini-icon-btn" data-move-up="${index}" title="上移">↑</button>
          <button type="button" class="mini-icon-btn" data-move-down="${index}" title="下移">↓</button>
          <button type="button" class="mini-icon-btn" data-delete-stop="${index}" title="刪除">✕</button>
        </div>
      </li>
    `
    )
    .join("");
}

const builderListEl = document.getElementById("builderList");

builderListEl.addEventListener("dragstart", (e) => {
  const li = e.target.closest(".builder-item");
  if (!li) return;
  draggedIndex = Number(li.dataset.index);
  li.classList.add("dragging");
  e.dataTransfer.effectAllowed = "move";
});

builderListEl.addEventListener("dragend", (e) => {
  const li = e.target.closest(".builder-item");
  if (li) li.classList.remove("dragging");
  document.querySelectorAll(".builder-item.drag-over").forEach((el) => el.classList.remove("drag-over"));
});

builderListEl.addEventListener("dragover", (e) => {
  e.preventDefault();
  const li = e.target.closest(".builder-item");
  if (!li) return;
  document.querySelectorAll(".builder-item.drag-over").forEach((el) => el.classList.remove("drag-over"));
  li.classList.add("drag-over");
});

builderListEl.addEventListener("drop", (e) => {
  e.preventDefault();
  const li = e.target.closest(".builder-item");
  if (!li || draggedIndex === null) return;
  const targetIndex = Number(li.dataset.index);
  if (draggedIndex === targetIndex) return;

  const items = getBuilderItems(activeBuilderDest);
  const [moved] = items.splice(draggedIndex, 1);
  items.splice(targetIndex, 0, moved);
  saveBuilders();
  renderBuilder();
  showToast("已更新行程順序");
});

builderListEl.addEventListener("click", (e) => {
  const items = getBuilderItems(activeBuilderDest);
  const up = e.target.closest("[data-move-up]");
  if (up) {
    const idx = Number(up.dataset.moveUp);
    if (idx > 0) {
      [items[idx - 1], items[idx]] = [items[idx], items[idx - 1]];
      saveBuilders();
      renderBuilder();
    }
    return;
  }
  const down = e.target.closest("[data-move-down]");
  if (down) {
    const idx = Number(down.dataset.moveDown);
    if (idx < items.length - 1) {
      [items[idx + 1], items[idx]] = [items[idx], items[idx + 1]];
      saveBuilders();
      renderBuilder();
    }
    return;
  }
  const del = e.target.closest("[data-delete-stop]");
  if (del) {
    items.splice(Number(del.dataset.deleteStop), 1);
    saveBuilders();
    renderBuilder();
    showToast("已移除該行程項目");
    return;
  }
  const chk = e.target.closest("[data-toggle-done]");
  if (chk) {
    const idx = Number(chk.dataset.toggleDone);
    items[idx].done = chk.checked;
    saveBuilders();
    renderBuilder();
  }
});

document.getElementById("builderDestSelect").addEventListener("change", (e) => {
  activeBuilderDest = e.target.value;
  renderBuilder();
});

document.getElementById("builderResetBtn").addEventListener("click", () => {
  customBuilders[activeBuilderDest] = getDefaultBuilderItems(activeBuilderDest);
  saveBuilders();
  renderBuilder();
  showToast("已還原為預設推薦行程");
});

document.getElementById("builderAddForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const day = document.getElementById("newStopDay").value.trim();
  const title = document.getElementById("newStopTitle").value.trim();
  const tag = document.getElementById("newStopTag").value;
  if (!day || !title) return;

  const items = getBuilderItems(activeBuilderDest);
  items.push({ id: `custom-${Date.now()}`, day, title, tag, done: false });
  saveBuilders();
  renderBuilder();
  e.target.reset();
  showToast(`已新增「${title}」到行程表！`);
});

document.getElementById("builderExportBtn").addEventListener("click", () => {
  const dest = DESTINATIONS.find((d) => d.id === activeBuilderDest);
  const items = getBuilderItems(activeBuilderDest);
  const lines = [
    `漫旅時光 WANDERLUST — 專屬自訂行程表`,
    `目的地：${dest ? dest.location + " " + dest.title : activeBuilderDest}`,
    `匯出日期：${new Date().toLocaleDateString("zh-TW")}`,
    `----------------------------------------`,
    ...items.map((it, i) => `${i + 1}. [${it.day}] (${it.tag}) ${it.title}${it.done ? " [已完成]" : ""}`)
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `wanderlust-itinerary-${activeBuilderDest}.txt`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("已匯出專屬行程表 (.txt)！");
});

// 4A. 旅人互動牆已拆分為獨立頁面（stories.html + stories.js）

// =========================================================
// 4B. 智慧行前打包清單
// =========================================================
function getPackingForDest(destId) {
  if (!packingState[destId]) {
    const tpl = PACKING_TEMPLATES[destId] || PACKING_TEMPLATES.kyoto;
    packingState[destId] = {
      checked: {},
      custom: []
    };
    Object.keys(tpl).forEach((cat) => {
      tpl[cat].forEach((item) => {
        packingState[destId].checked[item] = false;
      });
    });
    localStorage.setItem("wanderlust_packing", JSON.stringify(packingState));
  }
  return packingState[destId];
}

function renderPacking() {
  const tpl = PACKING_TEMPLATES[activePackingDest] || PACKING_TEMPLATES.kyoto;
  const state = getPackingForDest(activePackingDest);
  const groupsEl = document.getElementById("packingGroups");

  const categories = { ...tpl };
  if (state.custom.length > 0) {
    categories["我的自訂物品"] = state.custom;
  }

  let total = 0;
  let done = 0;

  groupsEl.innerHTML = Object.entries(categories)
    .map(([cat, items]) => {
      const itemsHtml = items
        .map((item) => {
          total += 1;
          const isChecked = Boolean(state.checked[item]);
          if (isChecked) done += 1;
          return `
            <label class="packing-item ${isChecked ? "checked" : ""}">
              <input type="checkbox" data-pack-item="${escapeHTML(item)}" ${isChecked ? "checked" : ""} />
              <span>${escapeHTML(item)}</span>
            </label>
          `;
        })
        .join("");
      return `
        <div class="packing-group">
          <h4>${escapeHTML(cat)}</h4>
          ${itemsHtml}
        </div>
      `;
    })
    .join("");

  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  document.getElementById("packingProgressText").textContent = `已完成 ${done} / ${total} 項`;
  document.getElementById("packingPercent").textContent = `${pct}%`;
  document.getElementById("packingProgressBar").style.width = `${pct}%`;
}

document.getElementById("packingDestSelect").addEventListener("change", (e) => {
  activePackingDest = e.target.value;
  renderPacking();
});

document.getElementById("packingGroups").addEventListener("change", (e) => {
  const chk = e.target.closest("[data-pack-item]");
  if (!chk) return;
  const state = getPackingForDest(activePackingDest);
  state.checked[chk.dataset.packItem] = chk.checked;
  localStorage.setItem("wanderlust_packing", JSON.stringify(packingState));
  renderPacking();
});

document.getElementById("packingAddForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("packingNewItem");
  const val = input.value.trim();
  if (!val) return;
  const state = getPackingForDest(activePackingDest);
  if (!state.custom.includes(val)) {
    state.custom.push(val);
    state.checked[val] = false;
    localStorage.setItem("wanderlust_packing", JSON.stringify(packingState));
    renderPacking();
    showToast(`已新增「${val}」到打包清單`);
  }
  input.value = "";
});

document.getElementById("packingResetBtn").addEventListener("click", () => {
  const state = getPackingForDest(activePackingDest);
  Object.keys(state.checked).forEach((k) => (state.checked[k] = false));
  localStorage.setItem("wanderlust_packing", JSON.stringify(packingState));
  renderPacking();
  showToast("已重置勾選狀態");
});

// =========================================================
// Modal、收藏抽屜與預算規劃器
// =========================================================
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

// =========================================================
// 共用事件綁定
// =========================================================
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("open");
  });
});

document.getElementById("filterTabs")?.addEventListener("click", (e) => {
  const btn = e.target.closest(".tab");
  if (!btn) return;
  document.querySelectorAll("#filterTabs .tab").forEach((t) => t.classList.remove("active"));
  btn.classList.add("active");
  currentRegion = btn.dataset.region;
  document.getElementById("searchRegion").value = currentRegion;
  renderDestinations();
});

document.getElementById("heroSearchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const q = document.getElementById("searchKeyword").value.trim();
  const region = document.getElementById("searchRegion").value;
  const season = document.getElementById("searchSeason").value;
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (region && region !== "all") params.set("region", region);
  if (season && season !== "all") params.set("season", season);
  const qs = params.toString();
  window.location.href = qs ? `destinations.html?${qs}` : "destinations.html";
});

grid?.addEventListener("click", (e) => {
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

document.getElementById("closeModalBtn").addEventListener("click", closeModal);
document.getElementById("detailModal").addEventListener("click", (e) => {
  if (e.target.id === "detailModal") closeModal();
});

document.getElementById("modalSaveBtn").addEventListener("click", () => {
  if (activeModalId) toggleSave(activeModalId);
});

document.getElementById("modalBuilderBtn").addEventListener("click", () => {
  if (activeModalId) {
    loadBuilderDest(activeModalId);
    closeModal();
    document.getElementById("itinerary-builder").scrollIntoView({ behavior: "smooth" });
  }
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

// =========================================================
// 從 Cloudflare D1 動態載入精選目的地並同步下拉選單
// =========================================================
function syncDestinationSelects() {
  const planSel = document.getElementById("planDest");
  const builderSel = document.getElementById("builderDestSelect");
  const prevPlan = planSel?.value;
  const prevBuilder = builderSel?.value;

  const optsHtml = DESTINATIONS.map(
    (d) => `<option value="${escapeHTML(d.id)}">${escapeHTML(d.location.split("・")[0])}・${escapeHTML(d.title)}</option>`
  ).join("");

  if (planSel) {
    planSel.innerHTML = optsHtml;
    if (DESTINATIONS.some((d) => d.id === prevPlan)) planSel.value = prevPlan;
  }
  if (builderSel) {
    builderSel.innerHTML = optsHtml;
    if (DESTINATIONS.some((d) => d.id === prevBuilder)) {
      builderSel.value = prevBuilder;
    } else if (DESTINATIONS[0]) {
      activeBuilderDest = DESTINATIONS[0].id;
      builderSel.value = activeBuilderDest;
    }
  }
}

function applyDestParamFromUrl() {
  const destParam = new URLSearchParams(window.location.search).get("dest");
  if (!destParam || !DESTINATIONS.some((d) => d.id === destParam)) return;
  const planSel = document.getElementById("planDest");
  if (planSel) {
    planSel.value = destParam;
    updatePlanner();
  }
  loadBuilderDest(destParam);
}

async function loadDestinationsFromCloud() {
  try {
    const res = await fetch(`${DESTINATIONS_API_BASE}/api/destinations`, { method: "GET" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data.ok && Array.isArray(data.destinations) && data.destinations.length > 0) {
      DESTINATIONS = data.destinations;
      localStorage.setItem("wanderlust_destinations", JSON.stringify(DESTINATIONS));
      syncDestinationSelects();
      applyDestParamFromUrl();
      renderDestinations();
      renderSavedDrawer();
      buildDynamicMap();
      updatePlanner();
      renderBuilder();
    }
  } catch (err) {
    console.warn("無法從雲端載入精選目的地，使用本機快取：", err);
  }
}

// =========================================================
// 初始化
// =========================================================
initTheme();
initScrollEffects();
syncDestinationSelects();
applyDestParamFromUrl();
buildDynamicMap();
updateSavedUI();
renderQuiz();
renderBuilder();
updatePlanner();
renderPacking();
loadDestinationsFromCloud();
