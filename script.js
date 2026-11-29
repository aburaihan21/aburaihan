/* ============================================================
   script.js — renders the site from data.js. No need to edit.
   It reads SITE in data.js and builds every section + the menu.
   ============================================================ */
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const list = (arr) => (arr && arr.length ? `<ul>${arr.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : "");
const tags = (arr) => (arr && arr.length ? `<div class="tags">${arr.map(t => `<span>${esc(t)}</span>`).join("")}</div>` : "");
const ICONS = { linkedin:"in", scholar:"🎓", github:"🐙", researchgate:"RG", orcid:"ID", mail:"✉️", globe:"🌐" };

function render() {
  // SITE is defined in data.js. Read it directly (not only via window.SITE,
  // because `const SITE` does not attach to window on its own).
  const S = (typeof SITE !== "undefined" ? SITE : window.SITE);
  if (!S) { console.error("data.js did not load — SITE is missing"); return; }
  const p = S.profile;

  /* --- Hide disabled sections + build menu --- */
  S.sections.forEach(s => {
    const el = $(s.id);
    if (el && !s.enabled) el.style.display = "none";
  });
  $("nav").innerHTML = S.sections.filter(s => s.enabled)
    .map(s => `<a href="#${s.id}">${esc(s.label)}</a>`).join("");

  /* --- Home --- */
  document.title = `${p.name} — Environmental Scientist | GIS & Remote Sensing`;
  $("heroName").textContent = p.name;
  $("heroTitle").textContent = p.title;
  $("heroTag").textContent = p.tagline;
  $("heroAbout").textContent = p.about;
  $("heroLocation").textContent = "📍 " + p.location;
  $("footName").textContent = "© " + new Date().getFullYear() + " " + p.name;

  // Photo: try the file, fall back to initials if missing
  const initials = p.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
  const img = new Image();
  img.alt = p.name; img.src = p.photo;
  img.onload = () => { $("photoWrap").innerHTML = ""; $("photoWrap").appendChild(img); };
  img.onerror = () => { $("photoWrap").textContent = initials; };
  $("photoWrap").textContent = initials; // shown until photo loads

  // CV buttons (both Home + Contact use the same file from data.js)
  [$("cvBtn"), $("contactCvBtn")].forEach(b => { if (b) { b.href = p.cvFile; b.textContent = "⬇ " + p.cvButtonText; } });

  // Socials — only those with a url
  const socialHtml = S.socials.filter(s => s.url)
    .map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${ICONS[s.icon] || "🌐"} ${esc(s.label)}</a>`).join("");
  $("socials").innerHTML = socialHtml;
  $("contactSocials").innerHTML = socialHtml;

  $("stats").innerHTML = p.stats.map(s =>
    `<div><b>${esc(s.number)}</b><span>${esc(s.label)}</span></div>`).join("");

  $("skills").innerHTML = S.skills.map(g =>
    `<div><b>${esc(g.group)}</b>${g.items.map(i => `<span>${esc(i)}</span>`).join("")}</div>`).join("");

  /* --- Education --- */
  $("educationList").innerHTML = S.education.map(e => `
    <article>
      <h3>${esc(e.degree)}</h3>
      <p class="meta">${esc(e.school)}${e.place ? " — " + esc(e.place) : ""} · ${esc(e.period)}</p>
      ${e.grade ? `<p><span class="grade">${esc(e.grade)}</span></p>` : ""}
      ${e.thesis ? `<p><strong>Thesis:</strong> ${esc(e.thesis)}</p>` : ""}
      ${list(e.points)}
    </article>`).join("");

  /* --- Industry --- */
  $("industryList").innerHTML = S.industry.map(j => `
    <article>
      <h3>${esc(j.role)}</h3>
      <p class="meta">${esc(j.org)} — ${esc(j.place)} · ${esc(j.period)}</p>
      ${list(j.points)} ${tags(j.tags)}
    </article>`).join("");

  /* --- Research (+ search) --- */
  const renderResearch = (q = "") => {
    const query = q.toLowerCase();
    const rows = S.research.filter(r =>
      !query || [r.title, r.org, r.place, (r.tags || []).join(" "), (r.points || []).join(" ")]
        .join(" ").toLowerCase().includes(query));
    $("researchList").innerHTML = rows.length ? rows.map(r => `
      <article class="card">
        <h3>${esc(r.title)}</h3>
        <p class="meta">${esc(r.org)} — ${esc(r.place)} · ${esc(r.period)}</p>
        ${list(r.points)} ${tags(r.tags)}
      </article>`).join("") : `<p class="empty">No research matches “${esc(q)}”.</p>`;
  };
  renderResearch();
  $("researchSearch").addEventListener("input", e => renderResearch(e.target.value));

  $("pubList").innerHTML = S.publications.map(pub => `
    <article>
      <strong>${esc(pub.title)}</strong>
      <p class="meta">${esc(pub.authors)}<br>${esc(pub.venue)}</p>
      ${pub.link ? `<a href="${esc(pub.link)}" target="_blank" rel="noopener">Read paper →</a>` : ""}
    </article>`).join("");

  /* --- Projects (+ search + tag filter) --- */
  let activeTag = "";
  const allTags = [...new Set(S.projects.flatMap(pr => pr.tags || []))];
  $("projectTags").innerHTML = `<button data-tag="" class="on">All</button>` +
    allTags.map(t => `<button data-tag="${esc(t)}">${esc(t)}</button>`).join("");
  $("projectTags").addEventListener("click", e => {
    const btn = e.target.closest("button"); if (!btn) return;
    activeTag = btn.dataset.tag;
    document.querySelectorAll("#projectTags button").forEach(b => b.classList.toggle("on", b === btn));
    renderProjects($("projectSearch").value);
  });
  const renderProjects = (q = "") => {
    const query = q.toLowerCase();
    const rows = S.projects.filter(pr =>
      (!activeTag || (pr.tags || []).includes(activeTag)) &&
      (!query || [pr.title, pr.subtitle, pr.org, (pr.tags || []).join(" "), (pr.points || []).join(" ")]
        .join(" ").toLowerCase().includes(query)));
    $("projectList").innerHTML = rows.map(pr => `
      <article class="card">
        <h3>${esc(pr.title)}</h3>
        <p><strong>${esc(pr.subtitle)}</strong></p>
        <p class="meta">${esc(pr.org)} · ${esc(pr.period)}</p>
        ${list(pr.points)} ${tags(pr.tags)}
        ${pr.link ? `<p><a href="${esc(pr.link)}" target="_blank" rel="noopener">View project →</a></p>` : ""}
      </article>`).join("");
    $("projectEmpty").hidden = rows.length > 0;
  };
  renderProjects();
  $("projectSearch").addEventListener("input", e => renderProjects(e.target.value));

  /* --- Grants: empty state tells the owner exactly what to do --- */
  $("grantList").innerHTML = S.grants.length ? S.grants.map(g => `
    <article class="card">
      <h3>${esc(g.title)}</h3>
      <p class="meta">${esc(g.funder)} · ${esc(g.period)}${g.amount ? " · " + esc(g.amount) : ""}</p>
      ${g.role ? `<p><strong>Role:</strong> ${esc(g.role)}</p>` : ""}
      ${list(g.points)}
    </article>`).join("") : `
    <article class="card">
      <h3>No grants listed yet</h3>
      <p>When a grant comes in, add it in <code>data.js → grants</code> — copy the example in the comments there, fill in title, funder, amount and dates, and it will appear here automatically.</p>
    </article>`;

  /* --- Awards & ECA --- */
  $("awardList").innerHTML = S.awards.map(a =>
    `<div><strong>${esc(a.title)}</strong><br><span class="meta">${esc(a.org)} · ${esc(a.period)}</span></div>`).join("");
  $("ecaList").innerHTML = S.eca.map(a =>
    `<div><strong>${esc(a.role)}</strong> — ${esc(a.org)}<br><span class="meta">${esc(a.period)}</span></div>`).join("");

  /* --- Footprint map + list --- */
  $("footprintList").innerHTML = S.footprint.map(f =>
    `<div><strong>${esc(f.place)}</strong><br>${esc(f.what)}<br><span class="meta">${esc(f.period)}</span></div>`).join("");
  try {
    const map = L.map("map").setView([23.8, 90.4], 6);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
      { attribution: "© OpenStreetMap contributors" }).addTo(map);
    const bounds = [];
    S.footprint.forEach(f => {
      L.marker([f.lat, f.lng]).addTo(map)
        .bindPopup(`<strong>${esc(f.place)}</strong><br>${esc(f.what)}<br>${esc(f.period)}`);
      bounds.push([f.lat, f.lng]);
    });
    if (bounds.length) map.fitBounds(bounds, { padding: [30, 30] });
  } catch (e) { $("map").innerHTML = "<p class='empty'>Map needs internet to load tiles. The list below still works offline.</p>"; }

  /* --- Contact --- */
  $("contactEmail").textContent = p.email; $("contactEmail").href = "mailto:" + p.email;
  $("contactPhone").textContent = p.phone; $("contactPhone").href = "tel:" + p.phone.replace(/[^+0-9]/g, "");
  $("contactLocation").textContent = p.location;
  $("refList").innerHTML = S.references.map(r => `
    <div class="card" style="margin-bottom:12px">
      <strong>${esc(r.name)}</strong><br>${esc(r.role)}<br>
      <span class="meta">${esc(r.org)}</span><br>
      ${r.phone ? `📞 ${esc(r.phone)}<br>` : ""}✉️ <a href="mailto:${esc(r.email)}">${esc(r.email)}</a>
    </div>`).join("");

  /* --- Menu highlight on scroll --- */
  const links = [...document.querySelectorAll("#nav a")];
  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
      }
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  S.sections.forEach(s => { const el = $(s.id); if (el) obs.observe(el); });
}

/* --- Dark mode (saved in browser) --- */
const savedTheme = localStorage.getItem("ar-theme");
if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);
$("themeBtn").addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("ar-theme", next);
  $("themeBtn").textContent = next === "dark" ? "☀️" : "🌙";
});
if (document.documentElement.getAttribute("data-theme") === "dark") $("themeBtn").textContent = "☀️";

/* --- Mobile menu --- */
$("menuBtn").addEventListener("click", () => $("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a =>
  a.addEventListener("click", () => $("nav").classList.remove("open")));

render();
