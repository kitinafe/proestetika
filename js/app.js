/* =========================================================
   PROЭСТЕТИКА — общий движок страниц
   Страница описывается объектом window.PAGE (файлы в js/data/),
   этот скрипт собирает из него разметку и включает интерактив.
   ========================================================= */

/* ---------- НАСТРОЙКИ ----------
   Пустая ссылка = кнопка на сайте скрыта. */
const TG_LINK = "";          // например "https://t.me/username"
const WA_LINK = "";          // например "https://wa.me/380000000000"
const INSTAGRAM_LINK = "";   // например "https://instagram.com/username"
const FORM_ENDPOINT = "https://script.google.com/macros/s/AKfycbyigC7ANypGyi7_Uxk-A21E-Zaf40krzdDIuypxYWEtyBigervi8Mw8MdYOTWecb1aL/exec"; // Google-скрипт из telegram/Code.gs

/* Этапы набора, время киевское.
   early: предзапись со скидкой → main: до старта → late: обучение идёт, ещё можно присоединиться → closed */
const DATES = {
  earlyEnd: new Date("2027-01-21T00:00:00+02:00"),
  start: new Date("2027-02-01T00:00:00+02:00"),
  joinEnd: new Date("2027-02-11T00:00:00+02:00")
};

/* Цены в евро: Слухач, З куратором, З тренером.
   PRICES_AFTER начнут действовать сами после предзаписи (с 21 января). null = цены не меняются */
