/* App detail page renderer: reads window.APP (per page) and apps (app.js) */
(function () {
  const A = window.APP, BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/";
  const ICONS = [
    [/typescript/i, "typescript/typescript-original"], [/javascript|\bjs\b|es6/i, "javascript/javascript-original"],
    [/react/i, "react/react-original"], [/node/i, "nodejs/nodejs-original"], [/express/i, "express/express-original"],
    [/mongo/i, "mongodb/mongodb-original"], [/mysql/i, "mysql/mysql-original"], [/postgres/i, "postgresql/postgresql-original"],
    [/tailwind/i, "tailwindcss/tailwindcss-original"], [/scss|sass/i, "sass/sass-original"], [/bootstrap/i, "bootstrap/bootstrap-original"],
    [/css/i, "css3/css3-original"], [/html/i, "html5/html5-original"], [/python/i, "python/python-original"],
    [/hibernate/i, "hibernate/hibernate-original"], [/vite/i, "vitejs/vitejs-original"], [/c\+\+/i, "cplusplus/cplusplus-original"],
    [/\bjava\b|jdbc|swing|javafx|servlet|jsp|jee|jakarta/i, "java/java-original"], [/git/i, "git/git-original"],
  ];
  const iconFor = t => { const m = ICONS.find(([re]) => re.test(t)); return m ? BASE + m[1] + ".svg" : null; };
  const mono = t => t.replace(/[^A-Za-z0-9+#]/g, "").slice(0, 2);
  const badge = t => { const u = iconFor(t); return `<span class="mn"><b>${esc(mono(t))}</b>${u ? `<img src="${logoLocal(u)}" data-cdn="${u}" alt="" loading="lazy" onload="this.parentNode.classList.add('logo')" onerror="logoErr(this)">` : ""}</span>`; };
  const SVG = { Type: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>', Platform: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>', Tools: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13 6l-2 12"/>', Stack: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>' };
  const iconKey = l => /type/i.test(l) ? "Type" : /platform/i.test(l) ? "Platform" : /ide|tool/i.test(l) ? "Tools" : "Stack";
  const svg = k => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${SVG[k]}</svg>`;

  const file = location.pathname.split("/").pop();
  const idx = apps.findIndex(a => a.redirect_url === file), me = apps[idx] || {};
  const first = (A.about.split(/(?<=[.!?])\s/)[0] || A.about).slice(0, 190);
  /* join lines that were hard-wrapped mid-sentence, keep real sentence-ending breaks as paragraphs */
  const aboutParas = (() => { const out = []; A.about.split(/\n+/).map(l => l.trim()).filter(Boolean).forEach(l => { if (out.length && !/[.!?:]$/.test(out[out.length - 1])) out[out.length - 1] += " " + l; else out.push(l); }); return out.map(p => `<p class="about-text">${esc(p)}</p>`).join(""); })();
  const gh = me.app_url || "https://github.com/imgovindjee";
  const row = l => (A.rows.find(r => new RegExp(l, "i").test(r[0])) || [])[1];
  const pills = [me.project_type, me.tech].filter(Boolean).map(p => `<span class="pill">${esc(p)}</span>`).join("");
  const floats = A.tags.map(t => [t, iconFor(t)]).filter(x => x[1]).slice(0, 3);
  const primary = A.btns.map(([h, t]) => `<a class="btn small" href="${h}" target="_blank" rel="noopener">${esc(t)} <span>→</span></a>`).join("");
  const related = apps.filter((a, i) => i !== idx && a.tech === me.tech).concat(apps.filter((a, i) => i !== idx && a.tech !== me.tech)).slice(0, 3);
  const pv = apps[(idx - 1 + apps.length) % apps.length], nx = apps[(idx + 1) % apps.length];
  const thumb = a => `<a class="card rel" href="${a.redirect_url}"><span class="thumb"><img loading="lazy" src="../assets/images/apps/${a.media}" alt=""></span><span class="rb"><span class="pill alt">${esc(a.tech)}</span><b>${esc(a.appName)}</b></span></a>`;

  document.getElementById("app").innerHTML = `
  <section class="ad-hero"><div class="wrap"><div class="ad-panel">
    <div class="ad-copy">
      <a class="crumb" href="../apps.html">&larr; Back to all apps</a>
      <div class="ad-pills">${pills}</div>
      <h1>${esc(A.h1)}</h1>
      <p>${esc(first)}</p>
      <div class="btn-row">${primary}<a class="btn ghost small" href="${gh}" target="_blank" rel="noopener">GitHub</a></div>
    </div>
    <div class="ad-visual">
      <div class="ad-win"><div class="ad-bar"><i></i><i></i><i></i><span>${esc(A.h1)}</span></div><img src="${A.media}" alt="${esc(A.h1)} preview"></div>
      ${floats.map(([t, u], i) => `<span class="ad-float f${i + 1}"><img src="${logoLocal(u)}" data-cdn="${u}" alt="" onerror="logoErr(this,true)"><b>${esc(t)}</b></span>`).join("")}
    </div></div></div></section>

  <section class="ad-sec"><div class="wrap">
    <div class="eyebrow reveal">At a glance</div>
    <div class="ad-glance">${A.rows.map(([l, v]) => `<div class="card gl reveal"><span class="gi">${svg(iconKey(l))}</span><small>${esc(l)}</small><b>${esc(v)}</b></div>`).join("")}</div>
  </div></section>

  <section class="ad-sec"><div class="wrap">
    <div class="eyebrow reveal">Tech stack</div>
    <h2 class="title reveal" style="font-size:clamp(26px,3.4vw,38px)">Built with</h2>
    <div class="sk-tiles ad-tiles reveal" style="--c:#19b394;margin-top:24px">${A.tags.map(t => `<div class="sk-tile">${badge(t)}<span class="nm">${esc(t)}</span></div>`).join("")}</div>
  </div></section>

  <section class="ad-sec"><div class="wrap">
    <div class="eyebrow reveal">About</div>
    <div class="card ad-about reveal">${aboutParas}</div>
  </div></section>

  <section class="ad-sec"><div class="wrap">
    <div class="eyebrow reveal">More projects</div>
    <div class="grid g3 reveal" style="margin-top:18px">${related.map(thumb).join("")}</div>
    <div class="pn reveal"><a class="card prev" href="${pv.redirect_url}"><small>&larr; Previous</small><b>${esc(pv.appName)}</b></a><a class="card next" href="${nx.redirect_url}"><small>Next &rarr;</small><b>${esc(nx.appName)}</b></a></div>
  </div></section>`;

  /* always-visible way back: floating button + Esc key */
  const fab = document.createElement("a");
  fab.className = "back-fab"; fab.href = "../apps.html"; fab.innerHTML = "<span>&larr;</span> All apps";
  document.body.appendChild(fab);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !/INPUT|TEXTAREA/.test((e.target || {}).tagName || "")) location.href = "../apps.html"; });
})();
