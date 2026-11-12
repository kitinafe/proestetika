/* =========================================================
   PROЭСТЕТИКА — общий движок страниц
   Страница описывается объектом window.PAGE (файлы в js/data/),
   этот скрипт собирает из него разметку и включает интерактив.
   ========================================================= */

/* ---------- НАСТРОЙКИ: заменить на реальные ---------- */
const TG_LINK = "https://t.me/USERNAME";            // TODO: Telegram Елены / менеджера
const WA_LINK = "https://wa.me/000000000000";       // TODO: номер WhatsApp в международном формате
const INSTAGRAM_LINK = "https://instagram.com/";    // TODO: Instagram Елены
const FORM_ENDPOINT = "";                           // TODO: webhook для заявок. Пусто = демо-режим

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const attr = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pad = (n) => String(n).padStart(2, "0");

const P = window.PAGE || {};
const R = P.root || "";
const img = (src) => (/^(https?:|data:)/.test(src) ? src : R + src);

/* ---------- иконки ---------- */
const ICONS = {
  plus: '<path d="M12 3v18M3 12h18"/>',
  arrow: '<path d="M5 19l14-14M9 5h10v10"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
  heart: '<path d="M12 21s-7-4.5-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6.5-7 11-7 11z"/>',
  book: '<path d="M4 5h7a3 3 0 0 1 3 3v11a2 2 0 0 0-2-2H4zM20 5h-6"/><path d="M20 5v12h-6"/>',
  person: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  star: '<path d="M12 2l2.5 6.5L21 9l-5 4.5L17.5 21 12 17l-5.5 4L8 13.5 3 9l6.5-.5z"/>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  zoom: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5M11 8v6M8 11h6"/>',
  prev: '<path d="M15 5l-7 7 7 7"/>',
  next: '<path d="M9 5l7 7-7 7"/>',
  tg: '<path d="M21 4L3 11l6 2 2 6 3-4 5 4z"/>',
  wa: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/>'
};
const icon = (name) => `<svg viewBox="0 0 24 24">${ICONS[name] || ICONS.plus}</svg>`;
const head = (s, cls = "", light = false) => `
  <div class="section-head ${cls} reveal">
    ${s.eyebrow ? `<p class="eyebrow${light ? "" : " eyebrow--dark"}">${s.eyebrow}</p>` : ""}
    <h2 class="h2${light ? " h2--light" : ""}">${s.title}${s.em ? ` <em>${s.em}</em>` : ""}</h2>
    ${s.sub ? `<p class="section-head__sub">${s.sub}</p>` : ""}
  </div>`;

/* =========================================================
   Секции
   ========================================================= */
function vHeader() {
  const L = P.langSwitch;
  const lang = L ? `
    <div class="lang" role="navigation" aria-label="${attr(L.label || "")}">
      ${L.items.map((i) => `<a class="lang__opt${i.active ? " is-active" : ""}" href="${attr(i.href)}" title="${attr(i.title)}" lang="${attr(i.lang)}">${i.code}<span>${i.stream}</span></a>`).join("")}
    </div>` : "";
  return `
  <header class="header" id="header">
    <div class="container header__inner">
      <a href="${attr(P.brand.href || "#top")}" class="logo" aria-label="${attr(P.brand.main + P.brand.em)}">
        <span class="logo__main">${P.brand.main}<em>${P.brand.em}</em></span>
        <span class="logo__sub">${P.brand.sub}</span>
      </a>
      <nav class="nav" id="nav">${P.nav.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}</nav>
      ${lang}
      <a href="#apply" class="btn btn--gold btn--sm header__cta">${P.cta}</a>
      <button class="burger" id="burger" aria-label="${attr(P.ui.menu)}" aria-expanded="false"><span></span><span></span></button>
    </div>
  </header>`;
}

