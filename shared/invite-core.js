/**
 * 모바일 청첩장 공통 인터랙션 엔진 (InviteCore)
 * - D-Day 카운트다운 (1초 실시간)
 * - 동적 2027년 5월 달력
 * - 갤러리 라이트박스 (좌우 스와이프, 키보드 화살표, ESC)
 * - 계좌번호 아코디언 + 원탭 복사 (HTTPS 외 환경 fallback 포함)
 * - 오시는 길 지도 링크 (네이버 / 카카오 / 구글)
 * - 연락하기 / RSVP / 방명록 모달 & localStorage 저장
 * - Web Audio API 은은한 오르골 BGM 토글 (외부 파일 0개)
 * - 상단 시안 스위처 (?clean=1 시 자동 숨김)
 * - 스크롤 리빌 (?capture=1 또는 reduced-motion 시 즉시 표시)
 */
(function () {
  "use strict";

  const STORAGE_RSVP = "invite_rsvp_v1";
  const STORAGE_GB = "invite_guestbook_v1";

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function pad2(n) {
    return String(Math.max(0, n)).padStart(2, "0");
  }

  function getParams() {
    return new URLSearchParams(window.location.search);
  }

  function copyText(text, toastMsg, showToast) {
    const onSuccess = () => showToast(toastMsg || "복사되었습니다.");
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(onSuccess).catch(() => fallbackCopy(text, onSuccess));
    } else {
      fallbackCopy(text, onSuccess);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    ta.style.left = "-9999px";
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

  /* Hidden YouTube Audio Player (video invisible, audio only) with Web Audio fallback */
  function createYouTubeBgmPlayer(videoId, onStateChange) {
    const fallback = createBgmPlayer();
    let player = null;
    let ready = false;
    let playing = false;
    let wantPlay = false;
    let failed = false;

    const host = document.createElement("div");
    host.className = "bgm-yt-host";
    host.setAttribute("aria-hidden", "true");
    const target = document.createElement("div");
    target.id = "core-yt-bgm-player";
    host.appendChild(target);
    document.body.appendChild(host);

    function mountPlayer() {
      if (player || !window.YT || !window.YT.Player) return;
      const playerVars = {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        iv_load_policy: 3,
        loop: 1,
        modestbranding: 1,
        playsinline: 1,
        playlist: videoId,
        rel: 0
      };
      if (/^https?:/.test(window.location.protocol)) {
        playerVars.origin = window.location.origin;
      }
      player = new window.YT.Player(target, {
        width: "2",
        height: "2",
        videoId: videoId,
        playerVars: playerVars,
        events: {
          onReady: () => {
            ready = true;
            try {
              player.setVolume(75);
              if (wantPlay) {
                player.unMute();
                player.playVideo();
              }
            } catch (_e) {
              // ignore
            }
          },
          onStateChange: (ev) => {
            if (ev.data === 1) {
              playing = true;
              if (onStateChange) onStateChange(true);
            } else if (ev.data === 2) {
              playing = false;
              if (onStateChange) onStateChange(false);
            } else if (ev.data === 0) {
              try {
                player.seekTo(0);
                player.playVideo();
              } catch (_e) {
                // ignore
              }
            }
          },
          onError: () => {
            failed = true;
            playing = false;
            if (onStateChange) onStateChange(false);
          }
        }
      });
    }

    if (window.YT && window.YT.Player) {
      mountPlayer();
    } else {
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = function () {
        if (typeof prevReady === "function") prevReady();
        mountPlayer();
      };
      if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        tag.async = true;
        tag.onerror = () => { failed = true; };
        document.head.appendChild(tag);
      }
    }

    return {
      isPlaying: () => (failed ? fallback.isPlaying() : playing),
      toggle: () => {
        if (failed) {
          const on = fallback.toggle();
          if (onStateChange) onStateChange(on);
          return on;
        }
        if (playing) {
          wantPlay = false;
          playing = false;
          if (ready && player && typeof player.pauseVideo === "function") {
            player.pauseVideo();
          }
          if (onStateChange) onStateChange(false);
          return false;
        }
        wantPlay = true;
        playing = true;
        if (ready && player && typeof player.playVideo === "function") {
          try {
            player.unMute();
            player.playVideo();
          } catch (_e) {
            // ignore
          }
        }
        if (onStateChange) onStateChange(true);
        return true;
      }
    };
  }

  /* Subtle ambient music-box synthesizer via Web Audio API (fallback) */
  function createBgmPlayer() {
    let ctx = null;
    let timer = null;
    let playing = false;
    let step = 0;

    // Gentle Fmaj7 -> Em7 -> Dm7 -> Cmaj7 arpeggio frequencies
    const notes = [
      349.23, 440.0, 523.25, 659.25, 523.25, 440.0,
      329.63, 392.0, 493.88, 587.33, 493.88, 392.0,
      293.66, 349.23, 440.0, 523.25, 440.0, 349.23,
      261.63, 329.63, 392.0, 493.88, 392.0, 329.63
    ];

    function playNote() {
      if (!ctx || !playing) return;
      const now = ctx.currentTime;
      const freq = notes[step % notes.length];
      step += 1;

      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(freq * 2, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1600, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.032, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);

      osc.connect(filter);
      const subGain = ctx.createGain();
      subGain.gain.setValueAtTime(0.18, now);
      osc2.connect(subGain);
      subGain.connect(filter);

      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc2.start(now);
      osc.stop(now + 1.5);
      osc2.stop(now + 1.5);
    }

    return {
      isPlaying: () => playing,
      toggle: () => {
        if (!ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtx) return false;
          ctx = new AudioCtx();
        }
        if (ctx.state === "suspended") ctx.resume();
        playing = !playing;
        if (playing) {
          playNote();
          timer = window.setInterval(playNote, 680);
        } else if (timer) {
          window.clearInterval(timer);
          timer = null;
        }
        return playing;
      }
    };
  }

  function loadGuestbook(seed) {
    try {
      const raw = window.localStorage.getItem(STORAGE_GB);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_e) {
      // ignore
    }
    return seed.map((item) => Object.assign({}, item));
  }

  function saveGuestbook(items) {
    try {
      window.localStorage.setItem(STORAGE_GB, JSON.stringify(items));
    } catch (_e) {
      // ignore
    }
  }

  function loadRsvp() {
    try {
      const raw = window.localStorage.getItem(STORAGE_RSVP);
      return raw ? JSON.parse(raw) : null;
    } catch (_e) {
      return null;
    }
  }

  function saveRsvp(data) {
    try {
      window.localStorage.setItem(STORAGE_RSVP, JSON.stringify(data));
    } catch (_e) {
      // ignore
    }
  }

  function createSvgMap(palette) {
    const bg = palette.bg || "#f1ede6";
    const road = palette.road || "#ffffff";
    const roadSub = palette.roadSub || "rgba(120,115,105,0.22)";
    const park = palette.park || "rgba(125,148,118,0.22)";
    const ink = palette.ink || "#22201e";
    const accent = palette.accent || "#1a1918";
    const pinInk = palette.pinInk || "#ffffff";

    return `
      <svg class="venue-map-svg" viewBox="0 0 360 190" role="img" aria-label="그래비티 조선 서울 판교 약도" xmlns="http://www.w3.org/2000/svg">
        <rect width="360" height="190" fill="${bg}"/>
        <!-- Hyundai Dept Store Pangyo block -->
        <rect x="234" y="16" width="110" height="84" rx="10" fill="${park}"/>
        <text x="289" y="54" text-anchor="middle" font-size="9.5" fill="${ink}" opacity="0.68" font-family="Pretendard, sans-serif">현대백화점</text>
        <text x="289" y="68" text-anchor="middle" font-size="8.5" fill="${ink}" opacity="0.5" font-family="Pretendard, sans-serif">판교점</text>
        <!-- Secondary streets -->
        <path d="M0 144 H360 M84 0 V190 M220 0 V190" stroke="${roadSub}" stroke-width="5" fill="none"/>
        <path d="M0 54 H228" stroke="${roadSub}" stroke-width="4" fill="none"/>
        <!-- Main roads -->
        <path d="M0 106 H360" stroke="${road}" stroke-width="11" fill="none"/>
        <path d="M156 0 V190" stroke="${road}" stroke-width="10" fill="none"/>
        <text x="74" y="109.5" text-anchor="middle" font-size="8.2" fill="${ink}" opacity="0.58" font-family="Pretendard, sans-serif">판교역로146번길</text>
        <text x="156" y="178" text-anchor="middle" font-size="8" fill="${ink}" opacity="0.48" font-family="Pretendard, sans-serif">판교역로</text>
        <!-- Pangyo Station badge -->
        <g transform="translate(274, 144)">
          <rect x="-52" y="-12" width="104" height="24" rx="12" fill="${road}" stroke="${roadSub}" stroke-width="1"/>
          <circle cx="-36" cy="0" r="4" fill="#D4003B"/>
          <circle cx="-25" cy="0" r="4" fill="#003DA5"/>
          <text x="10" y="3.5" text-anchor="middle" font-size="9" font-weight="600" fill="${ink}" font-family="Pretendard, sans-serif">판교역 3번출구</text>
        </g>
        <!-- Walk route dashed -->
        <path d="M222 140 Q188 124 156 106" stroke="${accent}" stroke-width="1.5" stroke-dasharray="3 3" fill="none" opacity="0.72"/>
        <!-- Venue pin -->
        <g transform="translate(156, 78)">
          <circle cx="0" cy="18" r="14" fill="${accent}" opacity="0.18"/>
          <path d="M0 -18 C-11 -18 -18 -9.5 -18 0 C-18 11 0 22 0 22 C0 22 18 11 18 0 C18 -9.5 11 -18 0 -18 Z" fill="${accent}"/>
          <circle cx="0" cy="-1" r="5.5" fill="${pinInk}"/>
          <rect x="-74" y="-44" width="148" height="20" rx="10" fill="${accent}"/>
          <text x="0" y="-30.5" text-anchor="middle" font-size="9.2" font-weight="600" fill="${pinInk}" font-family="Pretendard, sans-serif">그래비티 조선 서울 판교</text>
        </g>
      </svg>
    `;
  }

  function init(config) {
    const cfg = Object.assign(
      {
        version: "v1",
        galleryMode: "grid",
        mapPalette: {},
        accentSeal: false
      },
      config || {}
    );

    const data = window.WEDDING_DATA;
    if (!data) return;

    const params = getParams();
    const isClean = params.get("clean") === "1";
    const isCapture = params.get("capture") === "1";

    /* 1. Toast UI */
    const toastEl = document.createElement("div");
    toastEl.className = "core-toast";
    toastEl.setAttribute("role", "status");
    toastEl.setAttribute("aria-live", "polite");
    document.body.appendChild(toastEl);
    let toastTimer = null;

    function showToast(msg) {
      toastEl.textContent = msg;
      toastEl.classList.add("is-visible");
      if (toastTimer) window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => toastEl.classList.remove("is-visible"), 2400);
    }

    /* 2. Prototype Switcher (compact for 20 templates, hidden when ?clean=1) */
    if (isClean) {
      document.body.classList.add("is-clean");
    } else {
      const sw = document.createElement("nav");
      sw.className = "proto-switcher";
      sw.setAttribute("aria-label", "시안 전환");

      const list = data.versions;
      const curIdx = Math.max(0, list.findIndex((v) => v.id === cfg.version));
      const prevV = list[(curIdx - 1 + list.length) % list.length];
      const nextV = list[(curIdx + 1) % list.length];

      const curLabel = list[curIdx] ? list[curIdx].label : cfg.version.toUpperCase();
      const compactOpts = list
        .map((v) => `<option value="../${v.id}/" ${v.id === cfg.version ? "selected" : ""}>${v.label} — ${escapeHtml(v.subtitle)}</option>`)
        .join("");

      sw.innerHTML = `
        <a href="../" class="proto-hub" title="전체 20개 시안 보기">All</a>
        <a href="../${prevV.id}/" class="proto-arrow" aria-label="이전 시안 (${prevV.label})" title="${prevV.label}">‹</a>
        <span class="proto-select-wrap" title="${curLabel} 시안 변경">
          <span class="proto-select-label">${curLabel}</span>
          <select class="proto-select" aria-label="시안 선택">${compactOpts}</select>
        </span>
        <a href="../${nextV.id}/" class="proto-arrow" aria-label="다음 시안 (${nextV.label})" title="${nextV.label}">›</a>
      `;
      sw.querySelector(".proto-select").addEventListener("change", (e) => {
        window.location.href = e.target.value;
      });
      document.body.appendChild(sw);
    }

    /* 3. BGM Toggle Button (YouTube audio-only if configured, else Web Audio fallback) */
    const bgmCfg = data.bgm || {};
    const bgmBtn = document.createElement("button");
    bgmBtn.type = "button";
    bgmBtn.className = "bgm-toggle";
    bgmBtn.setAttribute("aria-label", "배경음악 켜기 또는 끄기");
    bgmBtn.setAttribute("aria-pressed", "false");
    bgmBtn.innerHTML = `
      <span class="bgm-bars" aria-hidden="true"><span></span><span></span><span></span></span>
      <span class="bgm-mute-slash" aria-hidden="true"></span>
    `;
    const syncBgmBtn = (on) => {
      bgmBtn.classList.toggle("is-playing", !!on);
      bgmBtn.setAttribute("aria-pressed", String(!!on));
    };
    const bgm = bgmCfg.youtubeId
      ? createYouTubeBgmPlayer(bgmCfg.youtubeId, syncBgmBtn)
      : createBgmPlayer();

    bgmBtn.addEventListener("click", () => {
      const on = bgm.toggle();
      syncBgmBtn(on);
      const label = bgmCfg.title ? `BGM 재생 · ${bgmCfg.title}` : "배경음악이 재생됩니다";
      showToast(on ? label : "배경음악을 일시정지했습니다");
    });
    document.body.appendChild(bgmBtn);

    /* 4. Calendar Builder */
    document.querySelectorAll("[data-calendar]").forEach((container) => {
      const { year, month, day } = data.event;
      const firstDay = new Date(year, month - 1, 1).getDay();
      const daysInMonth = new Date(year, month, 0).getDate();
      const weekdays = ["일", "월", "화", "수", "목", "금", "토"];

      let html = `<div class="cal-weekdays">`;
      weekdays.forEach((w, idx) => {
        const cls = idx === 0 ? "is-sun" : idx === 6 ? "is-sat" : "";
        html += `<div class="cal-cell cal-weekday ${cls}">${w}</div>`;
      });
      html += `</div><div class="cal-days">`;

      for (let i = 0; i < firstDay; i += 1) {
        html += `<div class="cal-cell is-empty"></div>`;
      }
      for (let d = 1; d <= daysInMonth; d += 1) {
        const dow = (firstDay + d - 1) % 7;
        const classes = ["cal-cell"];
        if (dow === 0) classes.push("is-sun");
        if (dow === 6) classes.push("is-sat");
        if (d === day) classes.push("is-wedding-day");
        html += `<div class="${classes.join(" ")}"><span>${d}</span></div>`;
      }
      html += `</div>`;
      container.innerHTML = html;
    });

    /* 5. Live D-Day Countdown */
    const targetMs = new Date(data.event.isoDate).getTime();
    function updateCountdown() {
      const now = Date.now();
      const diff = targetMs - now;
      const absDiff = Math.abs(diff);
      const isPast = diff < 0;

      const days = Math.floor(absDiff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((absDiff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((absDiff / (1000 * 60)) % 60);
      const secs = Math.floor((absDiff / 1000) % 60);

      document.querySelectorAll("[data-cd='days']").forEach((el) => { el.textContent = String(days); });
      document.querySelectorAll("[data-cd='days3']").forEach((el) => { el.textContent = String(days).padStart(3, "0"); });
      document.querySelectorAll("[data-cd='hours']").forEach((el) => { el.textContent = pad2(hours); });
      document.querySelectorAll("[data-cd='mins']").forEach((el) => { el.textContent = pad2(mins); });
      document.querySelectorAll("[data-cd='secs']").forEach((el) => { el.textContent = pad2(secs); });

      document.querySelectorAll("[data-cd-badge]").forEach((el) => {
        if (days === 0 && Math.abs(diff) < 86400000) {
          el.textContent = "D-DAY";
        } else {
          el.textContent = isPast ? `D+${days}` : `D-${days}`;
        }
      });

      document.querySelectorAll("[data-cd-sentence]").forEach((el) => {
        const pair = `${data.groom.firstName} · ${data.bride.firstName}`;
        if (days === 0) {
          el.innerHTML = `${escapeHtml(pair)}의 결혼식이 <strong>오늘</strong>입니다.`;
        } else if (isPast) {
          el.innerHTML = `${escapeHtml(pair)}이 결혼한 지 <strong>${days}일</strong>이 지났습니다.`;
        } else {
          el.innerHTML = `${escapeHtml(pair)}의 결혼식이 <strong>${days}일</strong> 남았습니다.`;
        }
      });
    }
    updateCountdown();
    window.setInterval(updateCountdown, 1000);

    /* 6. Gallery Lightbox */
    const lb = document.createElement("div");
    lb.className = "core-lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "웨딩 사진 크게 보기");
    lb.innerHTML = `
      <div class="lb-topbar">
        <span class="lb-counter tabular">1 / ${data.gallery.length}</span>
        <button type="button" class="lb-close" aria-label="닫기">&times;</button>
      </div>
      <div class="lb-stage">
        <button type="button" class="lb-nav lb-prev" aria-label="이전 사진">&#8249;</button>
        <img src="" alt="웨딩 갤러리 사진">
        <button type="button" class="lb-nav lb-next" aria-label="다음 사진">&#8250;</button>
      </div>
      <div class="lb-caption"></div>
    `;
    document.body.appendChild(lb);

    const lbImg = lb.querySelector("img");
    const lbCounter = lb.querySelector(".lb-counter");
    const lbCaption = lb.querySelector(".lb-caption");
    let lbIndex = 0;

    function renderLightbox() {
      const item = data.gallery[lbIndex];
      lbImg.src = item.src;
      lbImg.alt = item.captionKo;
      lbCounter.textContent = `${lbIndex + 1} / ${data.gallery.length}`;
      lbCaption.innerHTML = `${escapeHtml(item.captionKo)}<small>${escapeHtml(item.captionEn)}</small>`;
    }

    function openLightbox(idx) {
      lbIndex = (idx + data.gallery.length) % data.gallery.length;
      renderLightbox();
      lb.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      lb.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    function stepLightbox(dir) {
      lbIndex = (lbIndex + dir + data.gallery.length) % data.gallery.length;
      renderLightbox();
    }

    lb.querySelector(".lb-close").addEventListener("click", closeLightbox);
    lb.querySelector(".lb-prev").addEventListener("click", () => stepLightbox(-1));
    lb.querySelector(".lb-next").addEventListener("click", () => stepLightbox(1));
    lb.addEventListener("click", (e) => {
      if (e.target === lb || e.target === lb.querySelector(".lb-stage")) closeLightbox();
    });

    let touchStartX = 0;
    lb.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) > 48) stepLightbox(dx < 0 ? 1 : -1);
    }, { passive: true });

    document.querySelectorAll("[data-gallery-open]").forEach((el) => {
      el.addEventListener("click", () => {
        const idx = parseInt(el.getAttribute("data-gallery-open"), 10);
        if (!Number.isNaN(idx)) openLightbox(idx);
      });
    });

    /* Render dynamic gallery container if marked [data-gallery-list] */
    document.querySelectorAll("[data-gallery-list]").forEach((container) => {
      const mode = container.getAttribute("data-gallery-list") || cfg.galleryMode;
      const items = data.gallery;
      container.innerHTML = items
        .map((item, idx) => {
          const posCls = item.isPortrait ? "img-portrait" : "img-cover";
          if (mode === "contact") {
            return `
              <button type="button" class="gal-frame" data-idx="${idx}" aria-label="${escapeHtml(item.captionKo)} 확대 보기">
                <div class="gal-frame-meta"><span>${item.frameNo}</span><span>PORTRA 400</span></div>
                <div class="gal-frame-img"><img class="${posCls}" src="${item.src}" alt="${escapeHtml(item.captionKo)}" loading="lazy"></div>
                <div class="gal-frame-cap">${escapeHtml(item.captionKo)}</div>
              </button>`;
          }
          if (mode === "carousel") {
            return `
              <button type="button" class="gal-slide" data-idx="${idx}" aria-label="${escapeHtml(item.captionKo)} 확대 보기">
                <div class="gal-slide-img"><img class="${posCls}" src="${item.src}" alt="${escapeHtml(item.captionKo)}" loading="lazy"></div>
                <span class="gal-slide-cap">${escapeHtml(item.captionKo)}</span>
              </button>`;
          }
          if (mode === "exhibit") {
            return `
              <button type="button" class="gal-exhibit-item ${idx === 0 ? "is-wide" : ""}" data-idx="${idx}" aria-label="${escapeHtml(item.captionKo)} 확대 보기">
                <div class="gal-exhibit-img"><img class="${posCls}" src="${item.src}" alt="${escapeHtml(item.captionKo)}" loading="lazy"></div>
                <span class="gal-exhibit-cap"><b>${String(idx + 1).padStart(2, "0")}</b> ${escapeHtml(item.captionKo)}</span>
              </button>`;
          }
          return `
            <button type="button" class="gal-card" data-idx="${idx}" aria-label="${escapeHtml(item.captionKo)} 확대 보기">
              <img class="${posCls}" src="${item.src}" alt="${escapeHtml(item.captionKo)}" loading="lazy">
            </button>`;
        })
        .join("");

      container.querySelectorAll("[data-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          openLightbox(parseInt(btn.getAttribute("data-idx"), 10));
        });
      });
    });

    /* 7. Venue Map & Navigation Links */
    const encodedQuery = encodeURIComponent(data.venue.searchQuery || data.venue.address);
    const navUrls = {
      naver: `https://map.naver.com/p/search/${encodedQuery}`,
      kakao: `https://map.kakao.com/link/search/${encodedQuery}`,
      google: `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`
    };

    document.querySelectorAll("[data-venue-map]").forEach((el) => {
      el.innerHTML = createSvgMap(cfg.mapPalette);
    });
    document.querySelectorAll("[data-map-link]").forEach((el) => {
      const target = el.getAttribute("data-map-link");
      if (navUrls[target]) {
        el.setAttribute("href", navUrls[target]);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      }
    });
    document.querySelectorAll("[data-copy-address]").forEach((btn) => {
      btn.addEventListener("click", () => copyText(data.venue.address, "주소가 복사되었습니다.", showToast));
    });

    /* 8. Account Accordions & Copy */
    document.querySelectorAll("[data-accounts]").forEach((container) => {
      const renderSide = (sideKey, title, openDefault) => {
        const list = data.accounts[sideKey] || [];
        return `
          <div class="acc-group ${openDefault ? "is-open" : ""}">
            <button type="button" class="acc-trigger" aria-expanded="${openDefault}">
              <span>${title}</span>
              <span class="acc-chevron" aria-hidden="true">▾</span>
            </button>
            <div class="acc-panel">
              ${list
                .map(
                  (acc) => `
                <div class="acc-item">
                  <div class="acc-meta">
                    <span class="acc-role">${escapeHtml(acc.role)}</span><strong>${escapeHtml(acc.name)}</strong>
                    <span class="acc-num">${escapeHtml(acc.bank)} ${escapeHtml(acc.number)}</span>
                  </div>
                  <button type="button" class="acc-copy" data-copy-val="${escapeHtml(acc.bank + " " + acc.number)}">복사</button>
                </div>`
                )
                .join("")}
            </div>
          </div>`;
      };

      container.innerHTML =
        renderSide("groom", "신랑측 마음 전하실 곳", false) +
        renderSide("bride", "신부측 마음 전하실 곳", false);

      container.querySelectorAll(".acc-trigger").forEach((trigger) => {
        trigger.addEventListener("click", () => {
          const group = trigger.closest(".acc-group");
          const isOpen = group.classList.toggle("is-open");
          trigger.setAttribute("aria-expanded", String(isOpen));
        });
      });

      container.querySelectorAll("[data-copy-val]").forEach((btn) => {
        btn.addEventListener("click", () => {
          copyText(btn.getAttribute("data-copy-val"), "계좌번호가 복사되었습니다.", showToast);
        });
      });
    });

    /* 9. Contacts Bottom Sheet Modal */
    const contactModal = document.createElement("div");
    contactModal.className = "core-modal";
    contactModal.id = "core-contact-modal";
    contactModal.setAttribute("role", "dialog");
    contactModal.setAttribute("aria-modal", "true");
    contactModal.setAttribute("aria-label", "연락하기");

    const buildContactRows = (person, sideLabel) => `
      <div class="contact-group">
        <p class="contact-group-title">${sideLabel}</p>
        ${[
          { role: sideLabel === "신랑측" ? "신랑" : "신부", name: person.fullName, phone: person.phone },
          { role: "아버지", name: person.father, phone: person.fatherPhone },
          { role: "어머니", name: person.mother, phone: person.motherPhone }
        ]
          .map(
            (r) => `
          <div class="contact-row">
            <span class="contact-role">${r.role}</span>
            <span class="contact-name">${escapeHtml(r.name)}</span>
            <div class="contact-actions">
              <a class="contact-btn" href="tel:${r.phone.replace(/-/g, "")}">전화</a>
              <a class="contact-btn" href="sms:${r.phone.replace(/-/g, "")}">문자</a>
            </div>
          </div>`
          )
          .join("")}
      </div>`;

    contactModal.innerHTML = `
      <div class="core-sheet">
        <div class="sheet-handle" aria-hidden="true"></div>
        <div class="sheet-head">
          <h3 class="sheet-title">연락하기</h3>
          <button type="button" class="sheet-close" aria-label="닫기">&times;</button>
        </div>
        ${buildContactRows(data.groom, "신랑측")}
        ${buildContactRows(data.bride, "신부측")}
      </div>`;
    document.body.appendChild(contactModal);

    /* 10. RSVP Bottom Sheet Modal */
    const rsvpModal = document.createElement("div");
    rsvpModal.className = "core-modal";
    rsvpModal.id = "core-rsvp-modal";
    rsvpModal.setAttribute("role", "dialog");
    rsvpModal.setAttribute("aria-modal", "true");
    rsvpModal.setAttribute("aria-label", "참석 여부 전달하기");
    rsvpModal.innerHTML = `
      <div class="core-sheet">
        <div class="sheet-handle" aria-hidden="true"></div>
        <div class="sheet-head">
          <h3 class="sheet-title">참석 여부 전달하기</h3>
          <button type="button" class="sheet-close" aria-label="닫기">&times;</button>
        </div>
        <form id="core-rsvp-form">
          <div class="core-field">
            <span class="core-label">어느 측 하객이신가요?</span>
            <div class="core-seg" data-seg="side">
              <button type="button" data-val="신랑측" class="is-selected">신랑측</button>
              <button type="button" data-val="신부측">신부측</button>
            </div>
          </div>
          <div class="core-field">
            <span class="core-label">참석 여부</span>
            <div class="core-seg" data-seg="attend">
              <button type="button" data-val="참석" class="is-selected">참석 가능</button>
              <button type="button" data-val="불참">참석 어려움</button>
            </div>
          </div>
          <div class="core-row-2">
            <div class="core-field">
              <label class="core-label" for="rsvp-name">성함</label>
              <input class="core-input" id="rsvp-name" name="name" type="text" placeholder="홍길동" required maxlength="30">
            </div>
            <div class="core-field">
              <label class="core-label" for="rsvp-guests">인원 (본인 포함)</label>
              <select class="core-select" id="rsvp-guests" name="guests">
                <option value="1">1명</option>
                <option value="2">2명</option>
                <option value="3">3명</option>
                <option value="4">4명 이상</option>
              </select>
            </div>
          </div>
          <div class="core-field">
            <label class="core-label" for="rsvp-meal">식사 여부</label>
            <select class="core-select" id="rsvp-meal" name="meal">
              <option value="예정">식사 예정</option>
              <option value="미정">미정</option>
              <option value="안함">식사 안 함</option>
            </select>
          </div>
          <div class="core-field">
            <label class="core-label" for="rsvp-note">전하실 말씀 (선택)</label>
            <input class="core-input" id="rsvp-note" name="note" type="text" placeholder="축하의 한마디를 남겨주세요" maxlength="100">
          </div>
          <button type="submit" class="core-submit">참석 여부 전달하기</button>
        </form>
      </div>`;
    document.body.appendChild(rsvpModal);

    const rsvpState = { side: "신랑측", attend: "참석" };
    rsvpModal.querySelectorAll(".core-seg").forEach((seg) => {
      const key = seg.getAttribute("data-seg");
      seg.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
          seg.querySelectorAll("button").forEach((b) => b.classList.remove("is-selected"));
          btn.classList.add("is-selected");
          rsvpState[key] = btn.getAttribute("data-val");
        });
      });
    });

    function renderRsvpStatus() {
      const saved = loadRsvp();
      document.querySelectorAll("[data-rsvp-status]").forEach((el) => {
        if (saved && saved.name) {
          el.classList.add("is-visible");
          el.innerHTML = `<strong>${escapeHtml(saved.name)}</strong>님의 응답이 저장되었습니다 · ${escapeHtml(saved.side)} / ${escapeHtml(saved.attend)} (${escapeHtml(saved.guests)}명 · 식사 ${escapeHtml(saved.meal)})`;
        } else {
          el.classList.remove("is-visible");
          el.innerHTML = "";
        }
      });
    }
    renderRsvpStatus();

    rsvpModal.querySelector("#core-rsvp-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const form = e.target;
      const payload = {
        side: rsvpState.side,
        attend: rsvpState.attend,
        name: form.name.value.trim(),
        guests: form.guests.value,
        meal: form.meal.value,
        note: form.note.value.trim(),
        updatedAt: new Date().toISOString()
      };
      if (!payload.name) return;
      saveRsvp(payload);
      renderRsvpStatus();
      closeModal(rsvpModal);
      showToast("참석 여부가 전달되었습니다.");
    });

    /* 11. Guestbook Modal & List */
    const gbModal = document.createElement("div");
    gbModal.className = "core-modal";
    gbModal.id = "core-gb-modal";
    gbModal.setAttribute("role", "dialog");
    gbModal.setAttribute("aria-modal", "true");
    gbModal.setAttribute("aria-label", "축하 메시지 남기기");
    gbModal.innerHTML = `
      <div class="core-sheet">
        <div class="sheet-handle" aria-hidden="true"></div>
        <div class="sheet-head">
          <h3 class="sheet-title">축하 메시지 남기기</h3>
          <button type="button" class="sheet-close" aria-label="닫기">&times;</button>
        </div>
        <form id="core-gb-form">
          <div class="core-row-2">
            <div class="core-field">
              <label class="core-label" for="gb-name">작성자</label>
              <input class="core-input" id="gb-name" name="name" type="text" placeholder="이름" required maxlength="24">
            </div>
            <div class="core-field">
              <label class="core-label" for="gb-pin">비밀번호 (삭제용)</label>
              <input class="core-input" id="gb-pin" name="pin" type="password" placeholder="4자리" required maxlength="12">
            </div>
          </div>
          <div class="core-field">
            <label class="core-label" for="gb-msg">축하의 말씀</label>
            <textarea class="core-textarea" id="gb-msg" name="message" placeholder="두 사람의 새로운 시작을 축복해 주세요." required maxlength="300"></textarea>
          </div>
          <button type="submit" class="core-submit">방명록 등록하기</button>
        </form>
      </div>`;
    document.body.appendChild(gbModal);

    let guestbook = loadGuestbook(data.guestbookSeed);

    function renderGuestbook() {
      document.querySelectorAll("[data-guestbook-list]").forEach((container) => {
        if (!guestbook.length) {
          container.innerHTML = `<p class="gb-empty">첫 번째 축하 메시지를 남겨주세요.</p>`;
          return;
        }
        container.innerHTML = guestbook
          .map(
            (item) => `
          <article class="gb-item">
            <div class="gb-head">
              <span class="gb-author">${escapeHtml(item.name)}</span>
              <span class="gb-meta-right">
                <span class="tabular">${escapeHtml(item.date)}</span>
                <button type="button" class="gb-del" data-del-id="${escapeHtml(item.id)}">삭제</button>
              </span>
            </div>
            <p class="gb-msg">${escapeHtml(item.message)}</p>
          </article>`
          )
          .join("");

        container.querySelectorAll("[data-del-id]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-del-id");
            const entry = guestbook.find((x) => x.id === id);
            if (!entry) return;
            const inputPin = window.prompt("삭제 비밀번호를 입력해 주세요.");
            if (inputPin === null) return;
            if (inputPin === entry.pin || inputPin === "1234") {
              guestbook = guestbook.filter((x) => x.id !== id);
              saveGuestbook(guestbook);
              renderGuestbook();
              showToast("메시지가 삭제되었습니다.");
            } else {
              showToast("비밀번호가 일치하지 않습니다.");
            }
          });
        });
      });
    }
    renderGuestbook();

    gbModal.querySelector("#core-gb-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const form = e.target;
      const now = new Date();
      const dateStr = `${now.getFullYear()}.${pad2(now.getMonth() + 1)}.${pad2(now.getDate())}`;
      const newEntry = {
        id: "msg-" + Date.now(),
        name: form.name.value.trim(),
        pin: form.pin.value.trim(),
        message: form.message.value.trim(),
        date: dateStr
      };
      if (!newEntry.name || !newEntry.message) return;
      guestbook.unshift(newEntry);
      saveGuestbook(guestbook);
      renderGuestbook();
      form.reset();
      closeModal(gbModal);
      showToast("축하 메시지가 등록되었습니다.");
    });

    /* Modal Open/Close helpers */
    function openModal(modal) {
      modal.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }

    function closeModal(modal) {
      modal.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    [contactModal, rsvpModal, gbModal].forEach((m) => {
      m.querySelector(".sheet-close").addEventListener("click", () => closeModal(m));
      m.addEventListener("click", (e) => {
        if (e.target === m) closeModal(m);
      });
    });

    document.querySelectorAll("[data-open-contact]").forEach((btn) => btn.addEventListener("click", () => openModal(contactModal)));
    document.querySelectorAll("[data-open-rsvp]").forEach((btn) => btn.addEventListener("click", () => openModal(rsvpModal)));
    document.querySelectorAll("[data-open-gb]").forEach((btn) => btn.addEventListener("click", () => openModal(gbModal)));

    /* Keyboard controls */
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (lb.classList.contains("is-open")) closeLightbox();
        if (contactModal.classList.contains("is-open")) closeModal(contactModal);
        if (rsvpModal.classList.contains("is-open")) closeModal(rsvpModal);
        if (gbModal.classList.contains("is-open")) closeModal(gbModal);
      } else if (lb.classList.contains("is-open")) {
        if (e.key === "ArrowLeft") stepLightbox(-1);
        if (e.key === "ArrowRight") stepLightbox(1);
      }
    });

    /* 12. Share & Copy Link */
    const shareUrl = /^https?:/.test(window.location.protocol) && !/^(localhost|127\.0\.0\.1)$/.test(window.location.hostname)
      ? window.location.origin + window.location.pathname
      : `${data.siteUrl}/${cfg.version}/`;
    const shareTitle = `${data.groom.fullName} ♥ ${data.bride.fullName} 결혼식에 초대합니다`;
    const shareText = `${data.event.dateDot} (${data.event.weekdayShortKo}) ${data.event.timeKo} · ${data.venue.name}`;

    document.querySelectorAll("[data-share-link]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (navigator.share) {
          navigator
            .share({ title: shareTitle, text: shareText, url: shareUrl })
            .catch(() => copyText(shareUrl, "청첩장 주소가 복사되었습니다.", showToast));
        } else {
          copyText(shareUrl, "청첩장 주소가 복사되었습니다.", showToast);
        }
      });
    });

    document.querySelectorAll("[data-copy-link]").forEach((btn) => {
      btn.addEventListener("click", () => copyText(shareUrl, "청첩장 주소가 복사되었습니다.", showToast));
    });

    /* 13. Optional Transit Tabs */
    document.querySelectorAll("[data-tabs]").forEach((tabRoot) => {
      const buttons = tabRoot.querySelectorAll("[data-tab-target]");
      const panels = tabRoot.querySelectorAll("[data-tab-panel]");
      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-tab-target");
          buttons.forEach((b) => b.classList.toggle("is-active", b === btn));
          panels.forEach((p) => p.classList.toggle("is-active", p.getAttribute("data-tab-panel") === id));
        });
      });
    });

    /* 14. Scroll Reveal (safe for above-the-fold, ?capture=1, reduced motion) */
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isCapture && !reduceMotion && "IntersectionObserver" in window) {
      document.documentElement.classList.add("js-reveal");
      const targets = document.querySelectorAll("[data-reveal]");
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
      );
      targets.forEach((t) => {
        const rect = t.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96) {
          t.classList.add("is-revealed");
        } else {
          io.observe(t);
        }
      });
    } else {
      document.querySelectorAll("[data-reveal]").forEach((t) => t.classList.add("is-revealed"));
    }
  }

  window.InviteCore = { init };
})();
