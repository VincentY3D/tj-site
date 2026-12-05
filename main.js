/* ==========================================================================
   Team Jankowski — 2027 refresh
   Theme switch, navigation, reveals, marquee, lightbox.
   ========================================================================== */

(() => {
  "use strict";

  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const isReduced = () => reduceMotion.matches;

  /* Page loader ------------------------------------------------------------- */
  const loader = document.getElementById("loader");

  if (loader) {
    const fill = loader.querySelector(".loader-fill");
    const percent = loader.querySelector(".loader-percent");
    const minDuration = isReduced() ? 300 : 1000;
    const maxDuration = isReduced() ? 900 : 2600;
    const start = performance.now();
    let loaded = document.readyState === "complete";

    window.addEventListener("load", () => { loaded = true; }, { once: true });

    const finish = () => {
      loader.classList.add("is-done");
      window.setTimeout(() => loader.remove(), 700);
    };

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / minDuration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      let value = loaded ? eased * 100 : Math.min(92, eased * 100);
      if (elapsed >= maxDuration) value = 100;

      if (fill) fill.style.transform = `scaleX(${value / 100})`;
      if (percent) percent.textContent = String(Math.round(value)).padStart(2, "0");

      if (value >= 100) {
        finish();
        return;
      }
      window.requestAnimationFrame(tick);
    };

    window.requestAnimationFrame(tick);
  }

  /* Theme ------------------------------------------------------------------ */
  const themeToggle = document.querySelector(".theme-toggle");
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (theme) => {
    if (theme === "dark") root.dataset.theme = "dark";
    else delete root.dataset.theme;

    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "dark" ? "#12110d" : "#f3f0e8");
    }

    if (themeToggle) {
      const isDark = theme === "dark";
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.setAttribute("aria-label", isDark ? "Włącz tryb jasny" : "Włącz tryb ciemny");
    }
  };

  applyTheme(root.dataset.theme === "dark" ? "dark" : "light");

  themeToggle?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem("tj-theme", next);
    } catch (e) {}
  });

  /* Header + back to top ---------------------------------------------------- */
  const header = document.querySelector(".site-header");
  const toTop = document.querySelector(".to-top");
  let scrollQueued = false;

  const onScroll = () => {
    scrollQueued = false;
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
    if (toTop) toTop.classList.toggle("is-visible", window.scrollY > 600);
  };

  window.addEventListener(
    "scroll",
    () => {
      if (scrollQueued) return;
      scrollQueued = true;
      window.requestAnimationFrame(onScroll);
    },
    { passive: true }
  );
  onScroll();

  toTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: isReduced() ? "auto" : "smooth" });
  });

  /* Mobile menu ------------------------------------------------------------- */
  const menu = document.getElementById("mobile-menu");
  const menuBtn = document.querySelector(".menu-btn");
  const menuLabel = menuBtn?.querySelector(".menu-btn__text");

  const setMenu = (open) => {
    if (!menu || !menuBtn) return;
    menu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-hidden", String(!open));
    menu.toggleAttribute("inert", !open);
    if (menuLabel) menuLabel.textContent = open ? "Zamknij" : "Menu";

    if (open) {
      menu.querySelector("a")?.focus({ preventScroll: true });
    } else if (menu.contains(document.activeElement)) {
      menuBtn.focus({ preventScroll: true });
    }
  };

  if (menu && menuBtn) {
    menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("is-open")) setMenu(false);
    });

    window.matchMedia("(min-width: 1025px)").addEventListener("change", (event) => {
      if (event.matches && menu.classList.contains("is-open")) setMenu(false);
    });
  }

  /* Reveal on scroll --------------------------------------------------------- */
  const revealTargets = document.querySelectorAll("[data-reveal]");

  document.querySelectorAll(".service-card").forEach((el, index) => {
    el.style.setProperty("--i", String(index % 4));
  });

  if (!("IntersectionObserver" in window) || isReduced()) {
    revealTargets.forEach((el) => el.classList.add("is-in"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealTargets.forEach((el) => observer.observe(el));
  }

  /* Marquee: duplicate the group for a seamless loop ------------------------- */
  const marqueeTrack = document.getElementById("marquee-track");
  const marqueeGroup = marqueeTrack?.querySelector(".marquee-group");
  if (marqueeTrack && marqueeGroup) {
    marqueeTrack.appendChild(marqueeGroup.cloneNode(true));
  }

  /* Current year ------------------------------------------------------------- */
  const year = String(new Date().getFullYear());
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = year;
  });

  /* Lightbox (gallery page) -------------------------------------------------- */
  const lightbox = document.getElementById("lightbox");

  if (lightbox) {
    const images = Array.from(document.querySelectorAll(".gallery-item img"));
    const lightboxImg = lightbox.querySelector(".lightbox-img");
    const counter = lightbox.querySelector(".lightbox-counter");
    const closeBtn = lightbox.querySelector(".lightbox-close");
    const prevBtn = lightbox.querySelector(".lightbox-arrow.prev");
    const nextBtn = lightbox.querySelector(".lightbox-arrow.next");

    let index = 0;
    let lastFocus = null;

    const show = (next) => {
      if (!images.length) return;
      index = (next + images.length) % images.length;
      lightboxImg.src = images[index].src;
      lightboxImg.alt = images[index].alt;
      if (counter) counter.textContent = `${index + 1} / ${images.length}`;
    };

    const open = (next, trigger) => {
      lastFocus = trigger || null;
      show(next);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeBtn?.focus({ preventScroll: true });
    };

    const close = () => {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      lightboxImg.src = "";
      document.body.style.overflow = "";
      lastFocus?.focus({ preventScroll: true });
    };

    images.forEach((img, i) => {
      const item = img.closest(".gallery-item");
      if (!item) return;
      item.setAttribute("role", "button");
      item.setAttribute("aria-label", `Powiększ zdjęcie ${i + 1}`);
      item.addEventListener("click", () => open(i, item));
      item.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        open(i, item);
      });
    });

    closeBtn?.addEventListener("click", close);
    prevBtn?.addEventListener("click", () => show(index - 1));
    nextBtn?.addEventListener("click", () => show(index + 1));

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) close();
    });

    document.addEventListener("keydown", (event) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") show(index - 1);
      if (event.key === "ArrowRight") show(index + 1);
    });
  }
})();
