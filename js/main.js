/* =========================================================
   PROЭСТЕТИКА INTERNATIONAL — скрипты лендинга
   ========================================================= */

/* ---------- НАСТРОЙКИ: заменить на реальные ---------- */
const TG_LINK = "https://t.me/USERNAME";            // TODO: Telegram Елены / менеджера
const WA_LINK = "https://wa.me/000000000000";       // TODO: номер WhatsApp в международном формате
const INSTAGRAM_LINK = "https://instagram.com/";    // TODO: Instagram Елены
const FORM_ENDPOINT = "";                           // TODO: webhook (Telegram-бот, Make, Google Sheets…). Пусто = демо-режим

/* ---------- ОТЗЫВЫ ----------
   Чтобы добавить отзыв: положите фото в images/reviews/ и добавьте объект в массив.
   shots — дополнительные картинки отзыва (скриншоты переписки, сторис), открываются во весь экран.
   Тексты — оригинальные, на языке выпускниц. */
const REVIEWS = [
  {
    name: "Алевтина Ивановна",
    spec: "Выпускница PROЭСТЕТИКА",
    photo: "images/reviews/alevtina.jpg",
    shots: [],
    text: "Доброго дня, мій улюблений вчитель! Дякую вам безмежно за те що ви зробили для мене! Ви допомогли мені підняти крила, які я ледве не опустила. Майже 3 тижня я працювала дуже насичено, це були прийоми до 58 жінок на день, так це був мій рекорд! Але я це зробила! А тепер я починаю нову сторінку життя! Тепер я зможу робити те про що давно мріяла! Дякую вам безмежно, сподіваюсь і на подальшу вашу підтримку!!!!",
    note: "Личный опыт выпускницы, а не типичный результат обучения."
  },
  {
    name: "Ганна Кожухар",
    spec: "Лікар акушер-гінеколог",
    photo: "images/reviews/anna.jpg",
    shots: [],
    text: "Мене звати Кожухар Ганна Володимирівна, досвідчений лікар-акушер-гінеколог. Зараз я на середині курсу PROЕСТЕТИКА Олени Смирнової — і вже можу сказати: це не одноденний тренінг, а повноцінна система з інформативними лекціями, протоколами і відеоматеріалами які можна переглядати в зручний час. Авторка — досвідчений лікар який ділиться реальними лайфхаками і мотивує робити щось нове. Отриманої інформації вже достатньо, щоби без проблем працювати з методиками в естетичній гінекології. Дякую."
  },
  {
    name: "Ольга Бражник",
    spec: "Косметолог, Харків",
    photo: "images/reviews/olga.jpg",
    shots: [],
    text: "Привіт, я Бражник Ольга, косметолог з Харкова. Йшла на курс з одним запитом — навчитись збільшувати статеві губи. А вийшла з величезним багажем знань: омолодження, освітлення, зволоження, збільшення — десять модулів які пролетіли як один день. Стільки знань, скільки я тут здобула, я не мріяла навіть, коли йшла на цей курс. Дякую 🤍"
  }
];

