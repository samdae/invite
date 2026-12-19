(function () {
  "use strict";

  const data = window.WEDDING_DATA;
  if (!data || !Array.isArray(data.versions)) return;

  const listEl = document.getElementById("hub-cards");
  const iframeEl = document.getElementById("preview-iframe");
  const urlEl = document.getElementById("preview-url");
  const openEl = document.getElementById("preview-open");
  const copyPreviewBtn = document.getElementById("preview-copy");
  const toastEl = document.getElementById("hub-toast");

  let activeId = data.versions[0].id;
  let toastTimer = null;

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

  const isPublicHost = /^https?:/.test(window.location.protocol) && !/^(localhost|127\.0\.0\.1)$/.test(window.location.hostname);

  function resolveShareUrl(path) {
    return isPublicHost
      ? new URL(path, window.location.href).href
      : `${data.siteUrl}/${path}`;
  }

  function formatDisplayUrl(path) {
    return resolveShareUrl(path).replace(/^https?:\/\//, "");
  }

  function setPreview(versionId) {
    const v = data.versions.find((item) => item.id === versionId);
    if (!v) return;
    activeId = v.id;

    listEl.querySelectorAll(".v-card").forEach((card) => {
      card.classList.toggle("is-active", card.getAttribute("data-vid") === v.id);
    });

    if (iframeEl) {
      iframeEl.src = `./${v.path}?clean=1`;
    }
    if (urlEl) {
      urlEl.textContent = formatDisplayUrl(v.path);
    }
    if (openEl) {
      openEl.href = `./${v.path}`;
    }
  }

  if (urlEl && data.versions[0]) {
    urlEl.textContent = formatDisplayUrl(data.versions[0].path);
  }

  listEl.innerHTML = data.versions
    .map((v, idx) => {
      const swatches = v.palette
        .map((hex) => `<i style="background:${hex}" title="${hex}"></i>`)
        .join("");
      const tags = v.tags.map((t) => `<span>${t}</span>`).join("");
      const fullUrl = resolveShareUrl(v.path);
      return `
        <article class="v-card ${idx === 0 ? "is-active" : ""}" data-vid="${v.id}">
          <div class="v-thumb">
            <img src="./${v.hero}" alt="${v.title} 미리보기">
            <span class="v-label-pill">${v.label}</span>
          </div>
          <div class="v-body">
            <div>
              <div class="v-top-meta">
                <h2 class="v-title">${v.title}</h2>
                <span class="v-subtitle">${v.subtitle}</span>
              </div>
              <p class="v-desc">${v.desc}</p>
              <div class="v-meta-row">
                <div class="v-tags">${tags}</div>
                <div class="v-swatches" aria-label="컬러 팔레트">${swatches}</div>
              </div>
            </div>
            <div class="v-actions">
              <a class="v-btn v-btn-primary" href="./${v.path}">시안 바로 보기 →</a>
              <button type="button" class="v-btn" data-copy-url="${fullUrl}">주소 복사</button>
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

  if (copyPreviewBtn) {
    copyPreviewBtn.addEventListener("click", () => {
      const active = data.versions.find((item) => item.id === activeId);
      copyText(resolveShareUrl(active ? active.path : `${activeId}/`));
    });
  }
})();
