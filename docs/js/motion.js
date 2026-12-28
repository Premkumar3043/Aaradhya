import Anim from "./animations";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get(k) {
    try {
      return sessionStorage.getItem(k);
    } catch (e) {
      return null;
    }
  },
  set(k, v) {
    try {
      sessionStorage.setItem(k, v);
    } catch (e) {}
  },
};

export function initMotion() {
  const introWord = $("#introWord");
  if (introWord && typeof gsap !== "undefined") {
    const introLabel = introWord.textContent.trim();
    introWord.textContent = "";
    [...introLabel].forEach((char, index) => {
      const span = document.createElement("span");
      span.className = "intro-char";
      span.textContent = char;
      span.style.setProperty("--char-index", index);
      introWord.appendChild(span);
    });
  }

  /* ---------- Intro ---------- */
  let introCtl;
  function startSite() {
    Anim.initSmoothScroll();
    Anim.heroIn();
  }
  (function initIntro() {
    const overlay = $("#intro");
    if (store.get("aaradhya-lotus-sequence-v7")) {
      overlay.remove();
      document.body.classList.remove("is-intro");
      startSite();
      return;
    }
    introCtl = Anim.intro(startSite);
    let closed = false;
    const close = () => {
      if (closed) return;
      closed = true;
      store.set("aaradhya-lotus-sequence-v7", "1");
      introCtl.out();
    };
    $("#introBegin").addEventListener("click", close);
    $("#introSkip").addEventListener("click", close);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
    $("#introBegin").focus({ preventScroll: true });
  })();

  /* ---------- Header, progress, floating actions ---------- */
  const header = $("#header"),
    fab = $("#fab"),
    progress = $("#progress");
  function onScroll() {
    const y = window.scrollY,
      max = document.documentElement.scrollHeight - innerHeight;
    header.classList.toggle("scrolled", y > 40);
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    const plan = $("#plan").getBoundingClientRect();
    const inPlan = plan.top < innerHeight * 0.6 && plan.bottom > innerHeight * 0.3;
    fab.classList.toggle("show", y > innerHeight * 0.8 && !inPlan);
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  $("#toTop").addEventListener("click", () => Anim.scrollTo(0, { duration: 1.15 }));

  const nav = $("#nav"),
    menuBtn = $("#menuBtn");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
    Anim.setScrollStopped(open);
  }
  menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });

  /* Active nav link */
  const navLinks = $$(".nav a");
  const secObs = new IntersectionObserver(
    (es) =>
      es.forEach((en) => {
        if (en.isIntersecting)
          navLinks.forEach((a) =>
            a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id),
          );
      }),
    { rootMargin: "-45% 0px -50% 0px" },
  );
  ["home", "temples", "packages", "how", "about", "help"].forEach((id) => secObs.observe($("#" + id)));

  /* ---------- Hero extras ---------- */
  $$("#heroTitle .line").forEach((l) => {
    l.innerHTML = l.textContent
      .split(" ")
      .map((w) => `<span class="w"><i>${w}</i></span>`)
      .join(" ");
  });
  (function heroFx() {
    const hero = $(".hero");
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--gx", e.clientX - r.left + "px");
      hero.style.setProperty("--gy", e.clientY - r.top + "px");
    });
    let petals = "";
    for (let i = 0; i < 16; i++)
      petals += `<path d="M300 300 C270 230 270 130 300 70 C330 130 330 230 300 300Z" transform="rotate(${i * 22.5} 300 300)"/>`;
    $(".hero-scene").insertAdjacentHTML(
      "afterbegin",
      `<svg class="mandala hero-mandala" viewBox="0 0 600 600" fill="none" stroke="#C49A48" stroke-width="1" stroke-opacity=".35">${petals}<circle cx="300" cy="300" r="60"/><circle cx="300" cy="300" r="230"/><circle cx="300" cy="300" r="290"/></svg>`,
    );
  })();
  /* spotlight + magnetic */
  document.addEventListener("pointermove", (e) => {
    const c = e.target.closest(".dest, .t-card, .pkg");
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px");
    c.style.setProperty("--my", e.clientY - r.top + "px");
  });
  if (
    typeof gsap !== "undefined" &&
    matchMedia("(hover:hover) and (prefers-reduced-motion: no-preference)").matches
  ) {
    $$(".btn-gold, .hero-cta .btn, .final .btn").forEach((b) => {
      const x = gsap.quickTo(b, "x", { duration: 0.4, ease: "power3" }),
        y = gsap.quickTo(b, "y", { duration: 0.4, ease: "power3" });
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * 0.25);
        y((e.clientY - r.top - r.height / 2) * 0.35);
      });
      b.addEventListener("pointerleave", () => {
        x(0);
        y(0);
      });
    });
  }
  $("#heroTemple").innerHTML = (() => {
    const g = (x, scale) => {
      let s = "",
        y = 760,
        w = 300;
      s += `<rect x="${x - w / 2 - 24}" y="${y}" width="${w + 48}" height="30" fill="#120a0b"/>`;
      for (let i = 0; i < 9; i++) {
        const h = 40,
          w2 = w - i * 28;
        y -= h;
        s += `<path d="M${x - w2 / 2} ${y + h} L${x - w2 / 2 + 9} ${y} H${x + w2 / 2 - 9} L${x + w2 / 2} ${y + h}Z" fill="#150c0d" stroke="#C49A48" stroke-opacity=".7"/>`;
        const n = Math.max(1, Math.floor(w2 / 58)),
          gap = w2 / (n + 1);
        for (let j = 1; j <= n; j++)
          s += `<rect x="${x - w2 / 2 + gap * j - 5}" y="${y + 10}" width="10" height="20" rx="5" fill="#C49A48" opacity=".85"/>`;
      }
      s += `<ellipse cx="${x}" cy="${y - 10}" rx="26" ry="12" fill="#150c0d" stroke="#C49A48"/>`;
      for (let k = -2; k <= 2; k++)
        s += `<ellipse cx="${x + k * 13}" cy="${y - 24}" rx="6" ry="11" fill="#C49A48"/>`;
      s += `<path d="M${x} ${y - 36} V${y - 70}" stroke="#C49A48" stroke-width="3"/>`;
      return `<g transform="translate(${x} 790) scale(${scale}) translate(${-x} -790)">${s}</g>`;
    };
    return g(1000, 1);
  })();
  (function embers() {
    const box = $("#embers");
    for (let i = 0; i < 16; i++) {
      const e = document.createElement("span");
      e.className = i % 4 === 0 ? "ember ember-petal" : "ember";
      e.style.setProperty("--petal-tilt", i * 19 - 45 + "deg");
      e.style.left = Math.random() * 100 + "%";
      e.style.setProperty("--dur", 9 + Math.random() * 10 + "s");
      e.style.setProperty("--delay", -Math.random() * 14 + "s");
      e.style.setProperty("--drift", Math.random() * 120 - 60 + "px");
      const s = 3 + Math.random() * 5;
      e.style.width = e.style.height = s + "px";
      box.appendChild(e);
    }
  })();

  /* ---------- Footer wordmark reveal: replay on every viewport re-entry ---------- */
  (function footerWordmarkReveal() {
    const mark = $("#footerWordmarkText");
    const wrap = $("#footerWordmark");
    if (!mark || !wrap) return;

    const label = mark.textContent.trim();
    mark.replaceChildren();
    [...label].forEach((char, index) => {
      const mask = document.createElement("span");
      mask.className = "footer-letter-mask";
      const letter = document.createElement("span");
      letter.className = "footer-letter";
      letter.textContent = char;
      letter.style.setProperty("--letter-index", index);
      mask.appendChild(letter);
      mark.appendChild(mask);
    });
    mark.classList.add("is-split");

    if (!("IntersectionObserver" in window)) {
      wrap.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target !== wrap) return;
          if (entry.isIntersecting && entry.intersectionRatio >= 0.12) {
            wrap.classList.remove("is-visible");
            void mark.offsetWidth;
            requestAnimationFrame(() => wrap.classList.add("is-visible"));
          } else {
            wrap.classList.remove("is-visible");
          }
        });
      },
      {
        threshold: [0, 0.12, 0.25],
        rootMargin: "-6% 0px -8% 0px",
      },
    );
    observer.observe(wrap);
  })();

  $("#searchBtn").addEventListener("click", () => {
    Anim.scrollTo("#temples", { offset: -84 });
    setTimeout(() => $("#tSearch").focus({ preventScroll: true }), 600);
  });
  Anim.reveal();
  Anim.scrollFx();
  window.addEventListener(
    "load",
    () => {
      if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
    },
    { once: true },
  );
}