function vHero() {
  const h = P.hero;
  const dir = P.dirSwitch ? `
    <div class="dir-switch reveal">
      <span class="dir-switch__label">${P.dirSwitch.label}</span>
      <div class="dir-switch__opts">${P.dirSwitch.items.map((i) => `<a href="${attr(i.href)}" class="${i.active ? "is-active" : ""}">${i.label}</a>`).join("")}</div>
    </div>` : "";
  return `
  <section class="hero section--dark">
    <div class="hero__glow"></div>
    <canvas class="dust" id="dust" aria-hidden="true"></canvas>
    <div class="container hero__grid">
      <div class="hero__text">
        <div class="pills reveal">${h.pills.map(([l, v]) => `<div class="pill"><span class="pill__label">${l}</span><span class="pill__value">${v}</span></div>`).join("")}</div>
        ${dir}
        <p class="eyebrow reveal">${h.eyebrow}</p>
        <h1 class="hero__title reveal">${h.title}<span class="hero__title-italic">${h.italic}</span></h1>
        <p class="hero__lead reveal"><span class="dash"></span>${h.lead}</p>
        <div class="hero__actions reveal">
          <a href="#apply" class="btn btn--gold">${h.primary}</a>
          <a href="#program" class="btn btn--ghost">${h.secondary}</a>
        </div>
      </div>
      <div class="hero__visual reveal">
        <div class="arch" data-parallax="0.05"><img src="${img(h.photo)}" alt="${attr(h.alt)}" fetchpriority="high"></div>
        <div class="float-card float-card--author">
          <p class="float-card__name">${h.card.name}</p>
          <span class="float-card__line"></span>
          ${h.card.lines.map((l) => `<p>${l}</p>`).join("")}
        </div>
        <div class="float-card float-card--stat"><span class="float-card__num">${h.stat.num}</span><span>${h.stat.text}</span></div>
      </div>
    </div>
  </section>`;
}

const vStats = () => `
  <section class="stats"><div class="container stats__grid">
    ${P.stats.map(([n, t]) => `<div class="stat reveal"><span class="stat__num">${n}</span><span class="stat__txt">${t}</span></div>`).join("")}
  </div></section>`;

function vWhom() {
  const s = P.whom;
  return `
  <section class="section section--light" id="for-whom"><div class="container">
    ${head(s)}
    ${s.intro ? `<p class="lead-text reveal">${s.intro}</p>` : ""}
    <div class="whom-grid">${s.cards.map((c) => `
      <article class="whom-card reveal">
        <div class="whom-card__head"><span class="icon-badge">${icon(c.icon)}</span><h3>${c.title}</h3></div>
        <ul class="ticks">${c.items.map((i) => `<li>${i}</li>`).join("")}</ul>
      </article>`).join("")}
    </div>
    ${s.note ? `<p class="footnote reveal">${s.note}</p>` : ""}
  </div></section>`;
}

function vTasks() {
  const s = P.tasks;
  return `
  <section class="section section--bone"><div class="container">
    ${head(s, "section-head--center")}
    <div class="result-rows">${s.rows.map(([t, r], i) => `
      <div class="result-row reveal">
        <div class="result-row__topic"><span class="result-row__num">${pad(i + 1)}</span><p>${t}</p></div>
        <div class="result-row__res"><h4>${s.label}</h4><p>${r}</p></div>
      </div>`).join("")}
    </div>
  </div></section>`;
}

