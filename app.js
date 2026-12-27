
const SECTIONS = [
  ["portada", "Portada"], ["alcala", "Alcalá"], ["sucesos", "Sucesos"], ["politica", "Política"], ["economia", "Economía y empleo"],
  ["cultura", "Cultura y planes"], ["hermandades", "Hermandades"], ["deportes", "Deportes"], ["opinion", "Opinión"]
];
const EP = window.EP;
const A = EP.noticias;
const HOY = EP.meta.actualizado;
const AGENDA = EP.agenda.filter(x => x.hasta >= HOY);
const byId = Object.fromEntries(A.map(a => [a.id, a]));
const SITE = "https://elpanadero.es";
const SEO = {};
const MESES = ["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
A.forEach(a => { SEO[a.id] = [a.iso, ...a.seo]; const [y, m, d] = a.iso.split("-").map(Number); a.date = `${d} ${MESES[m - 1]} ${y}`; });
const ORDER = A.map((a, i) => [a, i]).sort((x, y) => y[0].iso.localeCompare(x[0].iso) || x[1] - y[1]).map(x => x[0]);
const seoOf = id => { const [date, slug, title, desc, tags] = SEO[id]; const sec = byId[id].sec; return { date, slug, title, desc, tags, url: `${SITE}/n/${id}` }; };
const HOME_SEO = { title: "El Panadero | Noticias de Alcalá de Guadaíra", desc: "Diario digital de Alcalá de Guadaíra: actualidad local, política municipal, empleo, cultura, deportes y agenda de la ciudad.", url: SITE + "/" };
const secName = id => SECTIONS.find(s => s[0] === id)[1];
function setMeta(attr, key, val) {
  let m = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!m) { m = document.createElement("meta"); m.setAttribute(attr, key); document.head.appendChild(m); }
  m.setAttribute("content", val);
}
function applySeo(a) {
  const s = a ? seoOf(a.id) : HOME_SEO;
  const full = a ? `${s.title} | El Panadero` : s.title;
  document.title = full;
  setMeta("name", "description", s.desc);
  setMeta("name", "keywords", a ? s.tags.join(", ") : "Alcalá de Guadaíra, noticias, actualidad, Sevilla");
  setMeta("name", "robots", "max-image-preview:large");
  setMeta("property", "og:type", a ? "article" : "website");
  setMeta("property", "og:site_name", "El Panadero");
  setMeta("property", "og:locale", "es_ES");
  setMeta("property", "og:title", a ? s.title : full);
  setMeta("property", "og:description", s.desc);
  setMeta("property", "og:url", s.url);
  setMeta("property", "og:image", a && a.foto ? `${SITE}/fotos/${a.foto}` : `${SITE}/publi/logo-og.jpg`);
  setMeta("name", "twitter:card", "summary_large_image");
  if (a) { setMeta("property", "article:published_time", s.date + `T${a.hora || "08:00"}:00+01:00`); setMeta("property", "article:section", SECTIONS.find(x => x[0] === a.sec)[1]); }
  let c = document.head.querySelector('link[rel="canonical"]');
  if (!c) { c = document.createElement("link"); c.rel = "canonical"; document.head.appendChild(c); }
  c.href = s.url;
  let ld = document.getElementById("ld-json");
  if (!ld) { ld = document.createElement("script"); ld.type = "application/ld+json"; ld.id = "ld-json"; document.head.appendChild(ld); }
  ld.textContent = JSON.stringify(a ? {
    "@context": "https://schema.org", "@type": a.sec === "opinion" ? "OpinionNewsArticle" : "NewsArticle",
    headline: a.title, description: s.desc, image: [a.foto ? `${SITE}/fotos/${a.foto}` : `${SITE}/publi/logo-og.jpg`],
    abstract: (a.claves || []).join(" "), isBasedOn: a.fuente_url || undefined, wordCount: a.body.join(" ").replace(/<[^>]+>/g, "").split(/\s+/).length,
    datePublished: s.date + `T${a.hora || "08:00"}:00+01:00`, dateModified: a.actualizada ? `${String(a.actualizada).slice(0, 16)}:00+01:00` : s.date + `T${a.hora || "08:00"}:00+01:00`,
    articleSection: SECTIONS.find(x => x[0] === a.sec)[1], keywords: s.tags.join(", "),
    mainEntityOfPage: s.url, contentLocation: { "@type": "Place", name: "Alcalá de Guadaíra, Sevilla" },
    author: a.autor ? { "@type": "Person", name: a.autor } : { "@type": "Organization", name: "Redacción El Panadero" },
    publisher: { "@type": "NewsMediaOrganization", name: "El Panadero", url: SITE, logo: { "@type": "ImageObject", url: SITE + "/logo.jpg" } }
  } : { "@context": "https://schema.org", "@type": "NewsMediaOrganization", name: "El Panadero", url: SITE, areaServed: "Alcalá de Guadaíra" }, null, 2);
}

