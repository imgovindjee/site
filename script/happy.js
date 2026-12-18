/* Shared chrome: nav, footer, reveal-on-scroll, helpers. */
document.documentElement.classList.add("js");

/* Light / Glass theme: remembered across pages */
(function () {
  const me = document.querySelector('script[src$="happy.js"]');
  if (me && !document.getElementById("glass-css")) {
    const l = document.createElement("link");
    l.rel = "stylesheet"; l.id = "glass-css"; l.href = me.getAttribute("src").replace(/script\/happy\.js.*$/, "style/happy-glass.css");
    document.head.appendChild(l);
  }
  let mem = null; /* fallback when storage is blocked */
  const get = () => { try { return localStorage.getItem("theme") || mem; } catch (e) { return mem; } };
  const set = v => { mem = v; try { localStorage.setItem("theme", v); } catch (e) {} };
  const forced = document.body && document.body.dataset.theme;
  if (forced) set(forced);
  const apply = () => {
    const g = get() === "glass";
    document.body.classList.toggle("glass", g);
    const b = document.getElementById("theme-toggle");
    if (b) b.textContent = g ? "Light view" : "Glass view";
  };
  document.addEventListener("DOMContentLoaded", () => {
    const b = document.createElement("button");
    b.id = "theme-toggle"; b.className = "variant-switch"; b.type = "button";
    b.onclick = () => { set(get() === "glass" ? "light" : "glass"); apply(); };
    document.body.appendChild(b); apply();
  });
  apply();
})();

const LOGO = `<svg viewBox="0 0 32 32" aria-hidden="true"><polygon points="16,2 28.5,9 28.5,23 16,30 3.5,23 3.5,9" fill="#14201e" stroke="#7be8d0" stroke-width="1.6" stroke-linejoin="round"/><path d="M21.5 10.5C8 6 8.5 14.5 16 16C23.5 17.5 24 26 10.5 21.5" fill="none" stroke="#f5c518" stroke-width="2.8" stroke-linecap="round"/></svg>`;
const NAV = [
  ["index.html", "Home", "home"],
  ["work_exp.html", "Work", "work"],
  ["skills.html", "Skills", "skills"],
  ["apps.html", "Apps", "apps"],
  ["github_repos.html", "Repos", "repos"],
  ["education_certifications.html", "Education", "edu"],
  ["feedback.html", "Feedback", "feedback"],
];

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function mountChrome() {
  const B = document.body.dataset.base || "";
  const active = document.body.dataset.page || "";
  const nav = document.getElementById("site-nav");
  if (nav) {
    nav.outerHTML = `<header class="nav"><div class="wrap">
      <a class="brand" href="${B}index.html">${LOGO}<span>SHREE GOVIND JEE</span></a>
      <button class="burger" aria-label="Menu" onclick="document.querySelector('.nav-links').classList.toggle('open')"><span></span></button>
      <ul class="nav-links">
        ${NAV.map(([h, t, k]) => `<li><a href="${B}${h}" class="${k === active ? "active" : ""}">${t}</a></li>`).join("")}
        <li><a class="login" href="${B}emails.html">Contact</a></li>
      </ul></div></header>`;
  }
  const foot = document.getElementById("site-footer");
  if (foot) {
    foot.outerHTML = `<footer><div class="wrap">
      <div class="foot">
        <div><a class="brand" href="${B}index.html">${LOGO}<span>SHREE GOVIND JEE</span></a>
          <p>Platform engineer building data pipelines, streaming systems and multi-tenant services that hold up at scale.</p></div>
        <div><h5>Explore</h5><a href="${B}work_exp.html">Work</a><a href="${B}skills.html">Skills</a><a href="${B}apps.html">Apps</a><a href="${B}github_repos.html">Repositories</a></div>
        <div><h5>About</h5><a href="${B}education_certifications.html">Education</a><a href="${B}feedback.html">Feedback</a><a href="${B}emails.html">Contact</a></div>
        <div><h5>Elsewhere</h5><a href="https://github.com/imgovindjee" target="_blank" rel="noopener">GitHub</a><a href="https://www.linkedin.com/in/shreegovindjee/" target="_blank" rel="noopener">LinkedIn</a><a href="https://leetcode.com/u/Shree_Govind_Jee/" target="_blank" rel="noopener">LeetCode</a><a href="https://x.com/imgovind_jee" target="_blank" rel="noopener">X</a></div>
      </div>
      <div class="legal">&copy; ${new Date().getFullYear()} Shree Govind Jee</div></div></footer>`;
  }
}