function vModule(m, i, s) {
  const L = s.labels;
  const full = m.get || m.cases || m.result;
  return `
    <article class="module reveal${i === 0 ? " is-open" : ""}${m.profile ? " module--profile" : ""}">
      <div class="module__tab"><span>${s.tabLabel} ${pad(i + 1)}</span></div>
      <div class="module__card">
        <button class="module__head" aria-expanded="${i === 0}">
          <span class="module__num">${pad(i + 1)}</span>
          <span>
            ${m.profile ? `<span class="module__badge">${s.profileTag}</span>` : ""}
            <span class="module__title">${m.title}</span>
            ${m.sub ? `<p class="module__sub">${m.sub}</p>` : ""}
          </span>
          <span class="plus" aria-hidden="true"></span>
        </button>
        <div class="module__body"><div>
          <div class="module__content${full ? "" : " module__content--simple"}">
            <div class="module__col">
              <p class="module__label">${L.learn}</p>
              <ul class="module__list">${m.learn.map((l) => `<li>${l}</li>`).join("")}</ul>
              ${!full && m.warn ? `<p class="module__note">${m.warn}</p>` : ""}
            </div>
            ${full ? `
            <div class="module__col">
              ${m.get ? `<p class="module__label">${L.get}</p><p class="module__text">${m.get}</p>` : ""}
              ${m.cases ? `<p class="module__label">${L.cases}</p><p class="module__text">${m.cases}</p>` : ""}
            </div>
            <div class="module__result">
              <h4>${L.result}</h4>
              <p>${m.result}</p>
              ${m.warn ? `<p class="module__warn">${m.warn}</p>` : ""}
            </div>` : ""}
          </div>
        </div></div>
      </div>
    </article>`;
}

function vProgram() {
  const s = P.program;
  return `
  <section class="section section--dark section--texture" id="program"><div class="container">
    ${head(s, "section-head--center", true)}
    ${P.dirSwitch && s.dirNote ? `<div class="dir-note reveal">${s.dirNote}</div>` : ""}
    <div class="modules" id="modules">${s.modules.map((m, i) => vModule(m, i, s)).join("")}</div>
    ${s.note ? `<p class="footnote footnote--light reveal">${s.note}</p>` : ""}
  </div></section>`;
}

function vPillars() {
  const s = P.pillars;
  const last = s.items.length - 1;
  return `
  <section class="section section--light"><div class="container">
    ${head(s)}
    <div class="pillars">${s.items.map(([t, p], i) => `
      <div class="pillar${i === last ? " pillar--wide" : ""} reveal"><span class="pillar__n">${pad(i + 1)}</span><h3>${t}</h3><p>${p}</p></div>`).join("")}
    </div>
  </div></section>`;
}

function vAuthor() {
  const s = P.author;
  return `
  <section class="section section--dark author" id="author">
    <div class="container author__grid">
      <div class="author__photo reveal">
        <div class="author__frame"><img src="${img(s.photo)}" alt="${attr(s.name + " " + s.em)}" loading="lazy"></div>
        <div class="author__badge"><span>Dr.</span> Olena Smyrnova</div>
      </div>
      <div class="author__text">
        <p class="eyebrow reveal">${s.eyebrow}</p>
        <h2 class="h2 h2--light reveal">${s.name} <em>${s.em}</em></h2>
        <p class="author__role reveal">${s.role}</p>
        <div class="author__card reveal"><h3>${s.cardTitle}</h3><ul class="checks">${s.items.map((i) => `<li>${i}</li>`).join("")}</ul></div>
        <blockquote class="quote reveal">${s.quote}<cite>${s.cite}</cite></blockquote>
        <a href="#" class="link-arrow reveal js-ig" target="_blank" rel="noopener">${s.instagram} <span>→</span></a>
      </div>
    </div>
  </section>`;
}

function vValues() {
  const s = P.values;
  return `
  <section class="section section--bone values"><div class="container">
    ${head(s, "section-head--center")}
    <div class="fan">${s.cards.map((c, i) => `
      <article class="fan-card fan-card--${c.tone} reveal">
        <span class="fan-card__idx">[${i + 1}/${s.cards.length}]</span>
        <span class="fan-card__icon">${icon(c.icon)}</span>
        <h3>${c.title} <em>${c.em}</em></h3>
        <p>${c.text}</p>
      </article>`).join("")}
    </div>
  </div></section>`;
}

