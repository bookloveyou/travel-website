(function () {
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
    showToast._t = setTimeout(() => toastEl.classList.add("hidden"), 2800);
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
  });

  document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
  });

  document.getElementById("gateLoginBtn").addEventListener("click", () => {
    window.WanderlustAuth.openAuthModal("login");
  });

  async function apiFetch(path, options = {}) {
    const res = await fetch(`${window.WanderlustAuth.API_BASE}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...window.WanderlustAuth.authHeaders(),
        ...(options.headers || {}),
      },
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error(data.error || `HTTP ${res.status}`);
    }
    return data;
  }

  async function loadAdminData() {
    const me = window.WanderlustAuth.getUser();
    const isAdmin = window.WanderlustAuth.isLoggedIn() && me?.role === "admin";
    document.getElementById("adminGate").classList.toggle("hidden", isAdmin);
    document.getElementById("adminDashboard").classList.toggle("hidden", !isAdmin);

    if (!isAdmin) {
      document.getElementById("adminGateMsg").textContent = window.WanderlustAuth.isLoggedIn()
        ? `您目前已登入為「${me.display_name}（${me.role}）」，但此頁面僅限管理者（admin）存取。`
        : "您目前為訪客（Guest），請先登入管理者帳號（admin）以進入後台。";
      return;
    }

    try {
      const [overviewRes, usersRes, storiesRes] = await Promise.all([
        apiFetch("/api/admin/overview"),
        apiFetch("/api/admin/users"),
        apiFetch("/api/stories"),
      ]);

      const s = overviewRes.stats || {};
      document.getElementById("admTotalUsers").textContent = s.total_users ?? 0;
      document.getElementById("admAdminCount").textContent = s.admin_count ?? 0;
      document.getElementById("admMemberCount").textContent = s.member_count ?? 0;
      document.getElementById("admGuestCount").textContent = s.guest_count ?? 0;
      document.getElementById("admTotalStories").textContent = s.total_stories ?? 0;

      renderUsersTable(usersRes.users || [], me.id);
      renderStoriesTable(storiesRes.stories || []);
    } catch (err) {
      showToast(`載入後台資料失敗：${err.message}`);
    }
  }

  function renderUsersTable(users, currentUserId) {
    const tbody = document.getElementById("adminUsersTbody");
    if (users.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" class="muted">目前沒有使用者</td></tr>`;
      return;
    }
    tbody.innerHTML = users
      .map((u) => {
        const isSelf = u.id === currentUserId;
        return `
          <tr>
            <td>
              <strong>${escapeHTML(u.display_name)}</strong>
              <div class="muted" style="font-size:0.78rem;">@${escapeHTML(u.username)}${isSelf ? "（目前登入）" : ""}</div>
            </td>
            <td>${escapeHTML(u.email)}</td>
            <td>
              <select class="admin-inline-select" data-user-role="${u.id}" ${isSelf ? "disabled" : ""}>
                <option value="guest" ${u.role === "guest" ? "selected" : ""}>訪客 (guest)</option>
                <option value="member" ${u.role === "member" ? "selected" : ""}>成員 (member)</option>
                <option value="admin" ${u.role === "admin" ? "selected" : ""}>管理者 (admin)</option>
              </select>
            </td>
            <td>
              <span class="status-pill ${u.status === "active" ? "status-active" : "status-disabled"}">
                ${u.status === "active" ? "啟用中" : "已停用"}
              </span>
            </td>
            <td style="font-size:0.82rem;" class="muted">${escapeHTML(u.created_at || "")}</td>
            <td>
              <div class="admin-row-actions">
                <button type="button" class="btn-outline btn-xs" data-toggle-status="${u.id}" data-next-status="${u.status === "active" ? "disabled" : "active"}" ${isSelf ? "disabled" : ""}>
                  ${u.status === "active" ? "停用" : "啟用"}
                </button>
                <button type="button" class="btn-danger btn-xs" data-delete-user="${u.id}" ${isSelf ? "disabled" : ""}>刪除</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  function renderStoriesTable(stories) {
    const tbody = document.getElementById("adminStoriesTbody");
    if (stories.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" class="muted">目前沒有旅人心得</td></tr>`;
      return;
    }
    tbody.innerHTML = stories
      .map(
        (st) => `
        <tr>
          <td>
            <strong>${escapeHTML(st.author)}</strong>
            <div class="muted" style="font-size:0.78rem;">${escapeHTML(st.trip)}</div>
          </td>
          <td><span class="tag">${escapeHTML(st.dest)}</span></td>
          <td>
            <div style="color:#d99326; font-size:0.82rem;">${"★".repeat(st.stars || 5)}</div>
            <div style="font-size:0.86rem;">${escapeHTML(st.quote)}</div>
          </td>
          <td>♥ ${st.likes}</td>
          <td>
            <button type="button" class="btn-danger btn-xs" data-delete-story="${st.id}">刪除留言</button>
          </td>
        </tr>
      `
      )
      .join("");
  }

  // 新增使用者
  document.getElementById("adminAddUserForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    btn.disabled = true;
    try {
      await apiFetch("/api/admin/users", {
        method: "POST",
        body: JSON.stringify({
          username: document.getElementById("admNewUsername").value.trim(),
          display_name: document.getElementById("admNewName").value.trim(),
          email: document.getElementById("admNewEmail").value.trim(),
          password: document.getElementById("admNewPassword").value,
          role: document.getElementById("admNewRole").value,
        }),
      });
      e.target.reset();
      showToast("已成功新增使用者帳號！");
      loadAdminData();
    } catch (err) {
      showToast(`新增失敗：${err.message}`);
    } finally {
      btn.disabled = false;
    }
  });

  // 角色切換
  document.getElementById("adminUsersTbody").addEventListener("change", async (e) => {
    const sel = e.target.closest("[data-user-role]");
    if (!sel) return;
    try {
      await apiFetch(`/api/admin/users/${encodeURIComponent(sel.dataset.userRole)}`, {
        method: "PATCH",
        body: JSON.stringify({ role: sel.value }),
      });
      showToast(`已更新角色為 ${sel.value}`);
      loadAdminData();
    } catch (err) {
      showToast(`更新失敗：${err.message}`);
      loadAdminData();
    }
  });

  // 啟用/停用與刪除使用者
  document.getElementById("adminUsersTbody").addEventListener("click", async (e) => {
    const toggleBtn = e.target.closest("[data-toggle-status]");
    if (toggleBtn) {
      try {
        await apiFetch(`/api/admin/users/${encodeURIComponent(toggleBtn.dataset.toggleStatus)}`, {
          method: "PATCH",
          body: JSON.stringify({ status: toggleBtn.dataset.nextStatus }),
        });
        showToast(toggleBtn.dataset.nextStatus === "active" ? "已啟用該帳號" : "已停用該帳號");
        loadAdminData();
      } catch (err) {
        showToast(`操作失敗：${err.message}`);
      }
      return;
    }

    const delBtn = e.target.closest("[data-delete-user]");
    if (delBtn) {
      if (!confirm("確定要永久刪除此使用者帳號嗎？")) return;
      try {
        await apiFetch(`/api/admin/users/${encodeURIComponent(delBtn.dataset.deleteUser)}`, {
          method: "DELETE",
        });
        showToast("已刪除使用者帳號");
        loadAdminData();
      } catch (err) {
        showToast(`刪除失敗：${err.message}`);
      }
    }
  });

  // 刪除旅人心得
  document.getElementById("adminStoriesTbody").addEventListener("click", async (e) => {
    const delBtn = e.target.closest("[data-delete-story]");
    if (!delBtn) return;
    if (!confirm("確定要刪除這則旅人心得嗎？")) return;
    try {
      await apiFetch(`/api/admin/stories/${encodeURIComponent(delBtn.dataset.deleteStory)}`, {
        method: "DELETE",
      });
      showToast("已刪除該則旅人心得");
      loadAdminData();
    } catch (err) {
      showToast(`刪除失敗：${err.message}`);
    }
  });

  document.getElementById("refreshAdminBtn").addEventListener("click", loadAdminData);
  window.addEventListener("wanderlust:authchange", loadAdminData);
})();
