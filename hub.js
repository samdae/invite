(function () {
  "use strict";

  const data = window.WEDDING_DATA;
  if (!data || !Array.isArray(data.versions)) return;

  const filtersEl = document.getElementById("hub-filters");
  const listEl = document.getElementById("hub-cards");
  const iframeEl = document.getElementById("preview-iframe");
  const urlEl = document.getElementById("preview-url");
  const openEl = document.getElementById("preview-open");
  const copyPreviewBtn = document.getElementById("preview-copy");
  const toastEl = document.getElementById("hub-toast");

  const isPublicHost =
    /^https?:/.test(window.location.protocol) &&
    !/^(localhost|127\.0\.0\.1)$/.test(window.location.hostname);

  const categories = [
    { id: "all", label: "전체" },
    { id: "slide", label: "슬라이드 · 스토리" },
    { id: "compact", label: "앱 · 벤토 · 컴팩트" },
    { id: "concept", label: "컨셉 템플릿" },
    { id: "classic", label: "클래식 스크롤" }
  ];

  let activeFilter = "all";
  let activeId = "v6";
  let toastTimer = null;

  function resolveShareUrl(path) {
    return isPublicHost
      ? new URL(path, window.location.href).href
      : `https://samdae.github.io/invite/${path}`;
  }

  function formatDisplayUrl(path) {
    return resolveShareUrl(path).replace(/^https?:\/\//, "");
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove("is-visible"), 2200);
  }

  function copyText(text) {
    const done = () => showToast("주소가 복사되었습니다: " + text);
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallback(text, done));
    } else {
      fallback(text, done);
    }
  }

  function fallback(text, cb) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (_e) {
      // ignore
    }
    document.body.removeChild(ta);
    cb();
  }

  function setPreview(versionId) {
    const v = data.versions.find((item) => item.id === versionId);
    if (!v) return;
    activeId = v.id;

    listEl.querySelectorAll(".v-card").forEach((card) => {
      card.classList.toggle("is-active", card.getAttribute("data-vid") === v.id);
    });

    if (iframeEl) iframeEl.src = `./${v.path}?clean=1`;
    if (urlEl) urlEl.textContent = formatDisplayUrl(v.path);
    if (openEl) openEl.href = `./${v.path}`;
  }

  function renderFilters() {
    if (!filtersEl) return;
    filtersEl.innerHTML = categories
      .map((cat) => {
        const count =
          cat.id === "all"
            ? data.versions.length
            : data.versions.filter((v) => v.category === cat.id).length;
        return `<button type="button" class="filter-pill ${cat.id === activeFilter ? "is-active" : ""}" data-cat="${cat.id}" role="tab">${cat.label} (${count})</button>`;
      })
      .join("");

    filtersEl.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-cat");
        renderFilters();
        renderCards();
      });
    });
  }

  function renderCards() {
    const filtered =
      activeFilter === "all"
        ? data.versions
        : data.versions.filter((v) => v.category === activeFilter);

    listEl.innerHTML = filtered
      .map((v) => {
        const swatches = v.palette
          .map((hex) => `<i style="background:${hex}" title="${hex}"></i>`)
          .join("");
        const tags = v.tags.map((t) => `<span>${t}</span>`).join("");
        const fullUrl = resolveShareUrl(v.path);
        return `
          <article class="v-card ${v.id === activeId ? "is-active" : ""}" data-vid="${v.id}">
            <div class="v-thumb">
              <img src="./${v.hero}" alt="${v.title} 미리보기" loading="lazy">
              <span class="v-label-pill">${v.label}</span>
            </div>
            <div class="v-body">
              <div>
                <div class="v-top-meta">
                  <div class="v-title-wrap">
                    <h2 class="v-title">${v.title}</h2>
                    <span class="v-subtitle">${v.subtitle}</span>
                  </div>
                  <span class="v-cat-badge">${v.categoryLabel || ""}</span>
                </div>
                <p class="v-desc">${v.desc}</p>
                <div class="v-meta-row">
                  <div class="v-tags">${tags}</div>
                  <div class="v-swatches" aria-label="컬러 팔레트">${swatches}</div>
                </div>
              </div>
              <div class="v-actions">
                <a class="v-btn v-btn-primary" href="./${v.path}">열어보기 →</a>
                <button type="button" class="v-btn" data-copy-url="${fullUrl}">복사</button>
              </div>
            </div>
          </article>`;
      })
      .join("");

    listEl.querySelectorAll(".v-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("a") || e.target.closest("[data-copy-url]")) return;
        setPreview(card.getAttribute("data-vid"));
      });
    });

    listEl.querySelectorAll("[data-copy-url]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        copyText(btn.getAttribute("data-copy-url"));
      });
    });
  }

  renderFilters();
  renderCards();
  if (urlEl) urlEl.textContent = formatDisplayUrl("v6/");

  if (copyPreviewBtn) {
    copyPreviewBtn.addEventListener("click", () => {
      const active = data.versions.find((item) => item.id === activeId);
      copyText(resolveShareUrl(active ? active.path : `${activeId}/`));
    });
  }
})();