// ===== componentes del sistema de diseño (versión HTML de los .jsx) =====
const TOP = ["aira", "maria-campos", "villalba", "taekwondo", "tunel", "papelera", "zambra"];
const pos = a => TOP.includes(a.id) ? "center 20%" : "center";
const realPhoto = a => a.foto && !a.foto.startsWith("generica");
const initials = n => (n || "").split(/\s+/).filter(w => w.length > 2).slice(0, 2).map(w => w[0]).join("").toUpperCase();
const Photo = (a, { position, ratio, lazy = true } = {}) => `<div class="ep-photo${a.foto ? "" : " empty"}"${ratio ? ` style="aspect-ratio:${ratio}"` : ""}>${a.foto ? `<img src="${a.foto.startsWith("/") ? a.foto : "fotos/" + a.foto}" alt="${a.caption || a.title}"${lazy ? ' loading="lazy"' : ""} style="object-position:${position || pos(a)}${a.encuadre === "contain" ? ";object-fit:contain;background:#f4f3ef" : ""}">` : ""}</div>`;
const credOf = a => !a.foto || a.foto.startsWith("generica") ? "" : ` · ${/^Gráfico/.test(a.fotocredito || "") ? a.fotocredito : "Foto: " + (a.fotocredito || a.src)}`;
const OWN_SRC = "El Panadero";
const extSrc = a => (a.src || "").split(/\s+y\s+|,\s*/).map(s => s.trim()).filter(s => s && s !== OWN_SRC).join(" y ");
const ownSrc = a => (a.src || "").split(/\s+y\s+|,\s*/).map(s => s.trim()).includes(OWN_SRC);
// Fecha y hora en la firma de la noticia: «30 oct 2026 · 08:45 h». Si hay campo actualizada (AAAA-MM-DDTHH:MM), «Actualización: 30 oct 2026 · 10:15 h».
const fmtIso = iso => { const [y, m, d] = iso.split("-").map(Number); return `${d} ${MESES[m - 1]} ${y}`; };
const whenOf = a => { if (a.actualizada) { const [d, t] = String(a.actualizada).split("T"); return `Actualización: ${fmtIso(d)}${t ? ` · ${t.slice(0, 5)} h` : ""}`; } return `${a.date}${a.hora ? ` · ${a.hora} h` : ""}`; };
const Kicker = t => t ? `<span class="ep-kicker">${t}</span>` : "";
// Portada y secciones: solo la firma, sin fecha (la fecha va dentro de la noticia)
const Byline = a => `<span class="ep-byline"><b>${a.firma || a.autor || "Redacción El Panadero"}</b></span>`;
const Despiece = rel => rel.length ? `<ul class="ep-despiece">${rel.map(r => `<li><a href="#${r.id}">${r.title}</a></li>`).join("")}</ul>` : "";
// StoryCard: variant (lead, open2|3|4, opening, second, compact, sat1, row3, row4, band, band-small, list), photo, sub, related, photoLast
function Card(a, { variant = "row3", photo = false, sub = false, related = [], photoLast = false, ratio, position, lazy } = {}) {
  const H = variant === "lead" || variant.startsWith("open") ? "h2" : "h3";
  const pic = photo ? Photo(a, { ratio, position, lazy }) : "";
  return `<div class="ep-story ep-v-${variant}"><a href="#${a.id}">${photoLast ? "" : pic}${Kicker(a.kicker)}<${H}>${a.title}</${H}></a>${sub ? `<p class="ep-sub">${a.sub}</p>` : ""}${Byline(a)}${Despiece(related)}${photoLast && pic ? `<a href="#${a.id}">${pic}</a>` : ""}</div>`;
}
const SectionLabel = (t, style = "") => `<p class="ep-label"${style ? ` style="${style}"` : ""}>${t}</p>`;
const HeadlineList = items => `<ol class="ep-hlist">${items.map((a, i) => `<li><a href="#${a.id}"><span class="n">${i + 1}</span><span><h3>${a.title}</h3>${a.kicker ? `<time>${a.kicker}</time>` : ""}</span></a></li>`).join("")}</ol>`;
const Latest = (exclude = [], n = 5, title = "Lo último") => `<div>${SectionLabel(title, "margin-bottom:4px")}${HeadlineList(ORDER.filter(a => a.sec !== "opinion" && !exclude.includes(a.id)).slice(0, n))}</div>`;
const OpinionBox = (items, { title = "Opinión", showSub = false } = {}) => `<aside class="ep-opbox">${title ? `<p class="ep-label"><a href="#opinion">${title}</a></p>` : ""}${items.map(o => `<a class="ep-op" href="#${o.id}"><span class="ep-av">${initials(o.autor)}</span><span><h3>${o.title}</h3>${showSub && o.sub ? `<p class="ep-sub" style="margin:4px 0;color:var(--muted)">${o.sub}</p>` : ""}<span class="who">${o.autor}${o.ficticia ? " · texto de prueba" : ""}</span></span></a>`).join("")}</aside>`;
// ===== el tiempo (tiempo.js, AEMET) y farmacias de guardia (guardias.js, Colegio de Farmacéuticos) =====
const TI = window.TIEMPO, GU = window.GUARDIAS;
const isoLocal = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const HOY_REAL = isoLocal(new Date());
const DIAS_SEM = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const dObj = iso => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d); };
const wxKind = c => { c = (c || "").toLowerCase(); if (/tormenta/.test(c)) return "storm"; if (/nieve/.test(c)) return "snow"; if (/lluvia|chubasco|llovizna/.test(c)) return "rain"; if (/niebla|bruma|calima/.test(c)) return "fog"; if (/cubierto|muy nuboso/.test(c)) return "cloud"; if (/despejado/.test(c)) return "sun"; return "partly"; };
const SUN = (cx, cy, r) => { let rays = ""; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, x1 = cx + Math.cos(a) * (r + 4), y1 = cy + Math.sin(a) * (r + 4), x2 = cx + Math.cos(a) * (r + 9), y2 = cy + Math.sin(a) * (r + 9); rays += `<line class="ray" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`; } return rays + `<circle class="sun" cx="${cx}" cy="${cy}" r="${r}"/>`; };
const CLOUD = (dx = 0, dy = 0) => `<path class="cloud" transform="translate(${dx} ${dy})" d="M18 46h28a10 10 0 0 0 1-20 14 14 0 0 0-27-4 11 11 0 0 0-2 24z"/>`;
const wxIcon = (kind, size = 48) => {
  const g = { sun: SUN(32, 32, 12),
    partly: SUN(24, 22, 9) + CLOUD(4, 4),
    cloud: CLOUD(-6, -6) + CLOUD(2, 2),
    rain: CLOUD(0, -6) + [16, 28, 40].map(x => `<line class="drop" x1="${x + 4}" y1="46" x2="${x}" y2="56"/>`).join(""),
    storm: CLOUD(0, -6) + `<polygon class="bolt" points="34,38 24,52 31,52 27,62 40,46 33,46 37,38"/>` + `<line class="drop" x1="20" y1="44" x2="16" y2="54"/><line class="drop" x1="48" y1="44" x2="44" y2="54"/>`,
    snow: CLOUD(0, -6) + [18, 32, 46].map(x => `<circle class="sun" cx="${x}" cy="52" r="2.6"/>`).join(""),
    fog: CLOUD(0, -10) + [42, 50, 58].map((y, i) => `<line class="fog" x1="${10 + i * 4}" y1="${y}" x2="${54 - i * 4}" y2="${y}"/>`).join("") }[kind];
  return `<svg class="wx-ico" width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true">${g}</svg>`;
};
const THERMO = `<svg width="16" height="26" viewBox="0 0 16 26" aria-hidden="true"><rect class="th-line" x="5" y="1.5" width="6" height="16" rx="3"/><circle class="th-fill" cx="8" cy="20" r="5"/><rect class="th-fill" x="6.5" y="8" width="3" height="12"/></svg>`;
const ARROW = up => `<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path class="th-fill" d="${up ? "M7 1 13 9H9v4H5V9H1z" : "M7 13 13 5H9V1H5v4H1z"}"/></svg>`;
function Weather() {
  if (!TI || !TI.dias) return "";
  const i = TI.dias.findIndex(d => d.fecha >= HOY_REAL);
  if (i < 0) return "";
  const t = TI.dias[i], prev = TI.dias[i - 1], next = TI.dias.slice(i + 1, i + 5);
  let trend = "";
  if (prev) { const df = t.max - prev.max; trend = df >= 2 ? `<div class="wx-trend up">${THERMO}${ARROW(true)}Suben las temperaturas: ${df} grados más que ayer</div>` : df <= -2 ? `<div class="wx-trend down">${THERMO}${ARROW(false)}Bajan las temperaturas: ${-df} grados menos que ayer</div>` : `<div class="wx-trend eq">${THERMO}Temperaturas parecidas a las de ayer</div>`; }
  const dia = dObj(t.fecha);
  return `<section class="wx" aria-label="El tiempo en Alcalá"><p class="ep-label">El tiempo en Alcalá</p>
    <div class="wx-today">${wxIcon(wxKind(t.cielo), 76)}<div><div class="wx-temps"><span class="mx">${t.max}°</span><span class="mn">${t.min}°</span></div>
    <div class="wx-desc"><b>${t.fecha === HOY_REAL ? "Hoy" : DIAS_SEM[dia.getDay()][0].toUpperCase() + DIAS_SEM[dia.getDay()].slice(1)}:</b> ${t.cielo.toLowerCase()}${t.lluvia ? `. Probabilidad de lluvia: ${t.lluvia} %` : ""}</div></div>${trend}</div>
    <div class="wx-days">${next.map(d => `<div><span class="d">${DIAS_SEM[dObj(d.fecha).getDay()].slice(0, 3)}</span>${wxIcon(wxKind(d.cielo), 36)}<span class="t">${d.max}° <span>${d.min}°</span></span><span class="p">${d.lluvia ? d.lluvia + " %" : ""}</span></div>`).join("")}</div>
    <p class="src">Previsión de <a href="${TI.fuente_url}" target="_blank" rel="noopener">AEMET</a> para Alcalá de Guadaíra</p></section>`;
}
const CROSS = `<svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><path fill="var(--wx-cross)" d="M10 1h10v9h9v10h-9v9H10v-9H1V10h9z"/></svg>`;
const telLink = t => `<a class="fm-tel" href="tel:${t.replace(/\s/g, "")}">${t}</a>`;
function Pharmacies() {
  if (!GU || !GU.dias || !GU.dias[HOY_REAL]) return "";
  const g = GU.dias[HOY_REAL], d = dObj(HOY_REAL);
  const night = g.noche.map(f => `<span class="n">${f.dir}</span><span class="x">${f.titular} · ${telLink(f.tel)}</span>`).join("");
  return `<section class="fm" aria-label="Farmacias de guardia"><p class="ep-label">Farmacias de guardia</p>
    <span class="fm-day">Hoy, ${DIAS_SEM[d.getDay()]} ${d.getDate()}</span>
    ${g.noche.length ? `<div class="fm-night">${CROSS}<span class="when">Noche · de ${GU.horario.noche}</span>${night}</div>` : ""}
    ${g.dia.length ? `<p class="fm-h">De día · de ${GU.horario.dia}</p><ul class="fm-list">${g.dia.map(f => `<li><span class="n">${f.dir}</span><span class="x">${telLink(f.tel)}</span></li>`).join("")}</ul>` : ""}
    <p class="src">Fuente: <a href="${GU.fuente_url}" target="_blank" rel="noopener">${GU.fuente}</a></p></section>`;
}
const Utilities = () => { const w = Weather(), f = Pharmacies(); return w || f ? `<div class="ag-util">${w}${f}</div>` : ""; };
const AgItem = it => `<li><span class="when">${it.cuando}</span>${it.noticia && byId[it.noticia] ? `<a class="que" href="#${it.noticia}">${it.que}</a>` : `<span class="que">${it.que}</span>`}<span class="where">${it.donde}</span></li>`;
const Agenda = () => { if (!AGENDA.length && !Utilities()) return ""; const first = AGENDA.slice(0, 9), rest = AGENDA.slice(9); return `<section class="v3-agenda"><div class="ag-main"><p class="ep-label">Agenda de Alcalá</p><ul class="ag3">${first.map(AgItem).join("")}</ul>${rest.length ? `<details class="ag-more"><summary><span class="mas">Ver toda la agenda (${AGENDA.length} citas)</span><span class="menos">Ver menos</span></summary><ul class="ag3">${rest.map(AgItem).join("")}</ul></details>` : ""}${Utilities()}</div><aside class="ag-side">${AD.halfpage()}${AD.tv("only-desk")}</aside></section>`; };
const BlockHead = (id, title) => `<div class="ep-blockhead"><h2><a href="#${id}">${title}</a></h2><a class="ep-more" href="#${id}">Más de ${title} →</a></div>`;
// Destacado de portada (sustituye a la banda «Pan de Alcalá»): una noticia de Alcalá con tinte social, cultural o patrimonial
const Band = (a) => a ? `<section class="ep-band"><div class="ep-inner"><div class="ep-band-head"><h2><a href="#${a.id}">Destacado</a></h2><p>Una historia de Alcalá: su gente, su cultura y su patrimonio.</p></div><div class="sec-lead">${Card(a, { variant: "lead", photo: true, sub: true })}</div></div></section>` : "";
const SectionHead = (title, count) => `<div class="ep-sec-head"><h1>${title}</h1>${count ? `<span class="ep-sec-count">${count}</span>` : ""}</div>`;
// elaboracion: "ia" (por defecto: texto de IA sin revisión humana, lleva etiqueta), "ia_revisada" (IA con revisión y responsabilidad editorial humana) o "redaccion" (escrito por periodistas)
const IA_LABEL = { ia: "Elaborado con IA", ia_revisada: "Elaborado con ayuda de IA" };
const iaLink = a => { const t = IA_LABEL[a.elaboracion || "ia"]; return t ? `<a class="ep-ia" href="#como-trabajamos">${t}</a>` : ""; };