/* ---------- МОДУЛИ ---------- */
const MODULES = [
  {
    title: "Клиническая анатомия и основы инъекционных методик",
    sub: "Фундамент, без которого невозможно грамотно работать с эстетическими процедурами в интимной зоне.",
    learn: [
      "Анатомия наружных половых органов, строение тканей, сосудистая сеть и иннервация",
      "Возрастные, гормональные и индивидуальные особенности тканей",
      "Анатомические ориентиры и зоны повышенного риска",
      "Основы инъекционных техник и принципы выбора глубины введения",
      "Подбор инструментов, препаратов и расходных материалов",
      "Показания и противопоказания к инъекционным вмешательствам",
      "Асептика, обезболивание и подготовка пациентки",
      "Возможные осложнения, профилактика и принципы реагирования"
    ],
    get: "Анатомические схемы, учебные материалы, алгоритмы предварительной оценки пациентки, демонстрации инъекционных подходов и справочные материалы по безопасности.",
    cases: "Реальные клинические ситуации: особенности анатомии, выбор тактики, потенциально опасные зоны и ошибки, которых необходимо избегать.",
    result: "Вы формируете анатомическую базу для дальнейшего изучения эстетической гинекологии, учитесь оценивать риски и понимать, какие факторы определяют выбор безопасной тактики."
  },
  {
    title: "PRP и PRF: плазмотерапия в эстетической гинекологии",
    sub: "От понимания состава и принципов действия плазмы до протоколов клинического применения.",
    learn: [
      "История возникновения и развития плазмотерапии",
      "Что такое PRP и PRF и чем отличаются технологии",
      "Состав: роль тромбоцитов, факторов роста, лейкоцитов и фибрина",
      "Механизмы предполагаемого воздействия на ткани",
      "Забор крови, подготовка и получение плазменных продуктов",
      "Различия систем и оборудования для приготовления PRP",
      "Показания, противопоказания и ограничения",
      "Опубликованные исследования и степень доказанности",
      "Выбор протокола, оценка результатов и наблюдение",
      "Возможные осложнения и ошибки"
    ],
    get: "Учебные протоколы PRP и PRF, сравнительные материалы, демонстрация подготовки плазменных продуктов, алгоритмы оценки пациентки, материалы по выбору оборудования и расходников.",
    cases: "Исходные жалобы, причины выбора методики, последовательность действий и оценка результатов. Отдельно — ситуации, когда плазмотерапия не является обоснованным выбором.",
    result: "Вы понимаете принципы и различия PRP и PRF, особенности подготовки и области применения, получаете учебные протоколы для оценки целесообразности внедрения в практику.",
    warn: "Самостоятельное проведение процедур требует соответствующей квалификации, практической подготовки и соблюдения законодательства страны работы."
  },
  {
    title: "Экзосомы и регенеративные технологии",
    sub: "Современные биологические подходы: механизмы действия, научные данные и возможности применения.",
    learn: [
      "История исследования экзосом",
      "Роль экзосом в межклеточной коммуникации",
      "Основные компоненты и биологические механизмы",
      "Отличия от других внеклеточных везикул и регенеративных препаратов",
      "Заявляемые производителями эффекты и их научное подтверждение",
      "Возможные направления исследования в гинекологии",
      "Источники получения и требования к качеству",
      "Ограничения доказательной базы",
      "Безопасность и регуляторный статус в разных странах",
      "Критическая оценка новых технологий"
    ],
    get: "Обзор научных исследований, сравнительные материалы по регенеративным технологиям, критерии оценки препаратов и разбор заявленных характеристик.",
    cases: "Опубликованные клинические наблюдения: обоснованность выбора метода, ограничения данных и возможные риски.",
    result: "Вы ориентируетесь в регенеративных технологиях, отличаете научные данные от маркетинговых обещаний и оцениваете возможности применения с учётом безопасности и правового статуса.",
    warn: "Изучение экзосом не означает, что соответствующие препараты разрешены для клинического применения в интимной зоне."
  },
  {
    title: "Биоревитализация и мезотерапия в интимной зоне",
    sub: "Препараты, принципы выбора методик и особенности работы с качеством тканей.",
    learn: [
      "История развития биоревитализации и мезотерапии",
      "Принципы действия и различия между методиками",
      "Компоненты препаратов, включая гиалуроновую кислоту",
      "Отличия составов, свойств и предполагаемых эффектов",
      "Особенности кожи и слизистых интимной зоны",
      "Показания, противопоказания и ограничения",
      "Выбор препаратов и техники применения",
      "Глубина и зоны введения",
      "Планирование курса и оценка результатов",
      "Нежелательные реакции и противопоказанные сочетания"
    ],
    get: "Учебные протоколы, сравнительные материалы по препаратам, алгоритмы выбора методики, демонстрации техник и справочные материалы по безопасности.",
    cases: "Различные исходные состояния тканей, жалобы пациенток, выбор подхода, наблюдение после процедур и оценка результатов.",
    result: "Вы понимаете отличия биоревитализации от мезотерапии, ориентируетесь в составах препаратов и клинической логике выбора методики для конкретной пациентки."
  },
  {
    title: "Филлеры и интимная контурная пластика",
    sub: "Анатомия, выбор препаратов, принципы коррекции и управление рисками.",
    learn: [
      "История применения филлеров в эстетической медицине",
      "Классификация препаратов и особенности состава",
      "Физико-химические свойства гиалуроновой кислоты",
      "Анатомия зон потенциальной коррекции",
      "Эстетические и функциональные запросы пациенток",
      "Показания, противопоказания и критерии отбора",
      "Планирование коррекции",
      "Выбор препарата и инъекционного подхода",
      "Профилактика сосудистых и других осложнений",
      "Распознавание и ведение осложнений",
      "Последующее наблюдение за пациенткой"
    ],
    get: "Анатомические схемы, учебные протоколы, сравнительные материалы по свойствам филлеров, демонстрации методик и алгоритмы оценки осложнений.",
    cases: "Исходный запрос, особенности анатомии, обоснование тактики, ограничения и результат наблюдения. Отдельное внимание — сложным случаям и осложнениям.",
    result: "Вы получаете системное представление об интимной контурной пластике, выборе препаратов и управлении рисками, а также базу для дальнейшей практической подготовки."
  },
  {
    title: "Стимуляторы тканей",
    sub: "Как работают препараты для стимуляции тканей и какое место они занимают в эстетической гинекологии.",
    learn: [
      "История появления тканевых стимуляторов",
      "Основные категории препаратов и различия между ними",
      "Механизмы предполагаемого воздействия на ткани",
      "Особенности состава и биологических свойств",
      "Показания и противопоказания",
      "Ограничения применения в интимной зоне",
      "Оценка состояния тканей перед выбором методики",
      "Сочетание с другими эстетическими вмешательствами",
      "Отсроченные реакции и осложнения",
      "Оценка эффективности и сроки наблюдения"
    ],
    get: "Сравнительные материалы по классам препаратов, учебные алгоритмы выбора, разборы показаний и ограничений, материалы по безопасности.",
    cases: "Ситуации, в которых рассматривалось применение стимуляторов: обоснование выбора, наблюдение и возможные нежелательные реакции.",
    result: "Вы различаете категории стимуляторов тканей, понимаете их свойства и критически оцениваете целесообразность использования с учётом разрешённых показаний."
  },
  {
    title: "Полинуклеотиды",
    sub: "Состав, механизмы действия, научные данные и особенности применения полинуклеотидных препаратов.",
    learn: [
      "История развития полинуклеотидных препаратов",
      "Что такое полинуклеотиды и из чего они состоят",
      "Особенности молекулярной структуры",
      "Предполагаемые механизмы воздействия на ткани",
      "Отличия от гиалуроновой кислоты и других продуктов",
      "Основные виды препаратов и их характеристики",
      "Возможные показания и ограничения",
      "Доказательная база в эстетической гинекологии",
      "Оценка результатов",
      "Нежелательные реакции и меры предосторожности",
      "Регуляторные ограничения и разрешённые области применения"
    ],
    get: "Обзор составов, сравнительные таблицы препаратов, учебные материалы, клинические разборы и данные исследований.",
    cases: "Примеры применения: исходное состояние тканей, выбор подхода и наблюдаемые результаты.",
    result: "Вы понимаете особенности полинуклеотидов, их отличия от других препаратов и умеете оценивать показания, риски и обоснованность применения."
  },
  {
    title: "Пилинги в интимной зоне",
    sub: "Химические составы, особенности воздействия на кожу и принципы безопасного подбора процедур.",
    learn: [
      "История развития химических пилингов",
      "Классификация по глубине и механизму воздействия",
      "Действующие компоненты и свойства составов",
      "Кожа интимной зоны и отличия от слизистых",
      "Причины изменения пигментации и дифференциальная диагностика",
      "Показания, противопоказания и ограничения",
      "Выбор состава с учётом состояния кожи",
      "Подготовка к процедурам",
      "Послепроцедурный уход и наблюдение",
      "Ожоги, нарушения пигментации и их профилактика"
    ],
    get: "Сравнительные материалы по химическим составам, алгоритмы оценки состояния кожи, учебные протоколы, материалы по уходу и безопасности.",
    cases: "Обращения пациенток с изменениями пигментации и другими запросами: диагностика, выбор тактики и случаи, когда пилинг противопоказан.",
    result: "Вы оцениваете обоснованность применения пилингов, понимаете особенности составов и учитываете риски повреждения чувствительных тканей."
  },
  {
    title: "Аппаратные методики: лазер, SMAS, RF",
    sub: "От физических принципов работы оборудования до оценки показаний, эффективности и безопасности.",
    learn: [
      "История развития аппаратных методов",
      "Физика лазерных, радиочастотных и ультразвуковых технологий",
      "Различия между основными аппаратными методами",
      "Воздействие различных видов энергии на ткани",
      "Оборудование и технические характеристики",
      "Заявленные эффекты и качество клинических доказательств",
      "Показания, противопоказания и ограничения",
      "Правила выбора пациенток",
      "Безопасность при работе с оборудованием",
      "Ожоги, рубцовые изменения и другие осложнения",
      "Сочетание аппаратных методов с другими процедурами"
    ],
    get: "Сравнительные таблицы технологий, учебные материалы по оборудованию, обзор научных данных, алгоритмы оценки пациентки и разборы вопросов безопасности.",
    cases: "Ситуации из практики: жалобы, показания, выбор оборудования, результаты и возможные осложнения.",
    result: "Вы понимаете отличия лазерных, RF- и ультразвуковых технологий, критически оцениваете заявляемые эффекты и получаете основу для освоения конкретного оборудования."
  },
  {
    title: "Медицинский маркетинг и развитие эстетического направления",
    sub: "Как превратить полученные знания в системное направление собственной медицинской практики.",
    learn: [
      "Оценка возможностей внедрения нового направления",
      "Запросы собственных пациенток",
      "Формирование перечня услуг",
      "Планирование закупки оборудования и расходников",
      "Расчёт себестоимости процедур",
      "Формирование стоимости медицинских услуг",
      "Корректная презентация возможностей пациентке",
      "Этика консультаций и информированное согласие",
      "Доверительная коммуникация",
      "Социальные сети без необоснованных обещаний",
      "Личный бренд врача",
      "Оценка эффективности внедрения"
    ],
    get: "Рабочие шаблоны для планирования услуг, алгоритмы консультаций, материалы по медицинской коммуникации и примеры организации работы.",
    cases: "Ситуации развития врачебной практики: выбор услуг, консультации, ошибки в коммуникации и формирование профессиональной репутации.",
    result: "Вы получаете инструменты для планирования эстетического направления, понимаете организационные и финансовые аспекты внедрения услуг и принципы профессионального продвижения."
  }
];