function vTariffs() {
  const s = P.tariffs;
  return `
  <section class="section section--deep" id="tariffs"><div class="container">
    ${head(s, "section-head--center", true)}
    <div class="tariffs">${s.plans.map((t) => `
      <article class="tariff${t.featured ? " tariff--featured" : ""} reveal">
        ${t.ribbon ? `<span class="tariff__ribbon">${t.ribbon}</span>` : ""}
        <div class="tariff__top"><span class="tariff__bg">${(t.name + " ").repeat(4)}</span><span class="tariff__tag">${t.tag}</span></div>
        <h3 class="tariff__name">${t.name}</h3>
        <p class="tariff__sub">${t.sub}</p>
        ${t.who ? `<p class="tariff__who">${t.who}</p>` : ""}
        <ul class="tlist">${t.items.map((it) => {
          const [text, mod] = Array.isArray(it) ? it : [it];
          return `<li${mod ? ` class="${mod}"` : ""}>${text}</li>`;
        }).join("")}</ul>
        ${t.addon ? `<p class="tariff__addon">${t.addon}</p>` : ""}
        <div class="tariff__price">${t.from ? `<span class="tariff__from">${t.from}</span>` : ""}${t.price}</div>
        <div class="tariff__btns">
          <a href="#apply" class="btn btn--gold btn--block" data-tariff="${t.id}">${t.btn}</a>
          <a href="#apply" class="btn btn--light btn--block" data-tariff="${t.id}" data-question>${s.ask}</a>
        </div>
      </article>`).join("")}
    </div>
    ${s.note ? `<p class="tariffs__note reveal">${s.note}</p>` : ""}
    ${s.extra ? `
    <details class="vip-details reveal">
      <summary><span>${s.extra.summary}</span><span class="plus"></span></summary>
      <div class="vip-details__body"><p>${s.extra.text}</p>
        ${s.extra.list ? `<ul class="vip-list">${s.extra.list.map((l) => `<li>${l}</li>`).join("")}</ul>` : ""}
      </div>
    </details>` : ""}
  </div></section>`;
}

function vEvents() {
  const s = P.events;
  return `
  <section class="section section--dark antalya" id="events">
    <div class="container antalya__grid">
      <div class="antalya__text">
        <p class="eyebrow reveal">${s.eyebrow}</p>
        <h2 class="h2 h2--light reveal">${s.title} <em>${s.em}</em></h2>
        <p class="antalya__lead reveal">${s.lead}</p>
        ${s.locations ? `<div class="locations reveal">${s.locations.map((l) => `
          <div class="location"><span class="location__name">${l.name}</span><span class="location__lang">${l.lang}</span></div>`).join("")}</div>` : ""}
        <div class="antalya__list">${s.items.map((i) => `<div class="mini reveal"><span>✦</span>${i}</div>`).join("")}</div>
        ${s.org ? `
        <details class="org reveal">
          <summary><span>${s.org.title}</span><span class="plus"></span></summary>
          <ul class="ticks ticks--light">${s.org.items.map((i) => `<li>${i}</li>`).join("")}</ul>
          <p>${s.org.note}</p>
        </details>` : ""}
        <p class="footnote footnote--light reveal">${s.note}</p>
      </div>
      <div class="antalya__visual reveal">
        <div class="antalya__sun"></div>
        <div class="antalya__photo"><img src="${img(s.photo)}" alt="${attr(s.alt)}" loading="lazy"></div>
        ${s.chips.map((c, i) => `<div class="antalya__chip antalya__chip--${i + 1}">${c}</div>`).join("")}
      </div>
    </div>
  </section>`;
}

function vReviews() {
  const s = P.reviews;
  return `
  <section class="section section--light" id="reviews"><div class="container">
    <div class="section-head section-head--split reveal">
      <div>
        <p class="eyebrow eyebrow--dark">${s.eyebrow}</p>
        <h2 class="h2">${s.title} <em>${s.em}</em></h2>
      </div>
      <div class="carousel-nav">
        <button class="round-btn" id="revPrev" aria-label="${attr(P.ui.prev)}">${icon("prev")}</button>
        <button class="round-btn" id="revNext" aria-label="${attr(P.ui.next)}">${icon("next")}</button>
      </div>
    </div>
    <div class="reviews" id="reviewsTrack">${s.items.map((r) => `
      <article class="review">
        <button class="review__img" data-full="${attr(img(r.photo))}" aria-label="${attr(P.ui.zoom + ": " + r.name)}">
          <img src="${img(r.photo)}" alt="${attr(r.name)}" loading="lazy">
          <span class="review__zoom">${icon("zoom")}</span>
        </button>
        <div class="review__body">
          <h3 class="review__name">${r.name}</h3>
          <p class="review__spec">${r.spec}</p>
          <blockquote class="review__text">${r.text}</blockquote>
          ${r.note ? `<p class="review__note">${r.note}</p>` : ""}
        </div>
      </article>`).join("")}
    </div>
    <p class="footnote reveal">${s.note}</p>
  </div></section>`;
}