function reveal() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}

function fmtDate(s) {
  if (!s || s === "Present") return "Present";
  const [m, d, y] = s.split("-").map(Number);
  return new Date(y, m - 1, d || 1).toLocaleDateString("en", { month: "short", year: "numeric" });
}

function fmtSpan(a, b) {
  const [m, d, y] = a.split("-").map(Number), n = new Date();
  let ey = n.getFullYear(), em = n.getMonth(), ed = n.getDate();
  if (b && b !== "Present") { const p = b.split("-").map(Number); em = p[0] - 1; ed = p[1] || 1; ey = p[2]; }
  let t = (ey * 12 + em) - (y * 12 + m - 1);
  if (ed < (d || 1)) t--;
  t = Math.max(t, 0);
  const yr = Math.floor(t / 12), mo = t % 12;
  return " (" + ([yr ? yr + "Yr" : "", mo ? mo + "Mon" : ""].filter(Boolean).join(" ") || "<1Mon") + ")";
}

function pageHead(eyebrow, titleHtml, sub) {
  return `<div class="page-head"><div class="wrap reveal"><div class="eyebrow">${eyebrow}</div><h1>${titleHtml}</h1><p>${sub}</p></div></div>`;
}

document.addEventListener("DOMContentLoaded", () => { mountChrome(); });
window.addEventListener("load", () => setTimeout(reveal, 30));

/* Cursor glow: a soft mint orb that follows the pointer, frame-rate independent */
(function () {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.addEventListener("DOMContentLoaded", () => {
    const g = document.createElement("div");
    g.className = "cursor-glow"; g.setAttribute("aria-hidden", "true");
    document.body.appendChild(g);
    const HALF = 42.5;               /* half of the orb's 85px size */
    const TAU = 0.045;               /* seconds: smaller = snappier */
    let tx = -300, ty = -300, x = tx, y = ty, sc = 1, ts = 1, last = 0, raf = 0, shown = false;
    const frame = now => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
      const k = 1 - Math.exp(-dt / TAU);
      x += (tx - x) * k; y += (ty - y) * k; sc += (ts - sc) * (1 - Math.exp(-dt / 0.09));
      g.style.transform = `translate3d(${(x - HALF).toFixed(2)}px, ${(y - HALF).toFixed(2)}px, 0) scale(${sc.toFixed(3)})`;
      const still = Math.abs(tx - x) < 0.1 && Math.abs(ty - y) < 0.1 && Math.abs(ts - sc) < 0.002;
      raf = still ? 0 : requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    window.addEventListener("pointermove", e => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      tx = e.clientX; ty = e.clientY;
      if (!shown) { x = tx; y = ty; shown = true; g.style.opacity = "1"; }
      ts = e.target.closest && e.target.closest("a, button, summary, input, textarea, .card, .moment, .pick-btn") ? 1.6 : 1;
      kick();
    }, { passive: true });
    document.documentElement.addEventListener("mouseleave", () => { g.style.opacity = "0"; shown = false; });
  });
})();

/* Logos: use local copy in assets/logos when present, else fall back to the CDN, else hide */
function logoLocal(u) {
  const b = (document.body && document.body.dataset.base) || "";
  let m = u.match(/icons\/[^/]+\/([^/]+\.svg)$/); if (m) return b + "assets/logos/" + m[1];
  m = u.match(/simpleicons\.org\/([^/]+)/); if (m) return b + "assets/logos/si-" + m[1] + ".svg";
  return u;
}
function logoErr(img, removeParent) {
  if (!img.dataset.tried && img.dataset.cdn) { img.dataset.tried = 1; img.src = img.dataset.cdn; return; }
  (removeParent ? img.parentNode : img).remove();
}