// ===== publicidad (datos en publi/anuncios.js) =====
const V = window.VMDATA, T = V.tarifas, PR = V.promos;
const VM = V.fuente;
const LOGO = "publi/logo-vivamovil.svg";
const ad = (cls, inner, extra = "", attrs = "") => `<div class="ep-ad-slot ${extra}"><span class="ep-ad-label">Publicidad</span><a class="vm vmx ${cls}" href="${VM}" target="_blank" rel="sponsored noopener" aria-label="Anuncio de Vivamóvil"${attrs ? " " + attrs : ""}>${inner}</a></div>`;
// precio con contador: cuenta desde 0 hasta la cifra de anuncios.js cuando entra en escena
// el contador baja desde 50 hasta el precio; con precios de 50 € o más, el precio entra sin contador
const PRICE_FROM = 50;
const Price = (val, unit, cls = "") => { const n = parseFloat(String(val).replace(",", ".")); return `<span class="price ${cls}">${n < PRICE_FROM ? `<span class="cnt" data-from="${PRICE_FROM}" data-to="${val}">${val}</span>` : val}<small>${unit}</small></span>`; };
// tarjetas a pantalla completa: logotipo al empezar cada pase y teléfono después del precio
const PHONE_ICO = `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>`;
const LogoCard = (tin = 0, tout = 1400) => `<span class="card c-logo" data-in="${tin}" data-out="${tout}" aria-hidden="true"><img src="${LOGO}" alt=""></span>`;
const TelCard = (tin, tout = tin + 2000) => `<span class="card c-tel" data-in="${tin}" data-out="${tout}" aria-hidden="true">${PHONE_ICO}<span class="tx"><span class="lbl">Llama gratis</span><span class="num">${V.telefono}</span></span></span>`;
const [EX1, EX2 = ""] = String(T.basica.extras).split(" · ");
const AD = {
  // 970×90 · tres mensajes que se relevan, precio con contador y botón con brillo; queda el anuncio completo
  leaderboard: () => ad("vm-lb", `${LogoCard()}${TelCard(8400)}<span class="logo-box"><img src="${LOGO}" alt="Vivamóvil"></span>
    <span class="msg"><span class="ln big kx l k1 ko3 tmp"><b>Fibra óptica de ${T.basica.fibra}</b><span>en Alcalá de Guadaíra</span></span>
    <span class="ln big kx k3 ko5 tmp"><b>${EX1}</b>${EX2 ? `<span>${EX2}</span>` : ""}</span>
    <span class="ln kx k5"><b>Fibra óptica de ${T.basica.fibra} en Alcalá</b><span>${T.basica.nombre} · ${T.basica.extras}</span></span></span>
    ${Price(T.basica.precio, "€/mes", "kx pop k2")}<span class="cta kx r k4">Consulta cobertura</span>`, "only-desk", `data-steps="1500,2400,4600,5000,7200" data-dur="11800" data-loops="2"`),
  // 320×100 · móvil
  mobileTop: () => ad("vm-mb", `${LogoCard()}${TelCard(7400)}<span class="left"><img src="${LOGO}" alt="Vivamóvil"><span class="lns">
    <b class="kx l k1 ko3 tmp">Fibra óptica de ${T.basica.fibra}</b><b class="kx k3 ko5 tmp">${EX2 || EX1}</b><b class="kx k5">Fibra ${T.basica.fibra} con alta gratis</b></span></span>
    <span class="right">${Price(T.basica.precio, "€", "kx pop k2")}<span class="kx k4">al mes</span></span>`, "only-mob", `data-steps="1500,2200,4200,4500,6300" data-dur="10800" data-loops="2"`),
  // 300×250 · Family: cortinilla, la lista entra punto a punto, precio con contador
  family: (extra = "") => ad("vm-mr", `${LogoCard()}${TelCard(5100)}<span class="wipe"></span><span class="logo-box"><img src="${LOGO}" alt="Vivamóvil"></span>
    <span class="body"><span class="eyebrow kx l k1">${T.family.nombre}</span><h4 class="kx k2">Todo en casa con una sola factura</h4>
    <ul><li class="kx l k3">Fibra + ${T.family.tv}</li><li class="kx l k4">${T.family.lineas}</li><li class="kx l k5">${T.family.datos}</li></ul>
    <span class="row">${Price(T.family.precio, "€/mes", "kx pop k6")}<span class="cta kx r k6">Lo quiero</span></span></span>`, extra, `data-steps="1750,2200,2700,2950,3200,3900" data-dur="8800" data-loops="2"`),
  // 300×250 · TV local: foto de los presentadores al fondo con movimiento lento y canales que se encienden uno a uno
  tv: (extra = "") => ad("vm-mr vm-tv", `${LogoCard()}${TelCard(5200)}<span class="wipe"></span><span class="logo-box"><img src="${LOGO}" alt="Vivamóvil"></span>
    <span class="body"><span class="bgpic kb"><img src="publi/fotos-vm/presentadores.jpg" alt="" loading="lazy"></span>
    <span class="eyebrow kx l k1">Televisión local</span><h4 class="kx k2">Mira MiGuadaíraTV solo con Vivamóvil</h4>
    <span class="chan">${PR.canales_locales.map((c, i) => `<span class="kx pop k${3 + Math.min(i, 2)}${/Guada/.test(c) ? " me" : ""}">${c}</span>`).join("")}</span>
    <span class="row"><span class="fine kx k6">Plenos, cofradías, deporte y toda la actualidad de Alcalá</span><span class="cta kx r k6">Contratar TV</span></span></span>`, extra, `data-steps="1750,2200,2800,3050,3300,4000" data-dur="8900" data-loops="2"`),
  // 300×250 · Plan Amigo: el número de meses cuenta hacia arriba
  friend: (extra = "") => ad("vm-mr vm-friend", `${LogoCard()}${TelCard(5100)}<span class="wipe"></span><span class="logo-box"><img src="${LOGO}" alt="Vivamóvil"></span>
    <span class="body"><span class="eyebrow kx l k1">Plan Amigo</span><span class="big kx pop k2"><span class="cnt" data-to="${PR.amigo.total_meses}">${PR.amigo.total_meses}</span> meses</span><h4 class="kx k3">gratis por traer a un amigo</h4>
    <ul><li class="kx l k4">${PR.amigo.meses_cliente} meses para ti y ${PR.amigo.meses_amigo} para él</li></ul>
    <span class="row"><span class="fine kx k5">Consulta condiciones</span><span class="cta kx r k5">Infórmate</span></span></span>`, extra, `data-steps="1750,2200,2800,3300,3900" data-dur="8600" data-loops="2"`),
  // 300×600 · Tándem: primero foto a pantalla (cambia de una pareja de fotos a otra) y luego la ficha completa
  halfpage: () => ad("vm-hp", `${LogoCard()}${TelCard(10700)}<span class="logo-box"><img src="${LOGO}" alt="Vivamóvil"></span><span class="slides">
    <span class="sl s-photo" data-steps="1550,2100,3200,3900" data-dur="6900">
      <span class="pic kb"><img src="publi/fotos-vm/chico.jpg" alt="Cliente de Vivamóvil con su móvil" loading="lazy"><img class="kx fade k3" src="publi/fotos-vm/promo-amigo.jpg" alt="Dos clientes de Vivamóvil" loading="lazy"></span>
      <span class="cap"><span class="eyebrow kx l k1">${T.tandem.nombre}</span><h4 class="kx k2">Fibra y dos móviles para la pareja</h4>${Price(T.tandem.precio, "€/mes", "kx pop k4")}</span></span>
    <span class="sl body act" data-steps="200,500,900,1100,1300,1500,2100,2600" data-dur="7400">
      <span class="eyebrow kx l k1">${T.tandem.nombre}</span><h4 class="kx k2">Fibra y dos móviles para la pareja</h4>
      <ul><li class="kx l k3">${T.tandem.lineas}</li><li class="kx l k4">${T.tandem.datos}</li><li class="kx l k5">${T.tandem.tv}</li><li class="kx l k6">Alta y cuota de línea gratis</li></ul>
      ${Price(T.tandem.precio, "€/mes", "kx pop k7")}<span class="cta kx k7">Llama gratis al ${V.telefono}</span>
      <span class="office kx k8">Oficina de Alcalá: ${V.oficina_alcala}</span>
      <span class="fine kx k8">${V.condiciones}</span></span></span>`, "only-desk", `data-loops="2" data-end="1"`),
  mega: () => `<div class="ep-ad-mega">${AD.leaderboard()}${AD.mobileTop()}</div>`,
  // 320×50 · barra anclada en móvil
  sticky: () => `<a class="vm vmx vm-an" href="${VM}" target="_blank" rel="sponsored noopener" aria-label="Anuncio de Vivamóvil" data-steps="1500,4000,6400" data-dur="10600" data-loops="2">${LogoCard()}${TelCard(7300)}<span class="logo-box"><img src="${LOGO}" alt="Vivamóvil"></span>
    <span class="msg"><span class="ln big kx l k1 ko2 tmp"><b>Fibra desde ${T.basica.precio} €/mes</b></span><span class="ln big kx k2 ko3 tmp"><b>Llama gratis</b><span>${V.telefono}</span></span>
    <span class="ln kx k3"><b>Fibra desde ${T.basica.precio} €/mes</b><span>Llama gratis: ${V.telefono}</span></span></span><span class="cta">Ver</span></a>`
};
function mountStaticAds() {
  const st = document.getElementById("ad-sticky");
  let closed = false; try { closed = sessionStorage.getItem("vm-sticky") === "0"; } catch (e) {}
  if (!closed) {
    st.innerHTML = `<button class="close" type="button" aria-label="Cerrar anuncio">×</button><span class="ep-ad-label">Publicidad</span>${AD.sticky()}`;
    st.classList.add("on");
    if (window.VMAnim) VMAnim.scan(st);
    st.querySelector(".close").addEventListener("click", () => { st.classList.remove("on"); st.innerHTML = ""; try { sessionStorage.setItem("vm-sticky", "0"); } catch (e) {} });
  }
}