const PRICES = { ua: [500, 800, 1000], intl: [800, 1300, 1600] };
const PRICES_AFTER = null;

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
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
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
  return `
  <section class="hero section--dark">
    <div class="hero__glow"></div>
    <canvas class="dust" id="dust" aria-hidden="true"></canvas>
    <div class="container hero__grid">
      <div class="hero__text">
        <div class="pills reveal">${h.pills.map(([l, v]) => `<div class="pill"><span class="pill__label">${l}</span><span class="pill__value">${v}</span></div>`).join("")}</div>
        <h1 class="hero__title reveal">${h.title}</h1>
        <p class="hero__result reveal">${h.result}</p>
        <a class="hero__proof reveal" href="#reviews"><b aria-hidden="true">${h.proof.num}</b><span>${h.proof.text}<u>${h.proof.link}</u></span></a>
        <p class="hero__lead reveal">${h.lead}</p>
        <div class="hero__actions reveal">
          <a href="#apply" class="btn btn--gold">${h.primary}</a>
          <a href="#program" class="btn btn--ghost">${h.secondary}</a>
        </div>
        ${vTimer()}
        <a class="hero__guarantee reveal" href="#guarantee">${icon("shield")}<span>${h.guarantee}</span></a>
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

function vTimer() {
  const T = P.timer;
  return `
  <div class="timer reveal" data-timer>
    <p class="timer__label" data-timer-label></p>
    <div class="timer__cells" data-timer-cells aria-hidden="true">
      ${["d", "h", "m", "s"].map((k) => `<div class="timer__cell"><b data-t="${k}">00</b><span>${T.units[k]}</span></div>`).join("")}
    </div>
  </div>`;
}

/* карточки «заголовок + текст»: проблемы, причины, бонусы, кому подойдёт */
const vCards = (key, id, tone, cls) => () => {
  const s = P[key];
  const light = tone === "section--dark" || tone === "section--deep";
  return `
  <section class="section ${tone}" id="${id}"><div class="container">
    ${head(s, "", light)}
    <div class="cards ${cls}">${s.cards.map((c, i) => `
      <article class="card reveal"${c.stage ? ` data-stage="${c.stage}"` : ""}>
        <span class="card__n">${pad(i + 1)}</span>
        ${c.title ? `<h3>${c.title}</h3>` : ""}
        <p>${c.text}</p>
        ${c.note ? `<p class="card__note">${c.note}</p>` : ""}
      </article>`).join("")}
    </div>
  </div></section>`;
};

function vResults() {
  const s = P.results;
  return `
  <section class="section section--light" id="results">
    <div class="container results">
      ${head(s)}
      <ol class="results__list">${s.items.map((i) => `<li class="reveal">${i}</li>`).join("")}</ol>
    </div>
    <div class="container"><p class="footnote reveal">${s.note}</p></div>
  </section>`;
}

function vGuarantee() {
  const s = P.guarantee;
  return `
  <section class="section guarantee" id="guarantee">
    <div class="container guarantee__grid">
      <div class="guarantee__main">
        ${head(s)}
        <ol class="gsteps" data-gsteps>
          ${s.steps.map((t, i) => `<li><span>${i + 1}</span><p>${t}</p></li>`).join("")}
        </ol>
        <div class="gtickets">${s.tickets.map((t) => `<div class="gticket"><b>${t}</b><span>${s.ticketSub}</span></div>`).join("")}</div>
        <p class="guarantee__text">${s.text}</p>
        <a href="#apply" class="btn btn--green">${s.btn}</a>
      </div>
      <div class="guarantee__visual">
        <div class="guarantee__photo"><img src="${img(s.photo)}" alt="${attr(s.alt)}" loading="lazy"></div>
        <div class="seal" role="img" aria-label="${attr(s.seal)}">
          <svg class="seal__ring" viewBox="0 0 200 200" aria-hidden="true">
            <defs><path id="sealPath" d="M100 100m-76 0a76 76 0 1 1 152 0a76 76 0 1 1 -152 0"/></defs>
            <text textLength="468"><textPath href="#sealPath" textLength="468">${s.seal} ✦ ${s.seal} ✦ </textPath></text>
          </svg>
          ${icon("shield")}
        </div>
      </div>
    </div>
  </section>`;
}

function vBonuses() {
  const s = P.bonuses;
  return `
  <section class="section section--deep bonuses" id="bonuses">
    <div class="container bonuses__grid">
      <div class="bonuses__side">
        ${head(s, "", true)}
        <div class="btotal">
          <p class="btotal__label">${s.totalLabel}</p>
          <p class="btotal__sum" aria-hidden="true">≈&nbsp;<b data-btotal>0</b>&nbsp;€</p>
          <div class="btotal__bar" aria-hidden="true"><i data-bbar></i></div>
        </div>
      </div>
      <div class="bonuses__list">
        ${s.items.map((b) => `
        <button type="button" class="bonus" role="switch" aria-checked="false" data-value="${b.value}" data-plans="${b.plans.join(" ")}"${b.stage ? ` data-stage="${b.stage}"` : ""}>
          <span class="bonus__switch" aria-hidden="true"></span>
          <span class="bonus__body"><b>${b.title}</b><span>${b.text}</span><em>${b.note}</em></span>
          <span class="bonus__value">${b.value ? `+${b.value}&nbsp;€` : ""}</span>
        </button>`).join("")}
        <div class="bplans">
          <p>${s.plansLabel}</p>
          <dl>${Object.entries(s.plans).map(([k, n]) => `<div data-bplan="${k}"><dt>${n}</dt><dd></dd></div>`).join("")}</dl>
        </div>
        <p class="footnote footnote--light">${s.note}</p>
      </div>
    </div>
  </section>`;
}

function vModule(m, i, s) {
  const open = i === 0;
  return `
    <article class="module reveal${open ? " is-open" : ""}">
      <div class="module__card">
        <button class="module__head" aria-expanded="${open}">
          <span class="module__num">${pad(i + 1)}</span>
          <span class="module__title">${m.title}</span>
          <span class="plus" aria-hidden="true"></span>
        </button>
        <div class="module__body"><div>
          <div class="module__desc"><p>${m.text}</p>${m.warn ? `<p class="module__note">${m.warn}</p>` : ""}</div>
        </div></div>
      </div>
    </article>`;
}

function vProgram() {
  const s = P.program;
  return `
  <section class="section section--dark section--texture" id="program"><div class="container">
    ${head(s, "section-head--center", true)}
    <div class="modules" id="modules">${s.modules.map((m, i) => vModule(m, i, s)).join("")}</div>
    ${s.note ? `<p class="footnote footnote--light reveal">${s.note}</p>` : ""}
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
        ${s.text.map((t) => `<p class="author__p reveal">${t}</p>`).join("")}
        <div class="author__card reveal"><ul class="checks">${s.items.map((i) => `<li>${i}</li>`).join("")}</ul></div>
        <a href="#" class="link-arrow reveal js-ig" target="_blank" rel="noopener">${s.instagram} <span>→</span></a>
      </div>
    </div>
  </section>`;
}

function vValues() {
  const s = P.values;
  return `
  <section class="section section--bone values" id="start"><div class="container">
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

