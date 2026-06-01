/* =========================================================
   Raza Hamid — Portfolio interactions
   ========================================================= */
(function () {
  "use strict";

  window.__rhInit = true;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Page enter ---- */
  function markLoaded() { document.body.classList.add("loaded"); }
  if (document.readyState === "complete") markLoaded();
  else window.addEventListener("load", markLoaded);
  // Fallback so content never stays hidden
  setTimeout(markLoaded, 600);

  document.addEventListener("DOMContentLoaded", function () {
    /* ---- Hero entrance ---- */
    const hero = document.querySelector(".hero");
    if (hero) requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add("ready")));

    /* ---- Sticky nav + scroll progress ---- */
    const nav = document.querySelector(".nav");
    const progress = document.querySelector(".progress");
    function onScroll() {
      const y = window.scrollY || window.pageYOffset;
      if (nav) nav.classList.toggle("is-stuck", y > 8);
      if (progress) {
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        const p = max > 0 ? y / max : 0;
        progress.style.transform = "scaleX(" + p + ")";
      }
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    /* ---- Mobile menu ---- */
    const toggle = document.querySelector(".nav__toggle");
    const links = document.querySelector(".nav__links");
    if (toggle && links) {
      toggle.addEventListener("click", function () {
        const open = document.body.classList.toggle("menu-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      links.querySelectorAll("a").forEach(a =>
        a.addEventListener("click", () => {
          document.body.classList.remove("menu-open");
          toggle.setAttribute("aria-expanded", "false");
        })
      );
    }

    /* ---- Reveal on scroll ---- */
    const reveals = document.querySelectorAll("[data-reveal]");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      reveals.forEach(el => el.classList.add("in"));
    } else {
      const io = new IntersectionObserver((entries, obs) => {
        entries.forEach(e => {
          if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
      reveals.forEach(el => io.observe(el));
    }

    /* ---- Count-up stats ---- */
    const counters = document.querySelectorAll("[data-count]");
    function animateCount(el) {
      const target = parseFloat(el.getAttribute("data-count"));
      const decimals = (el.getAttribute("data-dec") || "0") | 0;
      const dur = 1500;
      const start = performance.now();
      function frame(now) {
        const t = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = target * eased;
        el.textContent = val.toFixed(decimals);
        if (t < 1) requestAnimationFrame(frame);
        else el.textContent = target.toFixed(decimals);
      }
      requestAnimationFrame(frame);
    }
    if (counters.length) {
      if (reduceMotion || !("IntersectionObserver" in window)) {
        counters.forEach(el => {
          const d = (el.getAttribute("data-dec") || "0") | 0;
          el.textContent = parseFloat(el.getAttribute("data-count")).toFixed(d);
        });
      } else {
        const cio = new IntersectionObserver((entries, obs) => {
          entries.forEach(e => {
            if (e.isIntersecting) { animateCount(e.target); obs.unobserve(e.target); }
          });
        }, { threshold: 0.6 });
        counters.forEach(el => cio.observe(el));
      }
    }

    /* ---- Subtle page-leave transition on internal links ---- */
    if (!reduceMotion) {
      document.querySelectorAll('a[href$=".html"]').forEach(a => {
        a.addEventListener("click", function (ev) {
          const url = new URL(a.href, location.href);
          if (url.origin !== location.origin) return;
          if (a.target === "_blank" || ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
          if (url.pathname === location.pathname) return;
          ev.preventDefault();
          document.body.classList.add("leaving");
          setTimeout(() => { window.location.href = a.href; }, 300);
        });
      });
    }

    /* ---- Copy-to-clipboard on contact methods ---- */
    document.querySelectorAll("[data-copy]").forEach(el => {
      el.addEventListener("click", function (ev) {
        const text = el.getAttribute("data-copy");
        if (navigator.clipboard && text) {
          ev.preventDefault();
          navigator.clipboard.writeText(text).then(() => {
            const note = el.querySelector(".cmethod__go");
            if (note) {
              const prev = note.textContent;
              note.textContent = "Copied";
              setTimeout(() => { note.textContent = prev; }, 1400);
            }
          });
        }
      });
    });

    /* ---- Contact form -> mailto compose ---- */
    const form = document.querySelector("[data-mailform]");
    if (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        const to = form.getAttribute("data-mailform");
        const name = (form.querySelector("#cf-name") || {}).value || "";
        const email = (form.querySelector("#cf-email") || {}).value || "";
        const msg = (form.querySelector("#cf-msg") || {}).value || "";
        const subject = encodeURIComponent("Portfolio enquiry — " + (name || "Hello"));
        const body = encodeURIComponent(
          (msg || "") + "\n\n— " + (name || "") + (email ? " (" + email + ")" : "")
        );
        window.location.href = "mailto:" + to + "?subject=" + subject + "&body=" + body;
      });
    }

    /* ---- Footer year ---- */
    const yr = document.querySelector("[data-year]");
    if (yr) yr.textContent = new Date().getFullYear();
  });
})();
