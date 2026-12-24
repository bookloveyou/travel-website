const STORIES_API_BASE = "https://travel-website-api.sean-ai-0857.workers.dev";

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

let storiesData = JSON.parse(localStorage.getItem("wanderlust_stories") || "null") || DEFAULT_STORIES;
let destinationsData = JSON.parse(localStorage.getItem("wanderlust_destinations") || "[]");
let likedStoryIds = JSON.parse(localStorage.getItem("wanderlust_liked_stories") || "[]");
let activeStoryFilter = "all";
let selectedRating = 5;

const REGION_GROUP_LABELS = {
  japan: "日本精選",
  europe: "歐洲經典",
  taiwan: "台灣秘境",
  other: "世界精選",
};

function getShortDestLabel(dest) {
  const parts = String(dest.location || dest.title).split("・");
  const raw = (parts[1] || parts[0] || dest.title).split("&")[0].trim();
  return raw.length > 8 ? raw.slice(0, 8) : raw;
}

function renderDynamicDestinationMenus() {
  const selectInput = document.getElementById("storyDestInput");
  const filterSelect = document.getElementById("storyDestFilterSelect");
  const filterTabs = document.getElementById("storyFilterTabs");
  if (!destinationsData.length) return;

  // 統計各目的地的心得筆數
  const countMap = {};
  storiesData.forEach((s) => {
    countMap[s.dest] = (countMap[s.dest] || 0) + 1;
  });

  // 1. 動態產生「分享你的旅人筆記」下拉選單（依區域分組）
  if (selectInput) {
    const prevVal = selectInput.value;
    const groups = { japan: [], europe: [], taiwan: [], other: [] };
    destinationsData.forEach((d) => {
      const key = groups[d.region] ? d.region : "other";
      groups[key].push(d);
    });

    selectInput.innerHTML = Object.entries(groups)
      .filter(([, list]) => list.length > 0)
      .map(
        ([regionKey, list]) => `
        <optgroup label="${escapeHTML(REGION_GROUP_LABELS[regionKey] || regionKey)}">
          ${list
            .map(
              (d) =>
                `<option value="${escapeHTML(d.id)}">${escapeHTML(d.location)} — ${escapeHTML(d.title)}</option>`
            )
            .join("")}
        </optgroup>
      `
      )
      .join("");

    if (prevVal && destinationsData.some((d) => d.id === prevVal)) {
      selectInput.value = prevVal;
    }
  }

  // 2. 動態產生上方「全部目的地篩選下拉選單」
  if (filterSelect) {
    filterSelect.innerHTML =
      `<option value="all">全部目的地（共 ${storiesData.length} 則心得）</option>` +
      destinationsData
        .map((d) => {
          const cnt = countMap[d.id] || 0;
          return `<option value="${escapeHTML(d.id)}">${escapeHTML(d.location)}（${cnt} 則）</option>`;
        })
        .join("");
    filterSelect.value = activeStoryFilter;
  }

  // 3. 動態產生快速篩選標籤列（全部 + 資料庫中全部目的地短標籤）
  if (filterTabs) {
    filterTabs.innerHTML =
      `<button class="tab ${activeStoryFilter === "all" ? "active" : ""}" data-story-dest="all">全部心得 (${storiesData.length})</button>` +
      destinationsData
        .map((d) => {
          const cnt = countMap[d.id] || 0;
          const badge = cnt > 0 ? ` (${cnt})` : "";
          return `<button class="tab ${activeStoryFilter === d.id ? "active" : ""}" data-story-dest="${escapeHTML(d.id)}">${escapeHTML(getShortDestLabel(d))}${badge}</button>`;
        })
        .join("");
  }
}

async function loadDestinationsForStories() {
  try {
    const res = await fetch(`${STORIES_API_BASE}/api/destinations`, { method: "GET" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data.ok && Array.isArray(data.destinations) && data.destinations.length > 0) {
      destinationsData = data.destinations;
      localStorage.setItem("wanderlust_destinations", JSON.stringify(destinationsData));
      renderDynamicDestinationMenus();
    }
  } catch (err) {
    console.warn("無法從雲端載入景點清單，改用本機快取：", err);
    renderDynamicDestinationMenus();
  }
}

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
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toastEl.classList.add("hidden"), 2600);
}