/* ценность бонусов тарифа по порядку колонок: берётся из блока бонусов */
const bonusSum = (i) => P.bonuses.items.filter((b) => b.plans.includes(Object.keys(P.bonuses.plans)[i])).reduce((a, b) => a + b.value, 0);

function vTariffs() {
  const s = P.tariffs;
  return `
  <section class="section section--deep" id="tariffs"><div class="container">
    ${head(s, "section-head--center", true)}
    <div class="facts reveal">${s.facts.map((f) => (Array.isArray(f) ? `<span data-stage="${f[1]}">${f[0]}</span>` : `<span>${f}</span>`)).join("")}</div>
    <div class="market reveal" role="group" aria-labelledby="marketQ">
      <p id="marketQ">${s.markets.question}</p>
      <div class="market__opts">${["ua", "intl"].map((k) => `<button type="button" data-market="${k}"><b>${s.markets[k].name}</b><span>${s.markets[k].sub}</span></button>`).join("")}</div>
    </div>
    <div class="tariffs">${s.plans.map((t, i) => `
      <article class="tariff${t.featured ? " tariff--featured" : ""} reveal">
        ${t.ribbon ? `<span class="tariff__ribbon">${t.ribbon}</span>` : ""}
        <div class="tariff__top"><span class="tariff__bg">${(t.name + " ").repeat(4)}</span><span class="tariff__tag">${t.tag}</span></div>
        <h3 class="tariff__name">${t.name}</h3>
        <p class="tariff__sub">${t.sub}</p>
        <p class="tariff__market" data-market-label></p>
        <div class="tariff__price" data-plan-price="${i}"></div>
        <ul class="tlist">${t.items.map((it) => `<li>${it}</li>`).join("")}${(t.off || []).map((it) => `<li class="off">${it}</li>`).join("")}</ul>
        ${t.bonus ? `<div class="tariff__bonus"${t.bonusStage ? ` data-stage="${t.bonusStage}"` : ""}><p>${bonusSum(i) ? `${s.bonusSum} ≈&nbsp;${bonusSum(i)}&nbsp;€` : s.bonusLabel}</p>
        <ul class="tlist">${t.bonus.map((it) => (Array.isArray(it) ? `<li data-stage="${it[1]}">${it[0]}</li>` : `<li>${it}</li>`)).join("")}</ul></div>` : ""}
        <div class="tariff__btns">
          <a href="#apply" class="btn btn--gold btn--block" data-tariff="${t.id}">${t.btn}</a>
          <a href="#apply" class="btn btn--light btn--block" data-tariff="${t.id}" data-question>${s.ask}</a>
        </div>
      </article>`).join("")}
    </div>
    ${s.note ? `<p class="tariffs__note reveal">${s.note}</p>` : ""}
  </div></section>`;
}

function vCase(c, s) {
  const L = s.labels;
  const pic = `<img src="${img(c.id ? "video/" + c.id + ".jpg" : c.photo)}" alt="${attr(c.name)}" loading="lazy">`;
  return `
  <article class="case">
    <div class="case__pic">${c.id ? `
      <button class="case__video" data-video="${attr(img("video/" + c.id))}">${pic}<span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>${L.watch}</span></button>` : pic}</div>
    <div class="case__body">
      <p class="case__stat"><b><span aria-hidden="true">${c.prefix || ""}</span><span data-count="${c.num}">${c.num}</span>${c.unit ? `<small>${c.unit}</small>` : ""}</b>${c.stat}</p>
      <h3>${c.name}</h3>
      <p class="case__spec">${c.spec}</p>
      <dl>
        <div><dt>${L.before}</dt><dd>${c.before}</dd></div>
        <div><dt>${L.did}</dt><dd>${c.did}</dd></div>
        <div class="case__after"><dt>${L.after}</dt><dd>${c.after}</dd></div>
      </dl>
    </div>
  </article>`;
}