/* ---------- FAQ ---------- */
const FAQ = [
  ["На каком языке проходит обучение?", "Обучение полностью на русском языке. Участники — русскоязычные врачи, которые живут и практикуют в разных странах."],
  ["Когда старт третьего потока?", "Дата старта уточняется. Оставьте заявку на предзапись — мы сообщим дату и окончательные условия первыми."],
  ["Как проходит обучение?", "Онлайн: видеолекции, методические материалы, протоколы и алгоритмы в удобном темпе. В тарифах GROUP и VIP добавляются групповые эфиры и персональное сопровождение Елены, в VIP — возможность очной практики на моделях."],
  ["Сколько длится доступ к материалам?", "Продолжительность обучения и сроки доступа для международного потока сейчас утверждаются и будут опубликованы до старта."],
  ["Кто может участвовать?", "Специалисты с медицинским образованием: гинекологи, гинекологи-эндокринологи, дерматовенерологи, косметологи с высшим медицинским образованием. Для отдельных видов практики может понадобиться подтверждение образования и квалификации."],
  ["Даёт ли курс право выполнять процедуры?", "Нет. Программа — это профессиональное образование и повышение квалификации. Выполнение медицинских процедур возможно только при наличии соответствующей квалификации и по законодательству страны, где вы работаете."],
  ["Какой документ я получу?", "Документ о прохождении программы при выполнении условий обучения. Вид документа, язык оформления, академические часы и баллы БПР для международного потока уточняются."],
  ["Как оплатить из другой страны? Есть ли рассрочка?", "Способы международной оплаты и возможность рассрочки сейчас согласовываются. Напишите нам — подскажем актуальные варианты."],
  ["Входит ли выпускной в Анталии в стоимость?", "Нет, выпускной и мастер-класс оплачиваются отдельно. Перелёт, проживание и страховка — за счёт участника. Участвовать могут выпускники всех тарифов."],
  ["Какие условия возврата?", "Условия возврата будут закреплены в договоре-оферте до старта потока."]
];

