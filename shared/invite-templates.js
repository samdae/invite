/**
 * 모바일 청첩장 슬라이드 / 스토리 / 스택 / 탭 / 아코디언 보조 엔진
 * (v6 ~ v20 템플릿 전용 · 외부 라이브러리 0개 · 터치 친화)
 */
(function () {
  "use strict";

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function isInteractiveTarget(target) {
    return !!(
      target &&
      target.closest &&
      target.closest(
        "a, button, input, select, textarea, label, [data-no-story], .acc-trigger, .acc-copy, .map-nav-btn, .gal-card, .gal-slide, .core-modal, .core-lightbox, .proto-switcher, .bgm-toggle"
      )
    );
  }

  /* 1. Vertical Snap Reel (v6) */
  function initVerticalSnap(root) {
    const scroller = root.querySelector("[data-vsnap-track]");
    if (!scroller) return;
    const slides = Array.from(scroller.querySelectorAll("[data-vsnap-slide]"));
    const dots = Array.from(root.querySelectorAll("[data-vsnap-dot]"));
    const counter = root.querySelector("[data-vsnap-counter]");
    let current = 0;

    function setActive(idx) {
      current = Math.max(0, Math.min(slides.length - 1, idx));
      dots.forEach((d, i) => d.classList.toggle("is-active", i === current));
      if (counter) counter.textContent = `${pad2(current + 1)} / ${pad2(slides.length)}`;
    }

    dots.forEach((d, i) => {
      d.addEventListener("click", () => {
        slides[i].scrollIntoView({ behavior: "smooth", block: "start" });
        setActive(i);
      });
    });

    root.querySelectorAll("[data-vsnap-go]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-vsnap-go");
        const nextIdx = val === "next" ? current + 1 : val === "prev" ? current - 1 : parseInt(val, 10);
        if (!Number.isNaN(nextIdx) && slides[nextIdx]) {
          slides[nextIdx].scrollIntoView({ behavior: "smooth", block: "start" });
          setActive(nextIdx);
        }
      });
    });

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const i = slides.indexOf(entry.target);
              if (i >= 0) setActive(i);
            }
          });
        },
        { root: scroller, threshold: 0.55 }
      );
      slides.forEach((s) => io.observe(s));
    }

    setActive(0);
  }

  /* 2. Horizontal Snap Deck (v7, v10, v11, v17) */
  function initHorizontalDeck(root) {
    const track = root.querySelector("[data-hdeck-track]");
    if (!track) return;
    const slides = Array.from(track.querySelectorAll("[data-hdeck-slide]"));
    const tabs = Array.from(root.querySelectorAll("[data-hdeck-tab]"));
    const dots = Array.from(root.querySelectorAll("[data-hdeck-dot]"));
    const counter = root.querySelector("[data-hdeck-counter]");
    let current = 0;

    function updateUI(idx) {
      current = Math.max(0, Math.min(slides.length - 1, idx));
      tabs.forEach((t, i) => t.classList.toggle("is-active", i === current));
      dots.forEach((d, i) => d.classList.toggle("is-active", i === current));
      if (counter) counter.textContent = `${pad2(current + 1)} / ${pad2(slides.length)}`;
    }

    function goTo(idx) {
      const clamped = Math.max(0, Math.min(slides.length - 1, idx));
      const slide = slides[clamped];
      if (!slide) return;
      const left = slide.offsetLeft - track.offsetLeft - Math.max(0, (track.clientWidth - slide.clientWidth) / 2);
      track.scrollTo({ left, behavior: "smooth" });
      updateUI(clamped);
    }

    tabs.forEach((t, i) => t.addEventListener("click", () => goTo(i)));
    dots.forEach((d, i) => d.addEventListener("click", () => goTo(i)));
    root.querySelectorAll("[data-hdeck-prev]").forEach((b) => b.addEventListener("click", () => goTo(current - 1)));
    root.querySelectorAll("[data-hdeck-next]").forEach((b) => b.addEventListener("click", () => goTo(current + 1)));
    root.querySelectorAll("[data-hdeck-go]").forEach((b) => {
      b.addEventListener("click", () => goTo(parseInt(b.getAttribute("data-hdeck-go"), 10)));
    });

    let scrollTimer = null;
    track.addEventListener(
      "scroll",
      () => {
        if (scrollTimer) window.clearTimeout(scrollTimer);
        scrollTimer = window.setTimeout(() => {
          const center = track.scrollLeft + track.clientWidth / 2;
          let best = 0;
          let bestDist = Infinity;
          slides.forEach((s, i) => {
            const sc = s.offsetLeft - track.offsetLeft + s.clientWidth / 2;
            const d = Math.abs(center - sc);
            if (d < bestDist) {
              bestDist = d;
              best = i;
            }
          });
          updateUI(best);
        }, 70);
      },
      { passive: true }
    );

    updateUI(0);
  }

  /* 3. Instagram Story Viewer (v8) */
  function initStoryDeck(root) {
    const slides = Array.from(root.querySelectorAll("[data-story-slide]"));
    const bars = Array.from(root.querySelectorAll("[data-story-bar]"));
    const pills = Array.from(root.querySelectorAll("[data-story-jump]"));
    const stage = root.querySelector("[data-story-stage]");
    if (!slides.length) return;
    let current = 0;

    function show(idx) {
      current = Math.max(0, Math.min(slides.length - 1, idx));
      slides.forEach((s, i) => {
        s.classList.toggle("is-active", i === current);
      });
      bars.forEach((b, i) => {
        b.classList.toggle("is-done", i < current);
        b.classList.toggle("is-active", i === current);
      });
      pills.forEach((p, i) => {
        p.classList.toggle("is-active", i === current);
      });
    }

    pills.forEach((p) => {
      p.addEventListener("click", (e) => {
        e.stopPropagation();
        show(parseInt(p.getAttribute("data-story-jump"), 10));
      });
    });

    if (stage) {
      let sx = 0;
      let sy = 0;
      stage.addEventListener(
        "touchstart",
        (e) => {
          sx = e.changedTouches[0].clientX;
          sy = e.changedTouches[0].clientY;
        },
        { passive: true }
      );
      stage.addEventListener(
        "touchend",
        (e) => {
          const dx = e.changedTouches[0].clientX - sx;
          const dy = e.changedTouches[0].clientY - sy;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
            show(current + (dx < 0 ? 1 : -1));
          }
        },
        { passive: true }
      );

      stage.addEventListener("click", (e) => {
        if (isInteractiveTarget(e.target)) return;
        const rect = stage.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width;
        if (relX < 0.32) show(current - 1);
        else if (relX > 0.68) show(current + 1);
      });
    }

    root.querySelectorAll("[data-story-prev]").forEach((b) => b.addEventListener("click", () => show(current - 1)));
    root.querySelectorAll("[data-story-next]").forEach((b) => b.addEventListener("click", () => show(current + 1)));

    show(0);
  }

  /* 4. 3D Stacked Card Deck (v9) */
  function initCardStack(root) {
    const cards = Array.from(root.querySelectorAll("[data-stack-card]"));
    const pills = Array.from(root.querySelectorAll("[data-stack-go]"));
    const counter = root.querySelector("[data-stack-counter]");
    const deck = root.querySelector("[data-stack-deck]");
    if (!cards.length) return;
    let current = 0;

    function render() {
      cards.forEach((c, i) => {
        const diff = i - current;
        c.classList.remove("is-current", "is-next-1", "is-next-2", "is-behind", "is-past");
        if (diff === 0) c.classList.add("is-current");
        else if (diff === 1) c.classList.add("is-next-1");
        else if (diff === 2) c.classList.add("is-next-2");
        else if (diff > 2) c.classList.add("is-behind");
        else c.classList.add("is-past");
      });
      pills.forEach((p, i) => p.classList.toggle("is-active", i === current));
      if (counter) counter.textContent = `${pad2(current + 1)} / ${pad2(cards.length)}`;
    }

    function go(idx) {
      current = (idx + cards.length) % cards.length;
      render();
    }

    pills.forEach((p) => {
      p.addEventListener("click", () => go(parseInt(p.getAttribute("data-stack-go"), 10)));
    });
    root.querySelectorAll("[data-stack-prev]").forEach((b) => b.addEventListener("click", () => go(current - 1)));
    root.querySelectorAll("[data-stack-next]").forEach((b) => b.addEventListener("click", () => go(current + 1)));

    if (deck) {
      let sx = 0;
      let sy = 0;
      deck.addEventListener(
        "touchstart",
        (e) => {
          sx = e.changedTouches[0].clientX;
          sy = e.changedTouches[0].clientY;
        },
        { passive: true }
      );
      deck.addEventListener(
        "touchend",
        (e) => {
          if (isInteractiveTarget(e.target)) return;
          const dx = e.changedTouches[0].clientX - sx;
          const dy = e.changedTouches[0].clientY - sy;
          if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy)) {
            go(current + (dx < 0 ? 1 : -1));
          }
        },
        { passive: true }
      );
    }

    render();
  }

  /* 5. Multi-View Instant Tab Switcher (v13, v15, v18, v19) */
  function initViewTabs(root) {
    const triggers = Array.from(root.querySelectorAll("[data-view-tab]"));
    const views = Array.from(root.querySelectorAll("[data-view-panel]"));
    if (!triggers.length || !views.length) return;

    function activate(name) {
      triggers.forEach((t) => t.classList.toggle("is-active", t.getAttribute("data-view-tab") === name));
      views.forEach((v) => {
        const active = v.getAttribute("data-view-panel") === name;
        v.classList.toggle("is-active", active);
        if (active && v.scrollTop) v.scrollTop = 0;
      });
      root.dispatchEvent(new CustomEvent("viewchange", { detail: { name } }));
    }

    triggers.forEach((t) => {
      t.addEventListener("click", () => activate(t.getAttribute("data-view-tab")));
    });

    const initial = triggers.find((t) => t.classList.contains("is-active")) || triggers[0];
    activate(initial.getAttribute("data-view-tab"));
  }

  /* 6. Single-Open Folder Accordion (v14) */
  function initSingleAccordion(root) {
    const items = Array.from(root.querySelectorAll("[data-drawer]"));
    items.forEach((item) => {
      const btn = item.querySelector("[data-drawer-trigger]");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const wasOpen = item.classList.contains("is-open");
        items.forEach((other) => {
          other.classList.remove("is-open");
          const ob = other.querySelector("[data-drawer-trigger]");
          if (ob) ob.setAttribute("aria-expanded", "false");
        });
        if (!wasOpen) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  window.InviteTemplates = {
    initVerticalSnap,
    initHorizontalDeck,
    initStoryDeck,
    initCardStack,
    initViewTabs,
    initSingleAccordion
  };
})();