function vReviews() {
  const s = P.reviews;
  return `
  <section class="section section--light" id="reviews"><div class="container">
    <div class="section-head reveal">
      <div>
        <p class="eyebrow eyebrow--dark">${s.eyebrow}</p>
        <h2 class="h2">${s.title} <em>${s.em}</em></h2>
      </div>
    </div>
    <div class="cases">${s.cases.map((c) => vCase(c, s)).join("")}</div>
    <div class="more-head">
      <h3>${s.more}</h3>
      <div class="carousel-nav">
        <button class="round-btn" id="revPrev" aria-label="${attr(P.ui.prev)}">${icon("prev")}</button>
        <button class="round-btn" id="revNext" aria-label="${attr(P.ui.next)}">${icon("next")}</button>
      </div>
    </div>
    <div class="reviews" id="reviewsTrack">${s.items.map((r) => `
      <article class="vreview">
        <button class="vreview__btn" data-video="${attr(img("video/" + r.id))}" aria-label="${attr(P.ui.watch + ": " + r.name)}">
          <img src="${img("video/" + r.id + ".jpg")}" alt="" width="540" height="960" loading="lazy">
          <span class="vreview__play"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></span>
          <span class="vreview__time">${r.time}</span>
        </button>
        <h3 class="vreview__name">${r.name}</h3>
        <p class="vreview__spec">${r.spec}</p>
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
          <span class="cert__logo">PRO<em>ESTETIKA</em></span>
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
  <section class="section section--bone" id="includes">
    <div class="container cert__grid">
      <div class="cert__text">
        <h2 class="h2 reveal">${s.title} <em>${s.em}</em></h2>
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
        <input class="form__trap" type="text" name="extra_check" tabindex="-1" autocomplete="off" aria-hidden="true">
        <div class="form__row">
          <label class="field"><span>${F.name} *</span><input type="text" name="name" required autocomplete="name" placeholder="${attr(F.namePh)}"></label>
          <label class="field"><span>${F.specialty} *</span>
            <select name="specialty" required>
              <option value="" disabled selected>${F.choose}</option>
              ${s.specialties.map((o) => `<option>${o}</option>`).join("")}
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
        ${TG_LINK || WA_LINK ? `
        <div class="form__or"><span>${s.or}</span></div>
        <div class="messengers">
          <a class="msg msg--tg js-tg" target="_blank" rel="noopener">${icon("tg")}Telegram</a>
          <a class="msg msg--wa js-wa" target="_blank" rel="noopener">${icon("wa")}WhatsApp</a>
        </div>` : ""}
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
  <div class="lightbox" id="lightbox" aria-hidden="true"><button class="lightbox__close" aria-label="${attr(P.ui.close)}">×</button><img alt=""><video controls playsinline preload="none"></video></div>`;
}

const SECTIONS = [
  ["hero", vHero],
  ["problems", vCards("problems", "problems", "section--light", "cards--3")],
  ["causes", vCards("causes", "causes", "section--dark", "cards--3 cards--glass")],
  ["values", vValues],
  ["program", vProgram],
  ["author", vAuthor],
  ["results", vResults],
  ["reviews", vReviews],
  ["cert", vCert],
  ["bonuses", vBonuses],
  ["whom", vCards("whom", "for-whom", "section--light", "cards--3")],
  ["guarantee", vGuarantee],
  ["tariffs", vTariffs],
  ["faq", vFaq],
  ["apply", vApply]
];

/* ошибка в одной секции не должна оставлять посетителя с пустой страницей */
function safe(key, view) {
  try { return view(); } catch (err) { console.error("Секция не показана:", key, err); return ""; }
}

function renderPage() {
  const app = $("#app");
  if (!app || !P.brand) return false;
  app.innerHTML = vHeader() + `<main id="top">${SECTIONS.filter(([k]) => P[k]).map(([k, view]) => safe(k, view)).join("")}</main>` + vFooter();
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
  const vid = $("video", box);
  const x = $(".lightbox__close", box);
  let from = null;
  const open = (btn) => { from = btn; box.classList.add("is-open"); box.setAttribute("aria-hidden", "false"); x.focus(); };
  const close = () => {
    if (!box.classList.contains("is-open")) return;
    box.classList.remove("is-open");
    box.setAttribute("aria-hidden", "true");
    vid.pause();
    vid.removeAttribute("src");
    vid.innerHTML = "";
    vid.load();
    from?.focus();
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-full]");
    const v = e.target.closest("[data-video]");
    if (t) { im.hidden = false; vid.hidden = true; im.src = t.dataset.full; open(t); return; }
    if (v) {
      const base = v.dataset.video;
      const lang = P.reviews.subtitles;
      im.hidden = true;
      vid.hidden = false;
      vid.poster = base + ".jpg";
      vid.innerHTML = lang ? `<track kind="subtitles" srclang="${lang}" label="${lang.toUpperCase()}" src="${base}.${lang}.vtt" default>` : "";
      vid.src = base + ".mp4";
      open(v);
      vid.play().catch(() => {});
      return;
    }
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
  const link = (sel, href) => $$(sel).forEach((a) => (href ? (a.href = href) : a.remove()));
  link(".js-tg", TG_LINK);
  link(".js-wa", WA_LINK);
  link(".js-ig", INSTAGRAM_LINK);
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
    data.utm = new URLSearchParams(location.search).get("utm_source") || "";
    const btn = $('[type="submit"]', form);
    btn.disabled = true;
    status.textContent = M.sending;
    try {
      if (!FORM_ENDPOINT) throw new Error("FORM_ENDPOINT не задан");
      /* без заголовка application/json: иначе браузер шлёт предзапрос, который Google-скрипт не принимает */
      const res = await fetch(FORM_ENDPOINT, { method: "POST", body: JSON.stringify(data) });
      const answer = await res.json();
      if (!answer.ok) throw new Error("скрипт не принял заявку");
      form.reset();
      showPrices();
      status.textContent = M.ok;
    } catch (err) {
      console.warn("Заявка не отправлена:", err.message);
      status.textContent = M.fail;
      status.classList.add("is-error");
    }
    btn.disabled = false;
  });
  $$(".field input, .field select").forEach((el) => el.addEventListener("input", () => el.closest(".field").classList.remove("is-error")));
}

/* где работает врач: от этого зависят цены и пометка в заявке */
let market = P.tariffs?.market;
let priceRaf = 0;
function showPrices(animate) {
  const M = P.tariffs.markets[market];
  const early = Date.now() < DATES.earlyEnd;
  const list = (!early && PRICES_AFTER ? PRICES_AFTER : PRICES)[market];
  $$("[data-market]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.market === market));
  $$("[data-market-label]").forEach((e) => (e.textContent = M.label));
  const stream = $('#applyForm [name="stream"]');
  if (stream) stream.value = `${P.apply.stream} · ${M.stream}`;
  const els = $$("[data-plan-price]");
  cancelAnimationFrame(priceRaf);
  if (!animate || REDUCED) { els.forEach((e, i) => (e.textContent = `${list[i]} €`)); return; }
  const from = els.map((e) => parseInt(e.textContent, 10) || 0), t0 = performance.now();
  const step = (t) => {
    const k = Math.min(1, Math.max(0, (t - t0) / 600));
    els.forEach((e, i) => (e.textContent = `${Math.round(from[i] + (list[i] - from[i]) * (1 - Math.pow(1 - k, 3)))} €`));
    if (k < 1) priceRaf = requestAnimationFrame(step);
  };
  priceRaf = requestAnimationFrame(step);
}
function initMarket() {
  $$("[data-market]").forEach((b) => b.addEventListener("click", () => { market = b.dataset.market; showPrices(true); }));
}

/* этап набора: таймер, элементы data-stage, цены после предзаписи */
function initStages() {
  const box = $("[data-timer]");
  if (!box) return;
  /* проверка этапов на своём компьютере: ?now=2027-01-25 */
  const test = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && new URLSearchParams(location.search).get("now");
  const shift = test ? new Date(test) - Date.now() : 0;
  let current = "";
  const tick = () => {
    const now = Date.now() + shift;
    const [stage, end] = now < DATES.earlyEnd ? ["early", DATES.earlyEnd]
      : now < DATES.start ? ["main", DATES.start]
      : now < DATES.joinEnd ? ["late", DATES.joinEnd] : ["closed", null];
    if (stage !== current) {
      current = stage;
      $("[data-timer-label]").textContent = P.timer[stage];
      $("[data-timer-cells]").hidden = !end;
      $$("[data-stage]").forEach((el) => (el.hidden = !el.dataset.stage.split(" ").includes(stage)));
      showPrices();
    }
    if (!end) return;
    const left = Math.max(0, Math.floor((end - now) / 1000));
    const parts = { d: Math.floor(left / 86400), h: Math.floor(left / 3600) % 24, m: Math.floor(left / 60) % 60, s: left % 60 };
    Object.entries(parts).forEach(([k, v]) => ($(`[data-t="${k}"]`, box).textContent = pad(v)));
    setTimeout(tick, 1000);
  };
  tick();
}

/* бонусы: включаются по очереди при прокрутке (и по нажатию), сумма растёт */
function initBonuses() {
  const rows = $$(".bonus").filter((r) => !r.hidden);
  if (!rows.length) return;
  const out = $("[data-btotal]");
  const bar = $("[data-bbar]");
  const val = (r) => Number(r.dataset.value);
  const max = rows.reduce((a, r) => a + val(r), 0);
  $$("[data-bplan]").forEach((d) => {
    const sum = rows.filter((r) => r.dataset.plans.split(" ").includes(d.dataset.bplan)).reduce((a, r) => a + val(r), 0);
    $("dd", d).textContent = `≈ ${sum} €`;
    d.hidden = !sum;
  });
  let shown = 0, raf = 0;
  const count = () => {
    const to = rows.filter((r) => r.classList.contains("is-on")).reduce((a, r) => a + val(r), 0);
    bar.style.transform = `scaleX(${to / max})`;
    cancelAnimationFrame(raf);
    if (REDUCED) { shown = to; out.textContent = to; return; }
    const from = shown, t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / 700);
      shown = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)));
      out.textContent = shown;
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };
  const set = (r, on) => { r.classList.toggle("is-on", on); r.setAttribute("aria-checked", on); count(); };
  rows.forEach((r) => r.addEventListener("click", () => { r.dataset.seen = 1; set(r, !r.classList.contains("is-on")); }));
  const queue = [];
  let busy = false;
  const next = () => {
    const r = queue.shift();
    busy = !!r;
    if (!r) return;
    if (!r.classList.contains("is-on")) set(r, true);
    setTimeout(next, REDUCED ? 0 : 320);
  };
  const io = new IntersectionObserver((es) => {
    es.filter((e) => e.isIntersecting).forEach((e) => {
      /* если прокрутили быстро, включаем и пропущенные строки выше */
      rows.slice(0, rows.indexOf(e.target) + 1).forEach((r) => { if (!r.dataset.seen) { r.dataset.seen = 1; queue.push(r); } io.unobserve(r); });
    });
    if (!busy) next();
  }, { rootMargin: "0px 0px -30% 0px", threshold: .6 });
  rows.forEach((r) => io.observe(r));
}

/* гарантия: шаги, билеты и печать появляются один раз по порядку */
function initGuarantee() {
  const box = $(".guarantee");
  if (!box) return;
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { box.classList.add("is-live"); io.disconnect(); } }, { rootMargin: "0px 0px -30% 0px" });
  io.observe($("[data-gsteps]", box));
}

/* цифры в историях учениц набегают, когда карточка видна */
function initCases() {
  if (REDUCED) return;
  const io = new IntersectionObserver((es) => es.filter((e) => e.isIntersecting).forEach(({ target: el }) => {
    io.unobserve(el);
    const to = Number(el.dataset.count), t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, Math.max(0, (t - t0) / 1100));
      el.textContent = Math.max(1, Math.round(to * (1 - Math.pow(1 - k, 2))));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { rootMargin: "0px 0px -20% 0px" });
  $$("[data-count]").forEach((el) => io.observe(el));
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
  $$(".card, .tariff, .fan-card, .module__card, .form").forEach((el) => {
    el.classList.add("spot");
    if (el.closest(".section--light, .section--bone") && !el.classList.contains("fan-card--green")) el.classList.add("spot--light");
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
initMarket();
initStages();
initBonuses();
initCases();
initGuarantee();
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