function vCert() {
  const s = P.cert;
  let visual;
  if (s.image) {
    visual = `
      <button class="cert cert--real" data-full="${attr(img(s.image))}" aria-label="${attr(P.ui.zoom)}">
        <img src="${img(s.image)}" alt="${attr(s.imageAlt)}" loading="lazy">
        <span class="cert__stamp">${s.stamp}</span>
        <span class="review__zoom">${icon("zoom")}</span>
      </button>`;
  } else {
    const m = s.mock;
    visual = `
      <div class="cert" aria-label="${attr(m.aria)}" role="img">
        <div class="cert__inner">
          <span class="cert__logo">PRO<em>ESTETYKA</em></span>
          <span class="cert__intl">international</span>
          <span class="cert__title">${m.title}</span>
          <span class="cert__line"></span>
          <span class="cert__name">${m.name}</span>
          <span class="cert__desc">${m.desc}</span>
          <div class="cert__foot"><span>${m.sign}<br><small>${m.signRole}</small></span><span class="cert__seal">PRO</span></div>
        </div>
        <span class="cert__stamp">${s.stamp}</span>
      </div>`;
  }
  return `
  <section class="section section--bone" id="certificate">
    <div class="container cert__grid">
      <div class="cert__text">
        <p class="eyebrow eyebrow--dark reveal">${s.eyebrow}</p>
        <h2 class="h2 reveal">${s.title} <em>${s.em}</em></h2>
        <p class="reveal">${s.text}</p>
        <ul class="checks checks--dark reveal">${s.items.map((i) => `<li>${i}</li>`).join("")}</ul>
        <p class="footnote reveal">${s.note}</p>
      </div>
      <div class="cert-visual reveal">
        <figure class="cert__grad" data-parallax="-0.06">
          <img src="${img("images/graduate-certificate.jpg")}" alt="${attr(s.gradCaption)}" loading="lazy">
          <figcaption>${s.gradCaption}</figcaption>
        </figure>
        ${visual}
      </div>
    </div>
  </section>`;
}

const vFaq = () => `
  <section class="section section--light" id="faq"><div class="container container--narrow">
    ${head(P.faq, "section-head--center")}
    <div class="faq">${P.faq.items.map(([q, a]) => `<details class="reveal"><summary>${q}<span class="plus" aria-hidden="true"></span></summary><p>${a}</p></details>`).join("")}</div>
  </div></section>`;