const Mega = () => `<div class="full-bleed">${AD.mega()}</div>`;

// ===== portada de papel (FrontPageV3). Apertura a 2, 3 o 4 columnas =====
// Prioridad: #portada-N o ?lead=N en la URL → meta.apertura en noticias.js → 2 columnas.
function leadSpan(forced) {
  const ok = n => [2, 3, 4].includes(Number(n));
  const q = new URLSearchParams(location.search).get("lead");
  if (ok(forced)) return Number(forced);
  if (ok(q)) return Number(q);
  if (ok(EP.meta.apertura)) return Number(EP.meta.apertura);
  return 2;
}
function front(forced) {
  const span = leadSpan(forced);
  const used = new Set();
  const take = (pred, n) => { const out = ORDER.filter(a => !used.has(a.id) && pred(a)).slice(0, n); out.forEach(a => used.add(a.id)); return out; };
  const news = a => a.sec !== "opinion";
  // Destacado: la pieza marcada con «destacado: true» (se reserva antes de montar la parte alta); si no hay, la más reciente de Alcalá, Cultura o Hermandades con foto propia que no esté ya en portada
  const destM = ORDER.find(a => a.destacado && news(a));
  if (destM) used.add(destM.id);
  const [lead] = take(news, 1);
  // Relacionadas: campo opcional «rel» (lista de ids; [] = ninguna). Sin campo, las dos más recientes de la misma sección.
  const leadRel = Array.isArray(lead.rel) ? lead.rel.map(id => A.find(x => x.id === id)).filter(x => x && !used.has(x.id)).slice(0, 2) : take(a => news(a) && a.sec === lead.sec, 2);
  leadRel.forEach(x => used.add(x.id));
  const satL1 = span === 2 ? take(a => news(a) && realPhoto(a), 1) : [];
  const satL = span < 4 ? satL1.concat(take(news, span === 2 ? 2 : 4)) : [];
  const satPic = span < 4 ? take(a => news(a) && realPhoto(a), 1) : [];
  const satR = span < 4 ? take(news, span === 2 ? 2 : 3).concat(satPic) : [];
  const row = take(news, 4);
  // Bloques de sección y «Lo último»: siempre las noticias más recientes de cada sección o del día.
  // Solo se excluyen la apertura y sus relacionadas; pueden repetir piezas de la parte alta de la portada.
  const heroIds = [lead.id, ...leadRel.map(a => a.id)];
  const [dest] = destM ? [destM] : take(a => ["alcala", "cultura", "hermandades"].includes(a.sec) && realPhoto(a), 1);
  const bandUsed = new Set(dest ? [...heroIds, dest.id] : heroIds);
  const bands = [["economia", "Economía y empleo"], ["alcala", "Alcalá"], ["sucesos", "Sucesos"]].map(([id, n]) => { const l = ORDER.filter(a => a.sec === id && !bandUsed.has(a.id)).slice(0, 4); l.forEach(a => bandUsed.add(a.id)); return [id, n, l]; }).filter(b => b[2].length);
  const ops = ORDER.filter(a => a.sec === "opinion");
  const pic = `<a class="v3-pic" href="#${lead.id}">${Photo(lead, { position: "center 25%", ratio: span === 4 ? "21/9" : span === 3 ? "16/9" : "16/10", lazy: false })}</a>`;
  const card = Card(lead, { variant: "open" + span, sub: true, related: leadRel });
  return `<main class="front v3">
    <section class="v3-top s${span}">
      ${span < 4 ? `<div class="v3-sat l">${satL.map((a, i) => Card(a, { variant: i === 0 ? "sat1" : "compact", sub: i === 0, photo: satL1.includes(a) })).join("")}</div>` : ""}
      <div class="v3-lead">${span === 4 ? card + pic : pic + card}</div>
      <div class="ep-ad-mega v3-ad">${AD.mobileTop()}</div>
      ${span < 4 ? `<div class="v3-sat r">${satR.map(a => Card(a, { variant: "compact", photo: satPic.includes(a), sub: span === 2 && !satPic.includes(a) })).join("")}</div>` : ""}
    </section>
    <section class="v3-row">${row.map(a => Card(a, { variant: "compact", sub: true })).join("")}</section>
    ${Mega()}
    ${Band(dest)}
    ${bands.map(([id, n, list]) => `<section class="v3-band">${BlockHead(id, n)}<div class="v3-band-grid">${Card(list[0], { variant: "second", photo: true, sub: true })}${list.slice(1).map(a => Card(a, { variant: "compact", sub: true })).join("")}</div></section>`).join("")}
    ${Agenda()}
    <section class="v3-foot two">
      ${OpinionBox(ops, { showSub: true })}
      <div class="v3-last">${Latest(heroIds, 5)}${AD.friend()}</div>
    </section>
  </main>`;
}

