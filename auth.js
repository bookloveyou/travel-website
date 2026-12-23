// 全站共用會員認證與角色權限模組（guest / member / admin）
(function () {
  const API_BASE = "https://travel-website-api.sean-ai-0857.workers.dev";
  const TOKEN_KEY = "wanderlust_auth_token";
  const USER_KEY = "wanderlust_auth_user";

  const ROLE_LABELS = {
    guest: "訪客 Guest",
    member: "成員 Member",
    admin: "管理者 Admin",
  };

  let currentUser =
    JSON.parse(localStorage.getItem(USER_KEY) || "null") || {
      id: null,
      username: "guest",
      display_name: "訪客",
      role: "guest",
    };

  function getToken() {
    return localStorage.getItem(TOKEN_KEY) || "";
  }

  function setSession(token, user) {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
    currentUser = user || { id: null, username: "guest", display_name: "訪客", role: "guest" };
    localStorage.setItem(USER_KEY, JSON.stringify(currentUser));
    renderAuthUI();
    window.dispatchEvent(new CustomEvent("wanderlust:authchange", { detail: { user: currentUser } }));
  }

  function clearSession() {
    setSession("", null);
  }

  function authHeaders() {
    const token = getToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  function notify(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(notify._t);
    notify._t = setTimeout(() => toast.classList.add("hidden"), 2800);
  }

  async function refreshMe() {
    const token = getToken();
    if (!token) {
      currentUser = { id: null, username: "guest", display_name: "訪客", role: "guest" };
      localStorage.setItem(USER_KEY, JSON.stringify(currentUser));
      renderAuthUI();
      window.dispatchEvent(new CustomEvent("wanderlust:authchange", { detail: { user: currentUser } }));
      return currentUser;
    }

    try {
      const res = await fetch(`${API_BASE}/api/auth/me`, {
        headers: authHeaders(),
      });
      const data = await res.json();
      if (data.ok && data.authenticated && data.user) {
        setSession(token, data.user);
      } else {
        clearSession();
      }
    } catch (err) {
      console.warn("驗證會員狀態失敗：", err);
      renderAuthUI();
    }
    return currentUser;
  }

  async function logout() {
    const token = getToken();
    clearSession();
    notify("已登出，目前切換為訪客（Guest）模式");
    if (token) {
      try {
        await fetch(`${API_BASE}/api/auth/logout`, {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch {}
    }
  }

  function ensureModalExists() {
    if (document.getElementById("authModal")) return;
    const wrapper = document.createElement("div");
    wrapper.innerHTML = `
      <div class="modal-backdrop hidden" id="authModal" role="dialog" aria-modal="true">
        <div class="modal-card auth-modal-card">
          <button class="modal-close" id="closeAuthModalBtn" aria-label="關閉登入視窗">✕</button>
          <div class="modal-body">
            <p class="section-kicker">MEMBER ACCOUNT · ☁️ CLOUDFLARE D1</p>
            <h3 id="authModalTitle">會員登入</h3>
            <p class="muted" style="margin: 0.25rem 0 1.25rem; font-size: 0.88rem;">
              登入「成員」可發佈旅人筆記；登入「管理者」可進入後台管理使用者與內容。
            </p>

            <div class="auth-tabs" id="authModeTabs">
              <button type="button" class="auth-tab active" data-auth-mode="login">會員登入</button>
              <button type="button" class="auth-tab" data-auth-mode="register">註冊新成員</button>
            </div>

            <form id="authLoginForm" class="auth-form">
              <div class="form-field">
                <label for="loginIdentifier">帳號或電子信箱</label>
                <input type="text" id="loginIdentifier" placeholder="例如：admin 或 member" required />
              </div>
              <div class="form-field">
                <label for="loginPassword">密碼</label>
                <input type="password" id="loginPassword" placeholder="請輸入密碼" required />
              </div>
              <p class="auth-error hidden" id="loginError"></p>
              <button type="submit" class="btn-primary btn-full">登入</button>

              <div class="demo-accounts-box">
                <span class="demo-title">⚡ 快速體驗三種角色（點擊自動填入）：</span>
                <div class="demo-btns">
                  <button type="button" class="demo-chip" data-demo-user="admin" data-demo-pass="admin1234">👑 管理者 (admin)</button>
                  <button type="button" class="demo-chip" data-demo-user="member" data-demo-pass="member1234">🧳 成員 (member)</button>
                  <button type="button" class="demo-chip" data-demo-user="guest" data-demo-pass="guest1234">👀 訪客 (guest)</button>
                </div>
              </div>
            </form>

            <form id="authRegisterForm" class="auth-form hidden">
              <div class="form-field">
                <label for="regUsername">登入帳號（3–24 碼英數）</label>
                <input type="text" id="regUsername" placeholder="例如：traveler01" required minlength="3" maxlength="24" />
              </div>
              <div class="form-field">
                <label for="regDisplayName">顯示暱稱</label>
                <input type="text" id="regDisplayName" placeholder="例如：漫旅小安" required maxlength="30" />
              </div>
              <div class="form-field">
                <label for="regEmail">電子信箱</label>
                <input type="email" id="regEmail" placeholder="name@example.com" required />
              </div>
              <div class="form-field">
                <label for="regPassword">密碼（至少 6 碼）</label>
                <input type="password" id="regPassword" placeholder="至少 6 個字元" required minlength="6" />
              </div>
              <p class="auth-error hidden" id="regError"></p>
              <button type="submit" class="btn-primary btn-full">建立成員帳號並登入</button>
            </form>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(wrapper.firstElementChild);

    const modal = document.getElementById("authModal");
    const closeBtn = document.getElementById("closeAuthModalBtn");
    const loginForm = document.getElementById("authLoginForm");
    const regForm = document.getElementById("authRegisterForm");
    const loginErr = document.getElementById("loginError");
    const regErr = document.getElementById("regError");

    const closeModal = () => {
      modal.classList.add("hidden");
      document.body.style.overflow = "";
    };

    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target.id === "authModal") closeModal();
    });

    document.getElementById("authModeTabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-auth-mode]");
      if (!btn) return;
      const mode = btn.dataset.authMode;
      document.querySelectorAll("#authModeTabs .auth-tab").forEach((t) =>
        t.classList.toggle("active", t.dataset.authMode === mode)
      );
      document.getElementById("authModalTitle").textContent = mode === "login" ? "會員登入" : "註冊新成員";
      loginForm.classList.toggle("hidden", mode !== "login");
      regForm.classList.toggle("hidden", mode !== "register");
      loginErr.classList.add("hidden");
      regErr.classList.add("hidden");
    });

    modal.querySelectorAll("[data-demo-user]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById("loginIdentifier").value = btn.dataset.demoUser;
        document.getElementById("loginPassword").value = btn.dataset.demoPass;
      });
    });

    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      loginErr.classList.add("hidden");
      const btn = loginForm.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = "登入中...";
      try {
        const res = await fetch(`${API_BASE}/api/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            identifier: document.getElementById("loginIdentifier").value.trim(),
            password: document.getElementById("loginPassword").value,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) throw new Error(data.error || "登入失敗");
        setSession(data.token, data.user);
        loginForm.reset();
        closeModal();
        notify(`歡迎回來，${data.user.display_name}（${ROLE_LABELS[data.user.role] || data.user.role}）！`);
      } catch (err) {
        loginErr.textContent = err.message;
        loginErr.classList.remove("hidden");
      } finally {
        btn.disabled = false;
        btn.textContent = "登入";
      }
    });

    regForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      regErr.classList.add("hidden");
      const btn = regForm.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = "註冊中...";
      try {
        const res = await fetch(`${API_BASE}/api/auth/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: document.getElementById("regUsername").value.trim(),
            display_name: document.getElementById("regDisplayName").value.trim(),
            email: document.getElementById("regEmail").value.trim(),
            password: document.getElementById("regPassword").value,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) throw new Error(data.error || "註冊失敗");
        setSession(data.token, data.user);
        regForm.reset();
        closeModal();
        notify(`註冊成功！歡迎加入漫旅時光，${data.user.display_name}！`);
      } catch (err) {
        regErr.textContent = err.message;
        regErr.classList.remove("hidden");
      } finally {
        btn.disabled = false;
        btn.textContent = "建立成員帳號並登入";
      }
    });
  }

  function openAuthModal(defaultMode = "login") {
    ensureModalExists();
    const modal = document.getElementById("authModal");
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    const tabBtn = modal.querySelector(`[data-auth-mode="${defaultMode}"]`);
    if (tabBtn) tabBtn.click();
  }

  function renderAuthUI() {
    const slot = document.getElementById("navAuthSlot");
    if (!slot) return;
    const isLoggedIn = Boolean(getToken() && currentUser && currentUser.id);
    const role = currentUser?.role || "guest";
    const roleClass = `role-badge role-${role}`;

    if (!isLoggedIn) {
      slot.innerHTML = `
        <span class="${roleClass}" title="目前為訪客身分">Guest</span>
        <button type="button" class="btn-icon" id="openAuthBtn">👤 登入 / 註冊</button>
      `;
      document.getElementById("openAuthBtn").addEventListener("click", () => openAuthModal("login"));
    } else {
      const adminLink =
        role === "admin"
          ? `<a href="admin.html" class="btn-admin-link">⚙ 後台管理</a>`
          : "";
      slot.innerHTML = `
        ${adminLink}
        <span class="${roleClass}" title="角色：${ROLE_LABELS[role] || role}">${currentUser.display_name} · ${role === "admin" ? "管理者" : role === "member" ? "成員" : "訪客"}</span>
        <button type="button" class="btn-icon" id="logoutAuthBtn" title="登出">登出</button>
      `;
      document.getElementById("logoutAuthBtn").addEventListener("click", logout);
    }
  }

  window.WanderlustAuth = {
    API_BASE,
    ROLE_LABELS,
    getUser: () => currentUser,
    getToken,
    authHeaders,
    isLoggedIn: () => Boolean(getToken() && currentUser && currentUser.id),
    hasRole: (...roles) => roles.includes(currentUser?.role || "guest"),
    openAuthModal,
    logout,
    refreshMe,
  };

  document.addEventListener("DOMContentLoaded", () => {
    ensureModalExists();
    renderAuthUI();
    refreshMe();
  });
})();