function vApply() {
  const s = P.apply;
  const F = s.fields;
  return `
  <section class="section section--deep apply" id="apply">
    <div class="container apply__grid">
      <div class="apply__text">
        <p class="eyebrow reveal">${s.eyebrow}</p>
        <h2 class="h2 h2--light reveal">${s.title} <em>${s.em}</em></h2>
        <p class="apply__lead reveal">${s.lead}</p>
        <div class="apply__photo reveal"><img src="${img(s.photo)}" alt="${attr(P.hero.alt)}" loading="lazy"></div>
      </div>
      <form class="form reveal" id="applyForm" novalidate>
        <input type="hidden" name="stream" value="${attr(s.stream)}">
        <div class="form__row">
          <label class="field"><span>${F.name} *</span><input type="text" name="name" required autocomplete="name" placeholder="${attr(F.namePh)}"></label>
          <label class="field"><span>${F.specialty} *</span>
            <select name="specialty" required>
              <option value="" disabled${s.defaultSpecialty ? "" : " selected"}>${F.choose}</option>
              ${s.specialties.map((o) => `<option${o === s.defaultSpecialty ? " selected" : ""}>${o}</option>`).join("")}
            </select>
          </label>
        </div>
        <div class="form__row">
          <label class="field"><span>${F.location} *</span><input type="text" name="location" required placeholder="${attr(F.locationPh)}"></label>
          <label class="field"><span>${F.tariff}</span>
            <select name="tariff" id="tariffSelect">${s.tariffOptions.map(([v, l]) => `<option value="${attr(v)}">${l}</option>`).join("")}</select>
          </label>
        </div>
        <label class="field"><span>${F.contact} *</span><input type="text" name="contact" required placeholder="${attr(F.contactPh)}"></label>
        <label class="field"><span>${F.message}</span><textarea name="message" rows="3" placeholder="${attr(F.messagePh)}"></textarea></label>
        <label class="consent"><input type="checkbox" name="consent" required> <span>${s.consent}</span></label>
        <button type="submit" class="btn btn--gold btn--block">${s.submit}</button>
        <p class="form__status" id="formStatus" role="status"></p>
        <div class="form__or"><span>${s.or}</span></div>
        <div class="messengers">
          <a class="msg msg--tg js-tg" href="#" target="_blank" rel="noopener">${icon("tg")}Telegram</a>
          <a class="msg msg--wa js-wa" href="#" target="_blank" rel="noopener">${icon("wa")}WhatsApp</a>
        </div>
      </form>
    </div>
  </section>`;
}

function vFooter() {
  const f = P.footer;
  return `
  <footer class="footer">
    <div class="container footer__grid">
      <div>
        <a href="#top" class="logo"><span class="logo__main">${P.brand.main}<em>${P.brand.em}</em></span><span class="logo__sub">${P.brand.sub}</span></a>
        <p class="footer__muted">${f.text}</p>
        ${f.other ? `<a class="footer__other" href="${attr(f.other.href)}" lang="${attr(f.other.lang)}">${f.other.label} →</a>` : ""}
      </div>
      <nav class="footer__links">${f.links.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}</nav>
      <nav class="footer__links">${f.legal.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}</nav>
    </div>
    <div class="container footer__legal">
      <p>${f.disclaimer}</p>
      <p>© <span id="year"></span> ${f.copy}</p>
    </div>
  </footer>
  <a href="#" class="fab js-tg" target="_blank" rel="noopener" aria-label="Telegram">${icon("tg")}</a>
  <div class="scroll-progress" id="scrollProgress" aria-hidden="true"></div>
  <div class="cursor-glow" id="cursorGlow" aria-hidden="true"></div>
  <div class="lightbox" id="lightbox" aria-hidden="true"><button class="lightbox__close" aria-label="${attr(P.ui.close)}">×</button><img alt=""></div>`;
}

const SECTIONS = { hero: vHero, stats: vStats, whom: vWhom, tasks: vTasks, program: vProgram, pillars: vPillars, author: vAuthor, values: vValues, tariffs: vTariffs, events: vEvents, reviews: vReviews, cert: vCert, faq: vFaq, apply: vApply };
const ORDER = ["hero", "stats", "whom", "tasks", "program", "pillars", "author", "values", "tariffs", "events", "reviews", "cert", "faq", "apply"];

function renderPage() {
  const app = $("#app");
  if (!app || !P.brand) return false;
  app.innerHTML = vHeader() + `<main id="top">${ORDER.filter((k) => P[k]).map((k) => SECTIONS[k]()).join("")}</main>` + vFooter();
  return true;
}

/* =========================================================
   Интерактив
   ========================================================= */
const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE_POINTER = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

function initModules() {
  $("#modules")?.addEventListener("click", (e) => {
    const h = e.target.closest(".module__head");
    if (!h) return;
    const open = h.closest(".module").classList.toggle("is-open");
    h.setAttribute("aria-expanded", open);
  });
}

