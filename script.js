const EMAIL = "tamrmishra811419@gmail.com";   // verify spelling: "tamr" may be a typo
const GH = "https://github.com/tarunmishra811419";
const $ = s => document.querySelector(s);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- HELPERS ---------- */
// Simple Icons logo; hidden automatically if it fails to load
const ico = (slug, c = "dde2f3") =>
  `<img alt="" loading="lazy" src="https://cdn.simpleicons.org/${slug}/${c}" onerror="this.remove()">`;
const MS = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#f25022" d="M1 1h10v10H1z"/><path fill="#7fba00" d="M13 1h10v10H13z"/><path fill="#00a4ef" d="M1 13h10v10H1z"/><path fill="#ffb900" d="M13 13h10v10H13z"/></svg>`;
const link = ([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n} ↗</a>`;
const chips = a => `<div class="tags">${a.map(t => `<span>${ico(t[1], t[2])}${t[0]}</span>`).join("")}</div>`;

/* ---------- DATA ---------- */
// tech item: [name, simple-icons slug, hex colour]
const T = {
  py: ["Python", "python", "4da3ff"], java: ["Java", "openjdk", "f89820"], cpp: ["C++", "cplusplus", "659ad2"], js: ["JavaScript", "javascript", "f7df1e"],
  kt: ["Kotlin", "kotlin", "a97bff"], react: ["React.js", "react", "61dafb"], node: ["Node.js", "nodedotjs", "6cc24a"],
  exp: ["Express.js", "express", "dde2f3"], mysql: ["MySQL", "mysql", "5fb0e6"], mongo: ["MongoDB", "mongodb", "47a248"],
  fb: ["Firebase", "firebase", "ffca28"], and: ["Android SDK", "android", "3ddc84"], gc: ["Google Cloud", "googlecloud", "4285f4"],
  git: ["Git", "git", "f05032"], gh: ["GitHub", "github", "dde2f3"], vercel: ["Vercel", "vercel", "dde2f3"], pm: ["Postman", "postman", "ff6c37"]
};
const plain = n => [n, "", ""];

const skills = [
  ["lang", "Languages", [T.py, T.java, T.cpp, T.js]],
  ["web", "Web development", [T.react, T.node, T.exp, plain("REST APIs"), plain("HTML5 / CSS3")]],
  ["web", "Databases", [T.mysql, T.mongo, T.fb]],
  ["mob", "Android", [T.kt, T.and, T.fb, plain("MVVM")]],
  ["ai", "AI & cloud", [T.gc, plain("Generative AI"), plain("MLOps (Vertex AI)"), plain("RAG & vector search"), plain("MCP")]],
  ["core", "CS fundamentals", [plain("Data structures"), plain("Algorithms"), plain("OOP"), plain("Operating systems"), plain("Computer networks"), plain("Cybersecurity basics")]],
  ["web", "Tools", [T.git, T.gh, T.pm, T.vercel]]
];

const projects = [
  {
    k: "ai web", t: "Residentia", s: "AI-integrated apartment & society platform", ic: "🏢",
    d: "One platform for admins, residents and security guards. Handles requests, society broadcasts and AI-assisted maintenance routing.",
    tags: [T.react, T.js, plain("REST APIs"), T.git], l: [["Repository", GH]]
  },
  {
    k: "ai web", t: "DataLens", s: "AI-powered progress tracking & analytics", ic: "📈",
    d: "Turns progress logs into automated reports, personalised feedback and alerts for educators and team leads.",
    tags: [T.react, plain("Data viz"), plain("REST APIs")],
    l: [["Live demo", "https://data-lens-ten.vercel.app/"], ["Repository", GH]]
  },
  {
    k: "web", t: "Keystroke", s: "Keyboard & hardware testing lab", ic: "⌨️",
    d: "A testing lab for typists, programmers and gamers. It offers live WPM/CPM diagnostics, mouse click-speed tracking, key-function checks, anti-ghosting rollover tests and code-typing modes for programmers, with customisable mechanical switch tiers.",
    tags: [T.js, T.vercel, plain("Web app")],
    l: [["Live demo", "https://keystroke-tech.vercel.app/"], ["Typing test", "https://keystroke-tech.vercel.app/#typing"],
    ["Key tester", "https://keystroke-tech.vercel.app/#keyfunc"], ["Repository", "https://github.com/tarunmishra811419/keystroke_tech"]]
  }
];

const exp = [
  {
    o: "Google for Developers", r: "Android Developer Virtual Intern", d: "April 2026 – June 2026", logo: ico("google", "4285f4"),
    p: ["Built adaptive Android screens in Kotlin using the Android SDK.", "Structured app modules with MVVM and clean-code practices.", "Connected Firebase backend services with secure authentication."],
    u: "https://certificate.eduskillsfoundation.org/verify/40918ee1dae11bab8daf/40918ee1dae11bab8daf"
  },
  {
    o: "Palo Alto Networks", r: "Cybersecurity Virtual Intern", d: "2025 – 2026", logo: ico("paloaltonetworks", "fa582d"),
    p: ["Studied network security, threat identification and firewall policies.", "Worked through incident-response and common vulnerability scenarios.", "Completed hands-on labs on zero-trust and infrastructure protection."],
    u: "https://certificate.eduskillsfoundation.org/verify/4fd8af3c5000a800cbae/4fd8af3c5000a800cbae"
  },
  {
    o: "EduSkills Foundation", r: "Enterprise AI Engineering: RAG, Vector Search & MCP", d: "Virtual internship", logo: "🎓",
    p: ["Learned to build retrieval-augmented generation (RAG) pipelines with vector search.", "Explored connecting AI agents to tools and data through the Model Context Protocol (MCP)."],
    u: "https://certificate.eduskillsfoundation.org/verify/41ecb867e7f7726bf4cf/41ecb867e7f7726bf4cf"
  }
];

const GOOGLE = ico("googlecloud", "4285f4");
const certs = [
  ["Google Cloud", "Machine Learning Operations (MLOps) for Generative AI", GOOGLE,
    "https://www.skills.google/public_profiles/2b87d1bd-0626-48e7-8783-2fd38accd44f/badges/23009178?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share"],
  ["Google Cloud", "MLOps with Vertex AI: Model Evaluation", GOOGLE,
    "https://www.skills.google/public_profiles/2b87d1bd-0626-48e7-8783-2fd38accd44f/badges/23009299?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share"],
  ["Microsoft Learn", "Building Agents in Copilot Chat", MS, "https://learn.microsoft.com/en-us/users/tarunmishra-2918/achievements/print/k9zycccb"],
  ["Microsoft Learn", "Presentation Building Using AI", MS, "https://learn.microsoft.com/en-us/users/tarunmishra-2918/achievements/print/9aq6fslu"],
  ["Hack2skill", "ISRO Bharatiya Antariksh Hackathon 2026", "🚀",
    "https://certificate.hack2skill.com/claim/7426484c1bd0331caedcb1a51b219057c312b5eb3919bdce6bf68714ecb875d0"],
  ["EduSkills Foundation", "Android Developer Virtual Internship (Google for Developers)", ico("android", "3ddc84"), exp[0].u],
  ["EduSkills Foundation", "Cybersecurity Virtual Internship (Palo Alto Networks)", ico("paloaltonetworks", "fa582d"), exp[1].u],
  ["EduSkills Foundation", "Enterprise AI Engineering: RAG, Vector Search & MCP", "🔎", exp[2].u]
];

const accounts = [
  ["LeetCode", ico("leetcode", "ffa116"), "@tarun_mishra811419", "Data structures and algorithm practice.", "https://leetcode.com/u/tarun_mishra811419/"],
  ["GeeksforGeeks", ico("geeksforgeeks", "2f8d46"), "@tarunmish6bs6", "Practice problems and coding activity.", "https://www.geeksforgeeks.org/profile/tarunmish6bs6?tab=activity"],
  ["CodeChef", ico("codechef", "dde2f3"), "@same_free_92", "Competitive programming practice.", "https://www.codechef.com/users/same_free_92"],
  ["HackerRank", ico("hackerrank", "2ec866"), "@tarunmishra81141", "Problem-solving practice and skill tracks.", "https://www.hackerrank.com/profile/tarunmishra81141"],
  ["Codolio", "📊", "@tarunji", "All my coding stats in one profile.", "https://codolio.com/profile/tarunji"],
  ["GitHub", ico("github", "dde2f3"), "@tarunmishra811419", "Source code for all my projects.", GH]
];

const roles = ["Full Stack Developer", "AI/ML Enthusiast", "Android Developer (Kotlin)", "350+ DSA problems solved"];

/* ---------- RENDER ---------- */
$("#skillGrid").innerHTML = skills.map(s =>
  `<div class="card tilt rv" data-k="${s[0]}"><h3>${s[1]}</h3>${chips(s[2])}</div>`).join("");

$("#projGrid").innerHTML = projects.map(p =>
  `<article class="card tilt rv" data-k="${p.k}"><div class="head"><span class="logo" aria-hidden="true">${p.ic}</span><div><h3>${p.t}</h3><div class="kick">${p.s}</div></div></div><p>${p.d}</p>${chips(p.tags)}<div class="links">${p.l.map(link).join("")}</div></article>`).join("");

$("#expList").innerHTML = exp.map(e =>
  `<div class="item rv"><article class="card"><div class="head"><span class="logo" aria-hidden="true">${e.logo}</span><div><div class="date">${e.d}</div><h3>${e.r}</h3></div></div><div class="kick">${e.o} · via EduSkills Foundation</div><ul>${e.p.map(x => `<li>${x}</li>`).join("")}</ul><div class="links">${link(["Verify certificate", e.u])}</div></article></div>`).join("");

$("#certGrid").innerHTML = certs.map(c =>
  `<a class="card cert tilt rv" href="${c[3]}" target="_blank" rel="noopener"><span class="logo" aria-hidden="true">${c[2]}</span><div><small>${c[0]}</small><h3>${c[1]}</h3><span class="mono ac">View certificate ↗</span></div></a>`).join("");

$("#codeGrid").innerHTML = accounts.map(a =>
  `<div class="card tilt rv"><div class="head"><span class="logo" aria-hidden="true">${a[1]}</span><div><b>${a[0]}</b><div class="h">${a[2]}</div></div></div><p>${a[3]}</p><a class="btn g" href="${a[4]}" target="_blank" rel="noopener">Visit profile ↗</a></div>`).join("");

const marq = [T.py, T.java, T.cpp, T.js, T.kt, T.react, T.node, T.exp, T.mysql, T.mongo, T.fb, T.and, T.gc, T.git, T.gh, T.vercel, T.pm];
const strip = marq.map(t => `<span>${ico(t[1], t[2])}${t[0]}</span>`).join("");
$("#track").innerHTML = strip + strip;   // duplicated for a seamless loop

/* ---------- FILTERS ---------- */
document.querySelectorAll(".bar").forEach(bar => {
  const grid = bar.nextElementSibling;
  bar.addEventListener("click", e => {
    const b = e.target.closest(".f");
    if (!b) return;
    bar.querySelectorAll(".f").forEach(x => x.classList.toggle("on", x === b));
    grid.querySelectorAll(".card").forEach(c => {
      c.style.display = (b.dataset.k === "all" || c.dataset.k.split(" ").includes(b.dataset.k)) ? "" : "none";
    });
  });
});

/* ---------- AVATAR FALLBACK ---------- */
const img = $("#avatarImg");
img.addEventListener("error", () => { const p = img.parentNode; img.remove(); p.textContent = "TM"; });

/* ---------- SCROLL REVEAL (staggered) ---------- */
const rvIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("show"); rvIO.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll(".cards,.tl").forEach(g => [...g.children].forEach((c, i) => c.style.setProperty("--d", (i % 6) * 80 + "ms")));
document.querySelectorAll(".rv").forEach(el => rvIO.observe(el));

/* ---------- COUNT-UP STATS ---------- */
const cIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  cIO.unobserve(e.target);
  const el = e.target, n = +el.dataset.n, d = +(el.dataset.d || 0), s = el.dataset.s || "";
  if (reduce) { el.textContent = n.toFixed(d) + s; return; }
  const t0 = performance.now();
  (function step(t) {
    const p = Math.min((t - t0) / 1400, 1), v = n * (1 - Math.pow(1 - p, 3));
    el.textContent = v.toFixed(d) + (p === 1 ? s : "");
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}), { threshold: .6 });
document.querySelectorAll("[data-n]").forEach(el => cIO.observe(el));

/* ---------- TYPEWRITER ---------- */
const roleEl = $("#role");
if (!reduce) {
  let ri = 0, ci = 0, del = false;
  (function type() {
    const r = roles[ri];
    ci += del ? -1 : 1;
    roleEl.textContent = r.slice(0, ci);
    let t = del ? 35 : 75;
    if (!del && ci === r.length) { t = 1800; del = true; }
    else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; t = 350; }
    setTimeout(type, t);
  })();
}

/* ---------- NAV, SCROLLSPY, PROGRESS, BACK-TO-TOP ---------- */
const nav = $("#nav"), menu = $("#menu");
menu.addEventListener("click", () => menu.setAttribute("aria-expanded", nav.classList.toggle("open")));
nav.addEventListener("click", e => { if (e.target.tagName === "A") { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); } });
const navLinks = [...nav.querySelectorAll("a")];
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("section[id]").forEach(s => spy.observe(s));

const prog = $("#progress"), topBtn = $("#top-btn");
addEventListener("scroll", () => {
  const h = document.documentElement;
  prog.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100 || 0) + "%";
  topBtn.classList.toggle("show", h.scrollTop > 600);
}, { passive: true });
topBtn.addEventListener("click", () => scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }));

/* ---------- CURSOR GLOW + TILT ---------- */
if (matchMedia("(hover: hover)").matches && !reduce) {
  const spot = $("#spot");
  addEventListener("pointermove", e => { spot.style.setProperty("--x", e.clientX + "px"); spot.style.setProperty("--y", e.clientY + "px"); }, { passive: true });
  document.addEventListener("pointermove", e => {
    const c = e.target.closest && e.target.closest(".tilt");
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--rx", (((e.clientY - r.top) / r.height) - .5) * -8 + "deg");
    c.style.setProperty("--ry", (((e.clientX - r.left) / r.width) - .5) * 8 + "deg");
  });
  document.addEventListener("pointerout", e => {
    const c = e.target.closest && e.target.closest(".tilt");
    if (c) { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); }
  });
}

/* ---------- HERO NETWORK BACKGROUND ---------- */
(function network() {
  const cv = $("#net");
  if (!cv || reduce) return;
  const ctx = cv.getContext("2d");
  let w, h, pts = [], run = true;
  const size = () => {
    const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    w = r.width; h = r.height; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pts = Array.from({ length: Math.round(Math.min(70, w / 18)) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 }));
  };
  size(); addEventListener("resize", size);
  new IntersectionObserver(e => { run = e[0].isIntersecting; if (run) draw(); }).observe(cv);
  function draw() {
    if (!run) return;
    ctx.clearRect(0, 0, w, h);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.fillStyle = "rgba(0,245,255,.6)"; ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 6.3); ctx.fill();
    }
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
      if (d < 120) { ctx.strokeStyle = `rgba(0,245,255,${.16 * (1 - d / 120)})`; ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke(); }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ---------- CONTACT FORM + COPY EMAIL ---------- */
const FORM_ENDPOINT = "https://formspree.io/f/mjyybqng";
$("#form").addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.target, note = $("#note"), btn = form.querySelector("button[type=submit]");
  btn.disabled = true;
  note.textContent = "Sending...";
  try {
    const r = await fetch(FORM_ENDPOINT, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
    if (!r.ok) throw new Error("failed");
    form.reset();
    note.textContent = "Message sent. I'll reply by email soon.";
  } catch {
    note.textContent = "Couldn't send. Please email me directly at " + EMAIL + ".";
  }
  btn.disabled = false;
});
$("#copyMail").addEventListener("click", async ev => {
  const b = ev.currentTarget;
  try { await navigator.clipboard.writeText(EMAIL); b.textContent = "Copied"; } catch { b.textContent = "Copy failed"; }
  setTimeout(() => (b.textContent = "Copy"), 1500);
});

/* ---------- TERMINAL ---------- */
const screen = $("#screen"), cmd = $("#cmd");
const say = (html, cls = "out") => { const d = document.createElement("div"); d.className = cls; d.innerHTML = html; screen.appendChild(d); screen.scrollTop = screen.scrollHeight; };
const A = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const commands = {
  help: () => "Commands: about, skills, projects, certs, links, contact, clear",
  about: () => "Tarun Mishra · B.Tech CSE (AI &amp; ML), 2028 · CGPA 8.2 · Kanpur<br>Open to IT and software internships.",
  skills: () => skills.map(s => `${s[1]}: ${s[2].map(t => t[0]).join(", ")}`).join("<br>"),
  projects: () => projects.map(p => `${p.t} — ${A(p.l[0][1], p.l[0][0])}`).join("<br>"),
  certs: () => certs.map(c => `• ${c[1]} (${c[0]})`).join("<br>"),
  links: () => accounts.map(a => A(a[4], a[0])).join("<br>"),
  contact: () => `Email: ${EMAIL}<br>Phone: +91 81141 94530<br>Kanpur, Uttar Pradesh`
};
say("Welcome. Type <b>help</b> to see commands.");
cmd.addEventListener("keydown", e => {
  if (e.key !== "Enter") return;
  const raw = cmd.value.trim(); cmd.value = "";
  if (!raw) return;
  const echo = document.createElement("div"); echo.className = "in"; echo.textContent = "$ " + raw; screen.appendChild(echo);
  const key = raw.toLowerCase();
  if (key === "clear") { screen.innerHTML = ""; return; }
  const fn = commands[key];
  say(fn ? fn() : "Command not found. Type <b>help</b>.");
});