/* =========================================================
   Рендер
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pad = (n) => String(n).padStart(2, "0");

function renderModules() {
  const root = $("#modules");
  if (!root) return;
  root.innerHTML = MODULES.map((m, i) => `
    <article class="module reveal${i === 0 ? " is-open" : ""}">
      <div class="module__tab"><span>Модуль ${pad(i + 1)}</span></div>
      <div class="module__card">
        <button class="module__head" aria-expanded="${i === 0}">
          <span class="module__num">${pad(i + 1)}</span>
          <span>
            <span class="module__title">${esc(m.title)}</span>
            <p class="module__sub">${esc(m.sub)}</p>
          </span>
          <span class="plus" aria-hidden="true"></span>
        </button>
        <div class="module__body"><div>
          <div class="module__content">
            <div class="module__col">
              <p class="module__label">Что изучаем:</p>
              <ul class="module__list">${m.learn.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
            </div>
            <div class="module__col">
              <p class="module__label">Что получает участник:</p>
              <p class="module__text">${esc(m.get)}</p>
              <p class="module__label">Клинические кейсы:</p>
              <p class="module__text">${esc(m.cases)}</p>
            </div>
            <div class="module__result">
              <h4>Результат</h4>
              <p>${esc(m.result)}</p>
              ${m.warn ? `<p class="module__warn">${esc(m.warn)}</p>` : ""}
            </div>
          </div>
        </div></div>
      </div>
    </article>`).join("");

  root.addEventListener("click", (e) => {
    const head = e.target.closest(".module__head");
    if (!head) return;
    const mod = head.closest(".module");
    const open = mod.classList.toggle("is-open");
    head.setAttribute("aria-expanded", open);
  });
}

function renderReviews() {
  const root = $("#reviewsTrack");
  if (!root) return;
  root.innerHTML = REVIEWS.map((r) => `
    <article class="review">
      <button class="review__img" data-full="${esc(r.photo)}" aria-label="Открыть фото: ${esc(r.name)}">
        <img src="${esc(r.photo)}" alt="${esc(r.name)}" loading="lazy">
        <span class="review__zoom"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5M11 8v6M8 11h6"/></svg></span>
      </button>
      <div class="review__body">
        <h3 class="review__name">${esc(r.name)}</h3>
        <p class="review__spec">${esc(r.spec)}</p>
        <blockquote class="review__text">${esc(r.text)}</blockquote>
        ${r.shots && r.shots.length ? `<div class="review__shots">${r.shots.map((s) => `<button class="review__shot" data-full="${esc(s)}" aria-label="Открыть отзыв"><img src="${esc(s)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
        ${r.note ? `<p class="review__note">${esc(r.note)}</p>` : ""}
      </div>
    </article>`).join("");

  const step = () => (root.firstElementChild ? root.firstElementChild.getBoundingClientRect().width + 24 : 300);
  $("#revPrev")?.addEventListener("click", () => root.scrollBy({ left: -step(), behavior: "smooth" }));
  $("#revNext")?.addEventListener("click", () => root.scrollBy({ left: step(), behavior: "smooth" }));
}

function renderFaq() {
  const root = $("#faqList");
  if (!root) return;
  root.innerHTML = FAQ.map(([q, a]) => `
    <details class="reveal"><summary>${esc(q)}<span class="plus" aria-hidden="true"></span></summary><p>${esc(a)}</p></details>`).join("");
}

/* ---------- лайтбокс ---------- */
function initLightbox() {
  const box = $("#lightbox");
  const img = $("img", box);
  const close = () => { box.classList.remove("is-open"); box.setAttribute("aria-hidden", "true"); };
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-full]");
    if (t) { img.src = t.dataset.full; box.classList.add("is-open"); box.setAttribute("aria-hidden", "false"); return; }
    if (e.target === box || e.target.closest(".lightbox__close")) close();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
}