function initReviews() {
  const root = $("#reviewsTrack");
  if (!root) return;
  const step = () => (root.firstElementChild ? root.firstElementChild.getBoundingClientRect().width + 24 : 300);
  $("#revPrev")?.addEventListener("click", () => root.scrollBy({ left: -step(), behavior: "smooth" }));
  $("#revNext")?.addEventListener("click", () => root.scrollBy({ left: step(), behavior: "smooth" }));
}

function initLightbox() {
  const box = $("#lightbox");
  if (!box) return;
  const im = $("img", box);
  const close = () => { box.classList.remove("is-open"); box.setAttribute("aria-hidden", "true"); };
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-full]");
    if (t) { im.src = t.dataset.full; box.classList.add("is-open"); box.setAttribute("aria-hidden", "false"); return; }
    if (e.target === box || e.target.closest(".lightbox__close")) close();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
}

function initHeader() {
  const header = $("#header");
  if (!header) return;
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  const burger = $("#burger");
  const nav = $("#nav");
  if (!burger || !nav) return;
  const close = () => { nav.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); document.body.style.overflow = ""; };
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
  });
  $$("a", nav).forEach((a) => a.addEventListener("click", close));
}

function initReveal() {
  const items = $$(".reveal");
  if (!("IntersectionObserver" in window)) { items.forEach((el) => el.classList.add("is-visible")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  items.forEach((el) => io.observe(el));
}

function initLinks() {
  $$(".js-tg").forEach((a) => (a.href = TG_LINK));
  $$(".js-wa").forEach((a) => (a.href = WA_LINK));
  $$(".js-ig").forEach((a) => (a.href = INSTAGRAM_LINK));
  const y = $("#year");
  if (y) y.textContent = new Date().getFullYear();
}

function initForm() {
  const form = $("#applyForm");
  if (!form) return;
  const M = P.apply.msgs;
  const status = $("#formStatus");
  const select = $("#tariffSelect");
  $$("[data-tariff]").forEach((btn) => btn.addEventListener("click", () => {
    select.value = btn.dataset.tariff;
    const msg = form.elements.message;
    if (btn.hasAttribute("data-question") && !msg.value) msg.placeholder = `${M.question} ${btn.dataset.tariff}`;
  }));
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    let ok = true;
    ["name", "specialty", "location", "contact"].forEach((n) => {
      const el = form.elements[n];
      const bad = !el.value.trim();
      el.closest(".field").classList.toggle("is-error", bad);
      if (bad) ok = false;
    });
    const consent = form.elements.consent;
    consent.closest(".consent").classList.toggle("is-error", !consent.checked);
    if (!consent.checked) ok = false;
    status.classList.remove("is-error");
    if (!ok) { status.textContent = M.required; status.classList.add("is-error"); return; }
    const data = Object.fromEntries(new FormData(form));
    data.page = location.pathname;
    try {
      if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error(res.status);
      } else {
        console.info("[демо] заявка:", data);
      }
      form.reset();
      if (P.apply.defaultSpecialty) form.elements.specialty.value = P.apply.defaultSpecialty;
      status.textContent = M.ok;
    } catch (err) {
      status.textContent = M.fail;
      status.classList.add("is-error");
    }
  });
  $$(".field input, .field select").forEach((el) => el.addEventListener("input", () => el.closest(".field").classList.remove("is-error")));
}

function initAmbient() {
  const lines = `<svg class="ambient__lines" viewBox="0 0 1440 800" preserveAspectRatio="none">
      <path d="M-50 620 C 300 480, 600 760, 900 560 S 1300 380, 1500 520"/>
      <path d="M-50 260 C 260 380, 640 120, 980 300 S 1300 460, 1500 220"/></svg>`;
  $$(".section--dark, .section--deep").forEach((sec) => {
    const amb = document.createElement("div");
    amb.className = "ambient";
    amb.setAttribute("aria-hidden", "true");
    amb.innerHTML = `<div class="ambient__layer"><span class="orb orb--moss"></span><span class="orb orb--tan"></span><span class="orb orb--deep"></span></div>${lines}`;
    sec.prepend(amb);
  });
}

