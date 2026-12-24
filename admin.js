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

  let cachedDestinations = [];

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
      const [overviewRes, destsRes, usersRes, storiesRes] = await Promise.all([
        apiFetch("/api/admin/overview"),
        apiFetch("/api/destinations"),
        apiFetch("/api/admin/users"),
        apiFetch("/api/stories"),
      ]);

      const s = overviewRes.stats || {};
      document.getElementById("admTotalDests").textContent = s.total_destinations ?? (destsRes.destinations?.length || 0);
      document.getElementById("admTotalUsers").textContent = s.total_users ?? 0;
      document.getElementById("admAdminCount").textContent = s.admin_count ?? 0;
      document.getElementById("admMemberCount").textContent = s.member_count ?? 0;
      document.getElementById("admTotalStories").textContent = s.total_stories ?? 0;

      cachedDestinations = destsRes.destinations || [];
      renderDestinationsTable(cachedDestinations);
      renderUsersTable(usersRes.users || [], me.id);
      renderStoriesTable(storiesRes.stories || []);
    } catch (err) {
      showToast(`載入後台資料失敗：${err.message}`);
    }
  }

  function renderDestinationsTable(dests) {
    const tbody = document.getElementById("adminDestsTbody");
    if (!tbody) return;
    if (dests.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" class="muted">目前沒有精選目的地</td></tr>`;
      return;
    }
    tbody.innerHTML = dests
      .map(
        (d) => `
        <tr>
          <td>
            <div style="display:flex; align-items:center; gap:0.75rem;">
              <img src="${escapeHTML(d.image)}" alt="${escapeHTML(d.title)}" style="width:68px; height:44px; object-fit:cover; border-radius:8px; flex-shrink:0;" />
              <div>
                <strong>${escapeHTML(d.title)}</strong>
                <div class="muted" style="font-size:0.78rem;">ID: ${escapeHTML(d.id)}</div>
              </div>
            </div>
          </td>
          <td>
            <div>${escapeHTML(d.location)}</div>
            <span class="tag">${escapeHTML(d.regionLabel)} (${escapeHTML(d.region)})</span>
            ${
              d.lat !== null && d.lat !== undefined && d.lng !== null && d.lng !== undefined
                ? `<div class="muted" style="font-size:0.74rem; margin-top:0.25rem;">📍 ${Number(d.lat).toFixed(2)}, ${Number(d.lng).toFixed(2)}</div>`
                : ""
            }
          </td>
          <td>
            <strong>${escapeHTML(d.priceLabel)}</strong>
            <div class="muted" style="font-size:0.78rem;">${escapeHTML(d.duration)}</div>
          </td>
          <td>${(d.tags || []).map((t) => `<span class="tag">#${escapeHTML(t)}</span>`).join(" ")}</td>
          <td>
            <div class="admin-row-actions">
              <button type="button" class="btn-outline btn-xs" data-edit-dest="${escapeHTML(d.id)}">編輯</button>
              <button type="button" class="btn-danger btn-xs" data-delete-dest="${escapeHTML(d.id)}">刪除</button>
            </div>
          </td>
        </tr>
      `
      )
      .join("");
  }

  function updateImagePreview(src, infoText = "") {
    const wrap = document.getElementById("destImagePreviewWrap");
    const img = document.getElementById("destImagePreview");
    const info = document.getElementById("destImageInfo");
    if (!wrap || !img) return;
    if (src) {
      img.src = src;
      info.textContent = infoText || (src.startsWith("data:") ? "已載入上傳圖片（準備儲存至雲端）" : src);
      wrap.classList.remove("hidden");
    } else {
      img.src = "";
      info.textContent = "";
      wrap.classList.add("hidden");
    }
  }

  function compressImageToDataUrl(file, maxWidth = 1200, quality = 0.82) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("讀取圖片檔案失敗"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("不支援的圖片格式"));
        img.onload = () => {
          const scale = img.width > maxWidth ? maxWidth / img.width : 1;
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          const dataUrl = canvas.toDataURL("image/jpeg", quality);
          resolve({ dataUrl, w, h, kb: Math.round((dataUrl.length * 3) / 4 / 1024) });
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  document.getElementById("destImageFile")?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      showToast("正在壓縮並準備圖片...");
      const { dataUrl, w, h, kb } = await compressImageToDataUrl(file);
      if (dataUrl.length > 780000) {
        throw new Error("圖片壓縮後仍過大，請選擇較小的圖片");
      }
      document.getElementById("destImage").value = dataUrl;
      updateImagePreview(dataUrl, `已上傳：${file.name}（${w}×${h}，約 ${kb} KB）`);
      showToast(`圖片已就緒（約 ${kb} KB），按下儲存即可同步至雲端！`);
    } catch (err) {
      showToast(err.message);
    } finally {
      e.target.value = "";
    }
  });

  document.getElementById("destImage")?.addEventListener("input", (e) => {
    updateImagePreview(e.target.value.trim());
  });

  function updateAdminPickerPin(x, y) {
    const pin = document.getElementById("adminPickerPin");
    const hint = document.getElementById("adminMapPickerHint");
    if (!pin) return;
    if (x !== null && y !== null && !Number.isNaN(Number(x)) && !Number.isNaN(Number(y))) {
      pin.setAttribute("transform", `translate(${Number(x)}, ${Number(y)})`);
      pin.classList.remove("hidden");
      if (hint) hint.textContent = `已定位於地圖座標 (${Math.round(x)}, ${Math.round(y)})`;
    } else {
      pin.classList.add("hidden");
      if (hint) hint.textContent = "提示：點擊小地圖任意位置即可精準設定紅點位置，或手動輸入 GPS 經緯度自動換算。";
    }
  }

  function gpsToMapXYClient(lat, lng) {
    const x = Math.round(((Number(lng) + 180) / 360) * 930 + 35);
    const y = Math.round(((90 - Number(lat)) / 180) * 510 + 35);
    return {
      x: Math.min(970, Math.max(30, x)),
      y: Math.min(560, Math.max(30, y)),
    };
  }

  document.getElementById("adminMapPickerSvg")?.addEventListener("click", (e) => {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 1000);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 590);
    const estLng = Number((((x - 35) / 930) * 360 - 180).toFixed(4));
    const estLat = Number((90 - ((y - 35) / 510) * 180).toFixed(4));

    document.getElementById("destMapX").value = x;
    document.getElementById("destMapY").value = y;
    document.getElementById("destLat").value = estLat;
    document.getElementById("destLng").value = estLng;
    updateAdminPickerPin(x, y);
  });

  ["destLat", "destLng"].forEach((id) => {
    document.getElementById(id)?.addEventListener("input", () => {
      const latVal = document.getElementById("destLat").value;
      const lngVal = document.getElementById("destLng").value;
      if (latVal !== "" && lngVal !== "") {
        const { x, y } = gpsToMapXYClient(latVal, lngVal);
        document.getElementById("destMapX").value = x;
        document.getElementById("destMapY").value = y;
        updateAdminPickerPin(x, y);
      }
    });
  });

  ["destMapX", "destMapY"].forEach((id) => {
    document.getElementById(id)?.addEventListener("input", () => {
      const x = document.getElementById("destMapX").value;
      const y = document.getElementById("destMapY").value;
      if (x !== "" && y !== "") updateAdminPickerPin(x, y);
    });
  });

  function resetDestForm() {
    const form = document.getElementById("adminDestForm");
    if (!form) return;
    form.reset();
    document.getElementById("destEditModeId").value = "";
    const idInput = document.getElementById("destId");
    idInput.disabled = false;
    updateImagePreview("");
    updateAdminPickerPin(null, null);
    document.getElementById("destSubmitBtn").textContent = "＋ 新增目的地至雲端";
    document.getElementById("destFormModeHint").textContent = "目前為「新增模式」，點擊下方列表的「編輯」可修改既有目的地。";
  }

  function fillDestFormForEdit(dest) {
    document.getElementById("destEditModeId").value = dest.id;
    const idInput = document.getElementById("destId");
    idInput.value = dest.id;
    idInput.disabled = true;
    document.getElementById("destRegion").value = ["japan", "europe", "taiwan", "other"].includes(dest.region) ? dest.region : "other";
    document.getElementById("destRegionLabel").value = dest.regionLabel || "";
    document.getElementById("destLocation").value = dest.location || "";
    document.getElementById("destTitle").value = dest.title || "";
    document.getElementById("destPriceLabel").value = dest.priceLabel || "";
    document.getElementById("destDuration").value = dest.duration || "";
    document.getElementById("destSeasonText").value = dest.seasonText || "";
    document.getElementById("destBaseDaily").value = dest.baseDailyPerPerson ?? 8500;
    document.getElementById("destFlightCost").value = dest.flightPerPerson ?? 14000;
    document.getElementById("destImage").value = dest.image || "";
    updateImagePreview(dest.image || "");
    document.getElementById("destTags").value = (dest.tags || []).join(", ");
    document.getElementById("destLat").value = dest.lat ?? "";
    document.getElementById("destLng").value = dest.lng ?? "";
    document.getElementById("destMapX").value = dest.mapX ?? "";
    document.getElementById("destMapY").value = dest.mapY ?? "";
    updateAdminPickerPin(dest.mapX ?? null, dest.mapY ?? null);
    document.getElementById("destDescription").value = dest.description || "";
    document.getElementById("destItinerary").value = (dest.itinerary || []).join("\n");

    document.getElementById("destSubmitBtn").textContent = `💾 儲存「${dest.title}」修改`;
    document.getElementById("destFormModeHint").textContent = `正在編輯目的地 ID：${dest.id}（儲存後前台將即時同步更新）`;
    document.getElementById("adminDestSection").scrollIntoView({ behavior: "smooth" });
  }

  document.getElementById("destResetFormBtn")?.addEventListener("click", resetDestForm);

  document.getElementById("adminDestForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const editId = document.getElementById("destEditModeId").value.trim();
    const btn = document.getElementById("destSubmitBtn");
    btn.disabled = true;

    const payload = {
      id: document.getElementById("destId").value.trim(),
      region: document.getElementById("destRegion").value,
      regionLabel: document.getElementById("destRegionLabel").value.trim(),
      location: document.getElementById("destLocation").value.trim(),
      title: document.getElementById("destTitle").value.trim(),
      priceLabel: document.getElementById("destPriceLabel").value.trim(),
      duration: document.getElementById("destDuration").value.trim() || "建議 5 天",
      seasonText: document.getElementById("destSeasonText").value.trim() || "四季皆宜",
      baseDailyPerPerson: Number(document.getElementById("destBaseDaily").value) || 8500,
      flightPerPerson: Number(document.getElementById("destFlightCost").value) || 0,
      image: document.getElementById("destImage").value.trim(),
      tags: document.getElementById("destTags").value.trim(),
      lat: document.getElementById("destLat").value,
      lng: document.getElementById("destLng").value,
      mapX: document.getElementById("destMapX").value,
      mapY: document.getElementById("destMapY").value,
      description: document.getElementById("destDescription").value.trim(),
      itinerary: document.getElementById("destItinerary").value.trim(),
    };

    try {
      if (editId) {
        await apiFetch(`/api/admin/destinations/${encodeURIComponent(editId)}`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });
        showToast(`☁️ 已更新目的地「${payload.title}」！`);
      } else {
        await apiFetch("/api/admin/destinations", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        showToast(`☁️ 已新增目的地「${payload.title}」至雲端！`);
      }
      resetDestForm();
      loadAdminData();
    } catch (err) {
      showToast(`儲存失敗：${err.message}`);
    } finally {
      btn.disabled = false;
    }
  });

  document.getElementById("adminDestsTbody")?.addEventListener("click", async (e) => {
    const editBtn = e.target.closest("[data-edit-dest]");
    if (editBtn) {
      const target = cachedDestinations.find((d) => d.id === editBtn.dataset.editDest);
      if (target) fillDestFormForEdit(target);
      return;
    }
    const delBtn = e.target.closest("[data-delete-dest]");
    if (delBtn) {
      if (!confirm("確定要從雲端資料庫刪除此精選目的地嗎？")) return;
      try {
        await apiFetch(`/api/admin/destinations/${encodeURIComponent(delBtn.dataset.deleteDest)}`, {
          method: "DELETE",
        });
        showToast("已刪除該目的地");
        loadAdminData();
      } catch (err) {
        showToast(`刪除失敗：${err.message}`);
      }
    }
  });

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

  // 獨立頁面切換（每次只顯示一個管理功能頁面）
  const VALID_ADMIN_PAGES = new Set(["overview", "destinations", "users", "stories"]);

  function switchAdminPage(pageName, updateHash = true) {
    const target = VALID_ADMIN_PAGES.has(pageName) ? pageName : "overview";
    document.querySelectorAll(".admin-page").forEach((sec) => {
      sec.classList.toggle("hidden", sec.dataset.adminSection !== target);
    });
    document.querySelectorAll(".admin-nav-item").forEach((link) => {
      link.classList.toggle("nav-active", link.dataset.adminPage === target);
    });
    document.getElementById("navLinks")?.classList.remove("open");
    if (updateHash && window.location.hash !== `#${target}`) {
      history.replaceState(null, "", `#${target}`);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll(".admin-nav-item").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      switchAdminPage(link.dataset.adminPage);
    });
  });

  document.querySelectorAll("[data-go-page]").forEach((btn) => {
    btn.addEventListener("click", () => switchAdminPage(btn.dataset.goPage));
  });

  window.addEventListener("hashchange", () => {
    const hashPage = window.location.hash.replace("#", "");
    if (VALID_ADMIN_PAGES.has(hashPage)) {
      switchAdminPage(hashPage, false);
    }
  });

  const initHash = window.location.hash.replace("#", "");
  switchAdminPage(VALID_ADMIN_PAGES.has(initHash) ? initHash : "overview", false);

  document.getElementById("refreshAdminBtn")?.addEventListener("click", loadAdminData);
  window.addEventListener("wanderlust:authchange", loadAdminData);
})();