/* ---------- шапка и меню ---------- */
function initHeader() {
  const header = $("#header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const burger = $("#burger");
  const nav = $("#nav");
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
  });
  $$("a", nav).forEach((a) => a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }));
}

/* ---------- появление при скролле ---------- */
function initReveal() {
  const items = $$(".reveal");
  if (!("IntersectionObserver" in window)) { items.forEach((el) => el.classList.add("is-visible")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  items.forEach((el) => io.observe(el));
}

/* ---------- ссылки ---------- */
function initLinks() {
  $$(".js-tg").forEach((a) => (a.href = TG_LINK));
  $$(".js-wa").forEach((a) => (a.href = WA_LINK));
  const ig = $("#instagramLink");
  if (ig) ig.href = INSTAGRAM_LINK;
  const y = $("#year");
  if (y) y.textContent = new Date().getFullYear();
}

/* ---------- форма ---------- */
function initForm() {
  const form = $("#applyForm");
  const status = $("#formStatus");
  const select = $("#tariffSelect");

  $$("[data-tariff]").forEach((btn) => btn.addEventListener("click", () => {
    select.value = btn.dataset.tariff;
    const msg = form.elements.message;
    if (btn.hasAttribute("data-question") && !msg.value) msg.placeholder = `Ваш вопрос о тарифе ${btn.dataset.tariff}`;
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
    if (!ok) { status.textContent = "Пожалуйста, заполните обязательные поля."; status.classList.add("is-error"); return; }

    const data = Object.fromEntries(new FormData(form));
    try {
      if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error(res.status);
      } else {
        console.info("[демо] заявка:", data);
      }
      form.reset();
      status.textContent = "Спасибо! Заявка принята — мы свяжемся с вами в ближайшее время.";
    } catch (err) {
      status.textContent = "Не удалось отправить заявку. Напишите нам в Telegram или WhatsApp.";
      status.classList.add("is-error");
    }
  });

  $$(".field input, .field select").forEach((el) => el.addEventListener("input", () => el.closest(".field").classList.remove("is-error")));
}

/* =========================================================
   Анимация фона и интерактив
   ========================================================= */
const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE_POINTER = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* светящиеся пятна и линии в зелёных секциях */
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

/* золотая пыль в hero, отталкивается от курсора */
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
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.8 + .4,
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
      const alpha = p.a * (.6 + .4 * Math.sin(p.t));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(233,215,174,${alpha})`;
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

/* свечение, плавно следующее за курсором */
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

/* подсветка карточек под мышкой */
function initSpots() {
  if (!FINE_POINTER) return;
  $$(".whom-card, .tariff, .fan-card, .module__card, .pillar, .review, .result-row__topic, .mini, .form").forEach((el) => {
    el.classList.add("spot");
    if (el.closest(".section--light, .section--bone") && !el.classList.contains("whom-card") && !el.classList.contains("fan-card--green")) el.classList.add("spot--light");
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}

/* прогресс прокрутки и параллакс */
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
      const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      l.style.transform = `translate3d(0, ${p * -120}px, 0)`;
    });
    items.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) return;
      const speed = parseFloat(el.dataset.parallax) || 0;
      el.style.translate = `0 ${(r.top + r.height / 2 - innerHeight / 2) * speed}px`;
    });
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener("resize", update);
  update();
}

/* ---------- старт ---------- */
renderModules();
renderReviews();
renderFaq();
initAmbient();
initHeader();
initLinks();
initLightbox();
initForm();
initReveal();
initDust();
initCursorGlow();
initSpots();
initScrollFx();