function initDust() {
  const canvas = $("#dust");
  if (!canvas || REDUCED) return;
  const ctx = canvas.getContext("2d");
  const hero = canvas.parentElement;
  const mouse = { x: -9999, y: -9999 };
  let w, h, dpr, parts = [], running = true;
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = hero.clientWidth; h = hero.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(90, (w * h) / 16000));
    parts = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.8 + .4,
      vx: (Math.random() - .5) * .15, vy: -(Math.random() * .25 + .05),
      a: Math.random() * .6 + .2, t: Math.random() * Math.PI * 2
    }));
  };
  const tick = () => {
    if (!running) return;
    ctx.clearRect(0, 0, w, h);
    for (const p of parts) {
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
      if (d2 < 22000) { const f = (22000 - d2) / 22000 * .6; const d = Math.sqrt(d2) || 1; p.vx += dx / d * f; p.vy += dy / d * f; }
      p.vx *= .94; p.vy = p.vy * .94 - .012;
      p.x += p.vx; p.y += p.vy; p.t += .02;
      if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
      if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(233,215,174,${p.a * (.6 + .4 * Math.sin(p.t))})`;
      ctx.shadowColor = "rgba(233,215,174,.8)"; ctx.shadowBlur = 6;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  };
  hero.addEventListener("mousemove", (e) => { const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  hero.addEventListener("mouseleave", () => { mouse.x = mouse.y = -9999; });
  new IntersectionObserver(([en]) => { const was = running; running = en.isIntersecting; if (running && !was) tick(); }).observe(hero);
  window.addEventListener("resize", resize);
  resize(); tick();
}

function initCursorGlow() {
  const glow = $("#cursorGlow");
  if (!glow || !FINE_POINTER || REDUCED) return;
  let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
  const loop = () => {
    x += (tx - x) * .12; y += (ty - y) * .12;
    glow.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    raf = Math.abs(tx - x) + Math.abs(ty - y) > .3 ? requestAnimationFrame(loop) : 0;
  };
  document.addEventListener("mousemove", (e) => {
    tx = e.clientX; ty = e.clientY;
    glow.classList.add("is-active");
    const under = document.elementFromPoint(e.clientX, e.clientY);
    glow.classList.toggle("is-light", !!under && !!under.closest(".section--light, .section--bone"));
    if (!raf) raf = requestAnimationFrame(loop);
  });
  document.addEventListener("mouseleave", () => glow.classList.remove("is-active"));
}

function initSpots() {
  if (!FINE_POINTER) return;
  $$(".whom-card, .tariff, .fan-card, .module__card, .pillar, .review, .result-row__topic, .mini, .form, .hub-card, .choice-card").forEach((el) => {
    el.classList.add("spot");
    if (el.closest(".section--light, .section--bone") && !el.classList.contains("whom-card") && !el.classList.contains("fan-card--green")) el.classList.add("spot--light");
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}

function initScrollFx() {
  const bar = $("#scrollProgress");
  const layers = $$(".ambient__layer");
  const items = $$("[data-parallax]");
  let ticking = false;
  const update = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    if (REDUCED) return;
    layers.forEach((l) => {
      const r = l.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      l.style.transform = `translate3d(0, ${((r.top + r.height / 2 - innerHeight / 2) / innerHeight) * -120}px, 0)`;
    });
    items.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) return;
      el.style.translate = `0 ${(r.top + r.height / 2 - innerHeight / 2) * (parseFloat(el.dataset.parallax) || 0)}px`;
    });
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener("resize", update);
  update();
}

/* ---------- старт ---------- */
renderPage();
initAmbient();
initHeader();
initModules();
initReviews();
initLinks();
initLightbox();
initForm();
initReveal();
initDust();
initCursorGlow();
initSpots();
initScrollFx();