// ===== sección (SectionPageV2) =====
function section(sec) {
  const name = secName(sec);
  const list = ORDER.filter(a => a.sec === sec);
  if (sec === "opinion") return `<main class="front v2">${SectionHead(name, list.length + (list.length === 1 ? " columna" : " columnas"))}<div style="max-width:var(--article-w)">${OpinionBox(list, { title: "", showSub: true })}</div></main>`;
  const [first, ...more] = list;
  return `<main class="front v2">
    ${SectionHead(name, list.length + (list.length === 1 ? " noticia" : " noticias") + " · últimos 30 días")}
    <div class="lower">
      <div class="blocks">
        ${first ? `<section class="sec-lead">${Card(first, { variant: "lead", photo: true, sub: true })}</section>` : ""}
        ${more.length ? `<div class="sec-grid">${more.map(a => Card(a, { variant: "list", photo: true, sub: true })).join("")}</div>` : ""}
      </div>
      <aside class="rail">${Latest(list.map(a => a.id), 5, "Lo último en El Panadero")}${AD.tv()}</aside>
    </div>
  </main>`;
}

// ===== noticia (ArticlePageV2) =====
function article(a) {
  const rot = [AD.family, AD.tv, AD.friend][A.indexOf(a) % 3];
  const li = a.body.findIndex(p => p.startsWith("## "));
  const adAt = li > 1 ? li : 2;
  const out = [];
  a.body.forEach((p, i) => {
    if (i === adAt) out.push(rot());
    if (p.startsWith("## ")) out.push(`<h3 class="ep-ladillo">${p.slice(3)}</h3>`);
    else if (p.startsWith("<span class='howto'>")) out.push(`<p class="ep-howto">${p.replace(/^<span class='howto'>|<\/span>$/g, "")}</p>`);
    else out.push(`<p>${p}</p>`);
  });
  if (adAt >= a.body.length) out.push(rot());
  const body = `<div class="ep-body dropcap">${out.join("")}</div>`;
  const rail = `<aside class="rail art-rail">${Latest([a.id], 5)}${AD.family("only-desk")}</aside>`;
  const s = seoOf(a.id);
  const len = (t, max) => `<span class="cnt${t.length > max ? " over" : ""}">${t.length}/${max}</span>`;
  const seo = `<div class="ep-tags" aria-label="Etiquetas">${s.tags.map(t => `<span class="ep-tag">${t}</span>`).join("")}</div>
    <details class="ep-seo"><summary>Ficha SEO de esta noticia</summary><dl>
      <dt>Título SEO ${len(s.title, 60)}</dt><dd>${s.title}</dd><dt>Meta descripción ${len(s.desc, 155)}</dt><dd>${s.desc}</dd>
      <dt>URL</dt><dd class="mono">${s.url}</dd><dt>Palabras clave</dt><dd>${s.tags.join(", ")}</dd>
      <dt>Marcado</dt><dd>${a.sec === "opinion" ? "OpinionNewsArticle" : "NewsArticle"} (schema.org), Open Graph y Twitter Card, URL canónica</dd></dl>
      <div class="ep-serp" aria-label="Vista previa en Google"><span class="ep-serp-site">El Panadero · ${s.url.replace("https://", "").replace(/\//g, " › ")}</span><span class="ep-serp-title">${s.title} | El Panadero</span><span class="ep-serp-desc">${a.date} — ${s.desc}</span></div></details>`;
  const ia = iaLink(a);
  if (a.sec === "opinion") return `<div class="art-layout"><article class="ep-article opinion">
    <a class="ep-back" href="#opinion">← Opinión</a>
    ${a.ficticia ? `<span class="ep-fict">Texto de prueba · firma ficticia</span>` : ""}
    ${Kicker(a.kicker)}<h1>${a.title}</h1><p class="ep-sub">${a.sub}</p>
    <div class="ep-meta"><span class="ep-firma"><span class="ep-av lg">${initials(a.autor)}</span><span><b>${a.autor}</b><span class="cargo">${a.autor_cargo || ""}</span></span></span><span style="margin-left:auto;align-self:center">${whenOf(a)}${ia}</span></div>
    ${body}${seo}
  </article>${rail}</div><div style="margin-bottom:32px">${Mega()}</div>`;
  const rel = ORDER.filter(x => x.id !== a.id && x.sec === a.sec).concat(ORDER.filter(x => x.id !== a.id && x.sec !== a.sec && x.sec !== "opinion")).slice(0, 3);
  return `<div class="art-layout"><article class="ep-article">
    <a class="ep-back" href="#${a.sec}">← ${secName(a.sec)}</a>
    ${Kicker(a.kicker)}<h1>${a.title}</h1><p class="ep-sub">${a.sub}</p>
    <div class="ep-meta"><span><b>${a.firma || "Redacción El Panadero"}</b></span><span>Alcalá de Guadaíra</span><span>${whenOf(a)}${ia}</span>${extSrc(a) ? `<span>Fuente: <b style="font-weight:600">${extSrc(a)}</b></span>` : ""}</div>
    <figure class="ep-figure">${Photo(a, { lazy: false })}<figcaption>${a.caption || ""}${credOf(a)}</figcaption></figure>
    ${(a.claves && a.claves.length) ? `<aside class="ep-claves" aria-label="Claves"><p class="ep-label">Claves</p><ul>${a.claves.map(c => `<li>${c}</li>`).join("")}</ul></aside>` : ""}
    ${body}
    <p class="ep-byline ep-errline">${a.fuente_url && !ownSrc(a) && extSrc(a) ? `Fuente original: <a href="${a.fuente_url}" target="_blank" rel="noopener">${extSrc(a)}</a> · ` : ""}¿Ha visto un error? <a href="mailto:redaccion@elpanadero.es">redaccion@elpanadero.es</a></p>
    ${seo}
    <div class="ep-related"><p class="ep-label" style="margin:0">Más en El Panadero</p><ul>${rel.map(r => `<li><a href="#${r.id}">${Kicker(r.kicker)}<h3>${r.title}</h3></a></li>`).join("")}</ul></div>
  </article>${rail}</div><div style="margin-bottom:32px">${Mega()}</div>`;
}
function howWeWork() {
  return `<article class="ep-article"><a class="ep-back" href="#portada">← Portada</a><h1>Cómo trabajamos</h1><div class="ep-body dropcap">
    <p>En El Panadero conviven dos formas de trabajo. Los periodistas de Producciones Viva Media S.L. y MiGuadaíraTV escriben y firman sus propias piezas. Además, una parte de la información se elabora con ayuda de un sistema de inteligencia artificial a partir de fuentes públicas: notas oficiales y boletines, que se citan y enlazan en cada pieza. Cuando un hecho lo ha adelantado otro medio, primero se busca la nota o el documento oficial. Si no existe, solo se publica cuando al menos dos medios distintos lo han contado, y se redacta con información propia, sin copiar sus textos ni usar sus fotos. Lo que publica un solo medio y no se puede contrastar no se publica. Los reportajes de MiGuadaíraTV se tratan como información propia del periódico.</p>
    <p>Todos los textos siguen las mismas normas: no se inventan datos, nombres ni declaraciones; las valoraciones se atribuyen a quien las hace, y lo que no se ha podido comprobar se deja fuera o se indica.</p>
    <p>Cada pieza dice en su firma cómo se ha hecho. «Elaborado con IA» significa que el texto lo ha generado un sistema de inteligencia artificial y se ha publicado sin revisión humana previa. «Elaborado con ayuda de IA» indica que un periodista lo ha revisado y comprobado antes de publicarlo. Las piezas sin indicación están escritas por la redacción. El artículo 50 del Reglamento europeo de Inteligencia Artificial obliga a avisar cuando un texto sobre asuntos de interés público se ha generado con inteligencia artificial y se publica sin revisión humana.</p>
    <p>Si detecta un error, escríbanos a redaccion@elpanadero.es y lo corregiremos.</p></div></article>`;
}

