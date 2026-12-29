// Halaman ini dibuat dari /data/content.json. Isinya diedit lewat /edit/.
(async () => {
  const app = document.getElementById("app");
  let D;
  try { D = await (await fetch("/data/content.json", {cache: "no-cache"})).json(); }
  catch (e) { app.innerHTML = '<div class="band"><div class="wrap"><p>The portfolio could not load. Please refresh, or email <a href="mailto:imamarasidputra@gmail.com">imamarasidputra@gmail.com</a>.</p></div></div>'; return; }
  const e = t => String(t ?? "").replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
  const url = u => { u = String(u ?? "").trim(); return /^(https?:|mailto:|\/|#)/i.test(u) ? e(u) : ""; };
  const md = t => e(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\[([^\]]+)\]\((https?:[^\s)]+)\)/g, '<a href="$2">$1</a>');
  const paras = (t, cls = "") => String(t ?? "").split(/\n\s*\n/).filter(x => x.trim()).map(p => `<p${cls}>${md(p.trim())}</p>`).join("");
  const L = x => Array.isArray(x) ? x.filter(Boolean) : [];
  const video = v => v?.video ? `<video controls playsinline ${v.poster ? `preload="none" poster="${url(v.poster)}" src="${url(v.video)}"` : `preload="metadata" src="${url(v.video)}#t=0.5"`}></video>` : "";
  const tag = v => v?.label ? `<span class="tag">${e(v.label)}</span>` : "";
  const yt = u => (String(u ?? "").match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/) || [])[1];
  const wa = String(D.kontak?.whatsapp ?? "").replace(/\D/g, "");
  const K = D.kontak || {}, P = D.profil || {};
  const T = {
    video_hp: s => { const n = L(s.isi); return `<div class="reel${n.length <= 5 ? " five" : ""}" tabindex="0" aria-label="${e(s.judul || "Videos")}">${n.map(v => `<article class="item"><div class="phone">${video(v)}</div><h3>${e(v.judul)}</h3>${tag(v)}${paras(v.deskripsi)}</article>`).join("")}</div>${n.length > 4 ? '<div class="nav"><button data-d="-1" aria-label="Previous clip">&#8592;</button><button data-d="1" aria-label="Next clip">&#8594;</button></div>' : ""}`; },
    youtube: s => `<div class="docs">${L(s.isi).map(v => `<a class="doc" href="${url(v.link)}" target="_blank" rel="noopener"><div class="th">${yt(v.link) ? `<img loading="lazy" src="https://i.ytimg.com/vi/${yt(v.link)}/hq720.jpg" alt="YouTube thumbnail: ${e(v.judul)}">` : ""}</div><h3>${e(v.judul)}</h3>${v.views ? `<span class="vw">${e(v.views)} views</span>` : ""}</a>`).join("")}</div>${s.tombol && s.tombol_link ? `<div class="links"><a class="btn" href="${url(s.tombol_link)}">${e(s.tombol)}</a></div>` : ""}${s.catatan ? `<p class="small" style="margin-top:12px">${md(s.catatan)}</p>` : ""}`,
    unggulan: s => { const v = s.video_utama || {}, st = L(s.langkah); return `<article class="ad${s.bentuk === "9:16" ? "" : " sq"}">${video(v).replace("<video", `<video style="aspect-ratio:${e(s.bentuk || "9:16").replace(":", "/")}"`)}<div class="in"><h3>${e(v.judul)}</h3>${tag(v)}${paras(v.deskripsi)}</div></article>${st.length ? `<div class="proc">${st.map(x => `<figure><img loading="lazy" src="${url(x.gambar)}" alt="${e(x.judul)}"><figcaption><b>${e(x.judul)}</b>${md(x.teks)}</figcaption></figure>`).join("")}</div>` : ""}`; },
    film: s => { const n = L(s.isi); return `<div class="films"${n.length === 1 ? ' style="grid-template-columns:minmax(0,1fr)"' : ""}>${n.map(v => `<article class="film">${video(v)}<div class="in"><h3>${e(v.judul)}</h3>${tag(v)}${paras(v.deskripsi)}</div></article>`).join("")}</div>`; },
    banding: s => `<div class="pv">${L(s.isi).map(x => `<figure class="cmp"><div class="box"><img src="${url(x.sesudah)}" alt="${e(s.label_sesudah || "After")}: ${e(x.judul)}" loading="lazy"><img class="pre" src="${url(x.sebelum)}" alt="${e(s.label_sebelum || "Before")}: ${e(x.judul)}" loading="lazy"><span class="lb l1">${e(s.label_sebelum || "Before")}</span><span class="lb l2">${e(s.label_sesudah || "After")}</span><input type="range" min="0" max="100" value="50" aria-label="Compare: ${e(x.judul)}"><span class="bar"></span></div><figcaption><b>${e(x.judul)}</b> ${md(x.teks)}</figcaption></figure>`).join("")}</div>`,
    pengalaman: s => `<dl class="exp">${L(s.isi).map(x => `<div><dt>${e(x.judul)}<span>${e(x.waktu)}</span></dt><dd>${md(x.teks)}</dd></div>`).join("")}</dl>${s.catatan ? `<p class="small" style="margin-top:16px">${md(s.catatan)}</p>` : ""}`
  };
  const S = L(D.bagian), id = s => e(String(s.alamat ?? "").trim().replace(/^#/, "").replace(/\s+/g, "-"));
  const links = [K.email && `<a class="btn main" href="mailto:${e(K.email)}">Email me</a>`, wa && `<a class="btn" href="https://wa.me/${wa}">WhatsApp</a>`, url(K.linkedin) && `<a class="btn" href="${url(K.linkedin)}">LinkedIn</a>`, url(K.cv) && `<a class="btn" href="${url(K.cv)}">CV (PDF)</a>`].filter(Boolean).join("");
  if (P.nama_halaman) document.title = P.nama_halaman;
  const Z = D.penutup || {};
  app.innerHTML = `<header class="band"><div class="wrap"><div class="top"><div>${P.peran ? `<p class="role">${e(P.peran)}</p>` : ""}<h1>${e(P.judul).replace(/\*(.+?)\*/g, "<mark>$1</mark>")}</h1><p class="lede">${md(P.perkenalan)}</p><div class="links">${links}</div></div>
  <div class="facts">${L(D.fakta).map(f => `<div class="fact"><b>${e(f.besar)}</b><span>${url(f.link) ? `<a href="${url(f.link)}" style="color:inherit">${e(f.kecil)}</a>` : e(f.kecil)}</span></div>`).join("")}</div></div>
  <nav class="toc" aria-label="Sections">${S.filter(s => s.menu && id(s)).map(s => `<a href="#${id(s)}">${e(s.menu)}</a>`).join("")}<a href="#contact">Contact</a></nav></div></header>
  <main>${S.map(s => T[s.type] ? `<section class="band gap${s.judul ? "" : " join"}"${id(s) ? ` id="${id(s)}"` : ""}><div class="wrap">${s.judul ? `<h2>${e(s.judul)}</h2>` : ""}${paras(s.keterangan, ' class="sub"' + (s.judul ? "" : ' style="margin-top:0"'))}${T[s.type](s)}</div></section>` : "").join("")}</main>
  <footer class="band gap" id="contact"><div class="wrap foot"><div class="cta"><b>${e(Z.judul)}</b>${md(Z.teks)}<div class="links">${K.email ? `<a class="btn" href="mailto:${e(K.email)}">${e(K.email)}</a>` : ""}${wa ? `<a class="btn" href="https://wa.me/${wa}">WhatsApp</a>` : ""}</div></div><div style="display:grid;gap:10px">${paras(Z.kredit, ' class="small"')}</div></div></footer>`;
  const vids = [...app.querySelectorAll("video")];
  vids.forEach(v => v.addEventListener("play", () => vids.forEach(o => { if (o !== v) o.pause(); })));
  app.querySelectorAll(".nav button").forEach(b => b.addEventListener("click", () => { const r = b.parentElement.previousElementSibling; r.scrollBy({left: b.dataset.d * (r.querySelector(".item").getBoundingClientRect().width + 22), behavior: "smooth"}); }));
  app.querySelectorAll(".cmp input").forEach(r => r.addEventListener("input", () => r.parentElement.style.setProperty("--p", r.value + "%")));
  if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
})();