// 主題切換（與主頁共用 wanderlust_theme）
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("wanderlust_theme", theme);
  document.getElementById("themeIcon").textContent = theme === "dark" ? "☀️" : "🌙";
}

function initTheme() {
  applyTheme(localStorage.getItem("wanderlust_theme") || "light");
}

document.getElementById("themeToggleBtn").addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "dark" ? "light" : "dark";
  applyTheme(next);
  showToast(next === "dark" ? "已切換至夜間深色模式" : "已切換至日間淺色模式");
});

// 捲動進度條 & 行動版選單
window.addEventListener("scroll", () => {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
  document.getElementById("scrollProgress").style.width = `${pct}%`;
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

// 更新統計數據
function updateStats() {
  const count = storiesData.length;
  const totalLikes = storiesData.reduce((sum, s) => sum + (Number(s.likes) || 0), 0);
  const avg = count > 0
    ? (storiesData.reduce((sum, s) => sum + (Number(s.stars) || 5), 0) / count).toFixed(1)
    : "5.0";

  document.getElementById("statStoryCount").textContent = count;
  document.getElementById("statAvgRating").textContent = `${avg} ★`;
  document.getElementById("statTotalLikes").textContent = totalLikes;
}

// 渲染旅人牆
function renderStories() {
  updateStats();
  renderDynamicDestinationMenus();
  const gridEl = document.getElementById("storiesGrid");
  const filtered =
    activeStoryFilter === "all"
      ? storiesData
      : storiesData.filter((s) => s.dest === activeStoryFilter);

  if (filtered.length === 0) {
    gridEl.innerHTML = `<p class="muted" style="grid-column:1/-1; text-align:center; padding:2rem;">這個目的地目前還沒有旅人筆記，快來當第一位分享者！</p>`;
    return;
  }

  gridEl.innerHTML = filtered
    .map((s) => {
      const isLiked = likedStoryIds.includes(s.id);
      const starsStr = "★".repeat(s.stars) + "☆".repeat(5 - s.stars);
      return `
        <article class="story-card">
          <div>
            <div class="stars">${starsStr}</div>
            <p class="story-quote">${escapeHTML(s.quote)}</p>
          </div>
          <div class="story-footer">
            <div class="story-author">
              <div class="avatar">${escapeHTML(s.author.slice(0, 1))}</div>
              <div>
                <strong>${escapeHTML(s.author)}</strong>
                <span>${escapeHTML(s.trip)}</span>
              </div>
            </div>
            <button type="button" class="like-btn ${isLiked ? "liked" : ""}" data-like-story="${s.id}">
              ${isLiked ? "♥" : "♡"} <span>${s.likes}</span>
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

// 從 Cloudflare D1 載入雲端資料
async function loadStoriesFromCloud() {
  try {
    const res = await fetch(`${STORIES_API_BASE}/api/stories`, { method: "GET" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data.ok && Array.isArray(data.stories)) {
      storiesData = data.stories;
      localStorage.setItem("wanderlust_stories", JSON.stringify(storiesData));
      renderStories();
    }
  } catch (err) {
    console.warn("無法從雲端載入旅人牆，改用本機快取：", err);
    renderStories();
  }
}

// 目的地篩選（標籤列與下拉選單雙向連動）
document.getElementById("storyFilterTabs").addEventListener("click", (e) => {
  const btn = e.target.closest(".tab");
  if (!btn) return;
  activeStoryFilter = btn.dataset.storyDest;
  const sel = document.getElementById("storyDestFilterSelect");
  if (sel) sel.value = activeStoryFilter;
  renderStories();
});

document.getElementById("storyDestFilterSelect")?.addEventListener("change", (e) => {
  activeStoryFilter = e.target.value;
  renderStories();
});

// 按讚同步至 Cloudflare D1
document.getElementById("storiesGrid").addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-like-story]");
  if (!btn) return;
  const id = btn.dataset.likeStory;
  const story = storiesData.find((s) => s.id === id);
  if (!story) return;

  const alreadyLiked = likedStoryIds.includes(id);
  const action = alreadyLiked ? "unlike" : "like";

  if (alreadyLiked) {
    likedStoryIds = likedStoryIds.filter((item) => item !== id);
    story.likes = Math.max(0, story.likes - 1);
  } else {
    likedStoryIds.push(id);
    story.likes += 1;
  }
  localStorage.setItem("wanderlust_stories", JSON.stringify(storiesData));
  localStorage.setItem("wanderlust_liked_stories", JSON.stringify(likedStoryIds));
  renderStories();

  try {
    const res = await fetch(`${STORIES_API_BASE}/api/stories/${encodeURIComponent(id)}/like`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action })
    });
    if (res.ok) {
      const data = await res.json();
      if (data.ok && typeof data.likes === "number") {
        story.likes = data.likes;
        localStorage.setItem("wanderlust_stories", JSON.stringify(storiesData));
        renderStories();
      }
    }
  } catch (err) {
    console.warn("雲端按讚同步失敗：", err);
  }
});

// 星等選擇
document.getElementById("starPicker").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-star]");
  if (!btn) return;
  selectedRating = Number(btn.dataset.star);
  document.querySelectorAll("#starPicker button").forEach((b) => {
    b.classList.toggle("active", Number(b.dataset.star) <= selectedRating);
  });
});

// 依登入角色切換撰寫權限（member / admin 可發佈，guest 僅可瀏覽）
function syncStoryComposePermission() {
  const auth = window.WanderlustAuth;
  const canPost = auth && auth.isLoggedIn() && auth.hasRole("member", "admin");
  const notice = document.getElementById("storyGuestNotice");
  const form = document.getElementById("storyForm");
  if (notice) notice.classList.toggle("hidden", canPost);
  if (form) form.classList.toggle("hidden", !canPost);

  if (canPost) {
    const authorInput = document.getElementById("storyAuthorInput");
    const u = auth.getUser();
    if (authorInput && !authorInput.value && u?.display_name) {
      authorInput.value = u.display_name;
    }
  }
}

document.getElementById("storyLoginPromptBtn")?.addEventListener("click", () => {
  window.WanderlustAuth?.openAuthModal("login");
});

window.addEventListener("wanderlust:authchange", syncStoryComposePermission);

// 發佈心得寫入 Cloudflare D1
document.getElementById("storyForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!window.WanderlustAuth?.hasRole("member", "admin")) {
    window.WanderlustAuth?.openAuthModal("login");
    showToast("請先登入成員或管理者帳號再發佈心得！");
    return;
  }

  const author = document.getElementById("storyAuthorInput").value.trim();
  const dest = document.getElementById("storyDestInput").value;
  const trip = document.getElementById("storyTripInput").value.trim();
  const quote = document.getElementById("storyQuoteInput").value.trim();
  if (!author || !trip || !quote) return;

  const submitBtn = e.target.querySelector('button[type="submit"]');
  const origText = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = "雲端儲存中...";

  try {
    const res = await fetch(`${STORIES_API_BASE}/api/stories`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(window.WanderlustAuth?.authHeaders() || {})
      },
      body: JSON.stringify({ dest, author, trip, stars: selectedRating, quote })
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error(data.error || `HTTP ${res.status}`);
    }

    storiesData.unshift(data.story);
    likedStoryIds.push(data.story.id);
    localStorage.setItem("wanderlust_stories", JSON.stringify(storiesData));
    localStorage.setItem("wanderlust_liked_stories", JSON.stringify(likedStoryIds));

    activeStoryFilter = "all";
    document.querySelectorAll("#storyFilterTabs .tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.storyDest === "all");
    });
    renderStories();
    e.target.reset();
    showToast("☁️ 已儲存至雲端資料庫！你的旅人筆記已公開發佈");
  } catch (err) {
    console.error("發佈心得失敗：", err);
    showToast("雲端儲存失敗，請稍後再試！");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = origText;
  }
});

// Init
initTheme();
syncStoryComposePermission();
renderDynamicDestinationMenus();
renderStories();
loadDestinationsForStories();
loadStoriesFromCloud();