// laterales 450×1000: cada uno alterna sus dos ofertas (con su foto) durante 30 s y se para en la que toca en esta página
const skySlide = (cls, photo, alt, inner, href = VM) => `<span class="sl ${cls}" data-href="${href}"><span class="wipe"></span><span class="pic kb"><img src="publi/fotos-vm/${photo}.jpg" alt="${alt}"></span><span class="txt">${inner}</span></span>`;
const skyAd = (slides, end) => `<span class="ep-ad-label">Publicidad</span><div class="sky-wrap"><a class="vm vmx vm-sky" href="${VM}" target="_blank" rel="sponsored noopener" aria-label="Anuncio de Vivamóvil" data-steps="300,800,1300,1900,2600" data-dur="7200" data-loops="2" data-end="${end}">${LogoCard()}${TelCard(12200)}<span class="logo-box"><img src="${LOGO}" alt="Vivamóvil"></span><span class="slides">${slides.map((sl, i) => (i === 0 ? sl.replace('<span class="sl ', '<span data-steps="1600,2100,2600,3200,3900" data-dur="8400" class="sl ') : sl)).map((sl, i) => i === end ? sl.replace('class="sl ', 'class="sl act ') : sl).join("")}</span></a></div>`;
const RAILS = {
  left: [
    () => skySlide("", "chico", "Cliente de Vivamóvil con su móvil", `<span class="eyebrow kx l k1">${T.tandem.nombre}</span><h4 class="kx k2">Fibra y dos móviles ilimitados</h4><p class="kx k3">${T.tandem.datos} y ${T.tandem.tv}</p>${Price(T.tandem.precio, "€/mes", "kx pop k4")}<span class="cta kx k5">Lo quiero</span>`, T.tandem.url),
    () => skySlide("lime", "promo-amigo", "Dos clientes de Vivamóvil", `<span class="eyebrow kx l k1">Plan Amigo</span><h4 class="kx k2"><span class="cnt" data-to="${PR.amigo.total_meses}">${PR.amigo.total_meses}</span> meses gratis entre los dos</h4><p class="kx k3">Trae a un amigo: ${PR.amigo.meses_cliente} meses para ti y ${PR.amigo.meses_amigo} para él</p><span class="cta kx k5" style="margin-top:auto">Infórmate</span>`)
  ],
  right: [
    () => skySlide("", "presentadores", "Presentadores de las teles locales de Vivamóvil", `<span class="eyebrow kx l k1">MiGuadaíraTV</span><h4 class="kx k2">La tele de Alcalá, solo en Vivamóvil</h4><p class="kx k3">Con ${T.family.nombre}: fibra, ${T.family.tv} y móviles ilimitados</p>${Price(T.family.precio, "€/mes", "kx pop k4")}<span class="cta kx k5">Ver tarifa</span>`, PR.miguadairatv_url),
    () => skySlide("white", "xiaomi", "Productos Xiaomi", `<span class="eyebrow kx l k1">Regala Xiaomi</span><h4 class="kx k2">Un ${PR.xiaomi.descuento} de descuento para clientes</h4><p class="kx k3">Móviles, robots aspiradores, patinetes y más</p><span class="cta kx k5" style="margin-top:auto">Ver catálogo</span>`, PR.xiaomi.url)
  ]
};
let railTurn = 0;
function mountRails() {
  const i = railTurn++ % 2;
  document.getElementById("sky-l").innerHTML = skyAd(RAILS.left.map(f => f()), i);
  document.getElementById("sky-r").innerHTML = skyAd(RAILS.right.map(f => f()), i);
  fitRails();
}
const SKY_W = 450, SKY_H = 1000, GAP = 24;
function fitRails() {
  const vw = window.innerWidth, vh = window.innerHeight;
  const COL = matchMedia("(min-width:1720px)").matches ? 1300 : 1180;
  const side = (vw - COL) / 2 - GAP * 2;
  const nav = document.querySelector(".ep-nav").getBoundingClientRect();
  const top = Math.max(nav.bottom, 0) + 14;
  const w = Math.min(SKY_W, side, (vh - top - 34) * SKY_W / SKY_H);
  ["sky-l", "sky-r"].forEach(id => {
    const el = document.getElementById(id);
    if (w < 160) { el.classList.remove("on"); return; }
    el.classList.add("on");
    const s = w / SKY_W, wrap = el.querySelector(".sky-wrap"), ad = el.querySelector(".vm-sky");
    wrap.style.width = w + "px"; wrap.style.height = SKY_H * s + "px";
    ad.style.transform = `scale(${s})`;
    el.style[id === "sky-l" ? "left" : "right"] = `calc(50% - ${COL / 2 + GAP}px - ${w}px)`;
    el.style.top = top + "px";
  });
}
window.addEventListener("resize", fitRails);
window.addEventListener("scroll", fitRails, { passive: true });

// ===== tema claro / oscuro =====
const themeBtn = document.getElementById("theme");
const isDark = () => { const t = document.documentElement.dataset.theme; return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; };
const paintTheme = () => { if (themeBtn) themeBtn.textContent = isDark() ? "Tema claro" : "Tema oscuro"; };
try { const t = localStorage.getItem("ep-theme"); if (t) document.documentElement.dataset.theme = t; } catch (e) {}
if (themeBtn) themeBtn.addEventListener("click", () => { const t = isDark() ? "light" : "dark"; document.documentElement.dataset.theme = t; try { localStorage.setItem("ep-theme", t); } catch (e) {} paintTheme(); });
paintTheme();

function render() {
  /* La Mesa solo funciona dentro de Claude */
  const h = (location.hash || "#portada").slice(1);
  const app = document.getElementById("app");
  app.removeAttribute("data-previa");
  let current = "portada";
  if (h === "como-trabajamos") { app.innerHTML = howWeWork(); applySeo(null); document.title = "Cómo trabajamos | El Panadero"; }
  else if (byId[h]) { app.innerHTML = article(byId[h]); current = byId[h].sec; applySeo(byId[h]); }
  else if (SECTIONS.some(s => s[0] === h) && h !== "portada") { app.innerHTML = section(h); current = h; applySeo(null); document.title = secName(h) + " en Alcalá de Guadaíra | El Panadero"; }
  else { const m = h.match(/^portada-([234])$/); app.innerHTML = front(m && m[1]); applySeo(null); }
  document.getElementById("nav").innerHTML = SECTIONS.map(([id, n]) => `<a href="#${id}"${id === current ? ' aria-current="page"' : ""}>${n}</a>`).join("");
  mountRails();
  window.scrollTo(0, 0);
  if (window.VMAnim) VMAnim.scan(document);
}
window.addEventListener("hashchange", render);
const fecha = (() => { const [y, m, d] = HOY.split("-").map(Number); return new Date(y, m - 1, d).toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); })();
if (document.getElementById("today")) document.getElementById("today").textContent = fecha;
document.getElementById("today2").textContent = fecha;
document.getElementById("foot-secs").innerHTML = SECTIONS.map(([id, n]) => `<a href="#${id}">${n}</a>`).join("");
mountStaticAds();
/* Visitas por noticia. Cloudflare Web Analytics solo distingue páginas por la ruta y solo cuenta
   cambios hechos con pushState (no los de «#» ni los de «?»). Cada noticia lleva su propia ruta,
   /n/<id>#<id>; la web sigue mostrando lo que indica el «#». Las rutas /n/<id> existen de verdad:
   construir.py crea n/<id>.html con la vista previa de la noticia, que redirige a /#<id>. */
(function () {
  try { const r = sessionStorage.getItem("ec-ref"); if (r !== null) { sessionStorage.removeItem("ec-ref"); Object.defineProperty(document, "referrer", { get: () => r }); } } catch (e) {}
  if (!window.history || !history.pushState) return;
  const dePath = () => { const m = location.pathname.match(/^\/n\/([^\/]+)/); return m ? decodeURIComponent(m[1]) : ""; };
  const actual = () => (location.hash || "").slice(1) || dePath() || "portada";
  const dir = h => byId[h] ? "/n/" + encodeURIComponent(h) + "#" + h : "/#" + (h || "portada");
  // Al entrar: la dirección se ajusta antes de que cargue el contador, sin crear historial.
  try { history.replaceState(history.state, "", dir(actual())); } catch (e) {}
  document.addEventListener("click", e => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.target) return;
    const h = a.getAttribute("href").slice(1);
    if (!h) return;
    e.preventDefault();
    if (h !== actual()) history.pushState(null, "", dir(h));
    render();
  });
  window.addEventListener("popstate", render);
})();
render();
