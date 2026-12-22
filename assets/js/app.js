/* ============================================================
   PLINTH — index page logic
   ============================================================ */

const I18N = {
  "brand.tag": { en: "Architecture", ar: "معمار" },
  "nav.works": { en: "Works", ar: "أعمال" },
  "nav.reuse": { en: "Reuse", ar: "إعادة استخدام" },
  "nav.process": { en: "Process", ar: "المنهج" },
  "nav.studio": { en: "Studio", ar: "الاستوديو" },
  "nav.contact": { en: "Contact", ar: "تواصل" },

  "hero.meta1": { en: "Est. 2015 — Cairo / Lisbon", ar: "تأسّس ٢٠١٥ — القاهرة / لشبونة" },
  "hero.meta2": { en: "Selected works 2019—2026", ar: "أعمال مختارة ٢٠١٩—٢٠٢٦" },
  "hero.w1": { en: "Mass", ar: "الكتلة" },
  "hero.w2": { en: "Light", ar: "الضوء" },
  "hero.w3": { en: "Silence", ar: "السكون" },
  "hero.lede": {
    en: "An architecture and interiors studio working between Cairo and Lisbon. We build slowly — in concrete, brick and daylight — for clients who intend to stay.",
    ar: "استوديو معماري وتصميم داخلي يعمل بين القاهرة ولشبونة. نبني ببطء — بالخرسانة والطوب وضوء النهار — لعملاء ينوون البقاء."
  },
  "hero.cta1": { en: "View projects", ar: "شاهد المشروعات" },
  "hero.cta2": { en: "Start a project", ar: "ابدأ مشروعاً" },
  "hero.scroll": { en: "Scroll", ar: "انزل" },

  "works.kicker": { en: "Selected works", ar: "أعمال مختارة" },
  "works.title": { en: "Built<br />work", ar: "أعمال<br />مبنية" },
  "works.lede": {
    en: "Six buildings and six arguments about how to occupy a site. Each one began with a model, not a render.",
    ar: "ستة مبانٍ وست حجج حول كيفية شغل الموقع. كل واحد منها بدأ بمجسّم، لا بصورة مصطنعة."
  },
  "works.view": { en: "View project", ar: "افتح المشروع" },

  "ba.kicker": { en: "Adaptive reuse", ar: "إعادة استخدام" },
  "ba.title": { en: "Before<br />After", ar: "قبل<br />بعد" },
  "ba.lede": {
    en: "Shouna 12, Alexandria: a 1954 cotton warehouse turned into a studio building. Drag the handle, or use the arrow keys.",
    ar: "شونة ١٢ بالإسكندرية: مخزن قطن من ١٩٥٤ تحوّل إلى مبنى استوديوهات. اسحب المقبض أو استخدم مفاتيح الأسهم."
  },
  "ba.before": { en: "Before — 2021", ar: "قبل — ٢٠٢١" },
  "ba.after": { en: "After — 2024", ar: "بعد — ٢٠٢٤" },
  "ba.note": {
    en: "Structure kept, brick repaired, a steel mezzanine inserted at the far end. 1,150 m² of new floor area inside the existing shell.",
    ar: "أُبقي الهيكل، ورُمّم الطوب، وأُدخل ميزانين فولاذي في الطرف البعيد. ١١٥٠ م² من المسطحات الجديدة داخل الغلاف القائم."
  },

  "process.kicker": { en: "How we work", ar: "كيف نعمل" },
  "process.title": { en: "Four<br />steps", ar: "أربع<br />خطوات" },
  "process.lede": {
    en: "No design starts before we have stood on the site at two different times of day.",
    ar: "لا يبدأ أي تصميم قبل أن نقف في الموقع في وقتين مختلفين من اليوم."
  },

  "studio.kicker": { en: "The studio", ar: "الاستوديو" },
  "studio.title": { en: "Fourteen<br />people", ar: "أربعة عشر<br />شخصاً" },
  "studio.body": {
    en: "Plinth was founded in 2015 in a converted print house in downtown Cairo, and opened a second table in Lisbon in 2021. We keep the studio small on purpose: three partners, one workshop, and every project drawn by the people who will visit the site.",
    ar: "تأسّس بلِنث عام ٢٠١٥ في مطبعة محوّلة وسط القاهرة، وافتتح طاولة ثانية في لشبونة عام ٢٠٢١. نُبقي الاستوديو صغيراً بقصد: ثلاثة شركاء، وورشة واحدة، وكل مشروع يرسمه من سيزورون الموقع."
  },

  "awards.kicker": { en: "Recognition", ar: "تقدير" },
  "awards.title": { en: "Listed", ar: "قوائم" },
  "awards.lede": {
    en: "We enter few awards, and only for buildings that have been occupied for at least a year.",
    ar: "نشارك في جوائز قليلة، وفقط لمبانٍ سُكنت لعام كامل على الأقل."
  },

  "cta.kicker": { en: "New commissions", ar: "مشروعات جديدة" },
  "cta.title": { en: "Let's build<br /><span class=\"accent\">something</span><br />that lasts.", ar: "لنبْنِ<br /><span class=\"accent\">شيئاً</span><br />يبقى." },

  "foot.studio": { en: "Studio", ar: "الاستوديو" },
  "foot.address": { en: "14 Sharia El Shouna, Downtown<br />Cairo 11511, Egypt", ar: "١٤ شارع الشونة، وسط البلد<br />القاهرة ١١٥١١، مصر" },
  "foot.lisbon": { en: "Lisbon", ar: "لشبونة" },
  "foot.address2": { en: "Rua da Boavista 84, 2º<br />1200-068 Lisboa, Portugal", ar: "روآ دا بواڤيستا ٨٤، الطابق الثاني<br />١٢٠٠-٠٦٨ لشبونة، البرتغال" },
  "foot.pages": { en: "Pages", ar: "الصفحات" },
  "foot.hours": { en: "Hours", ar: "المواعيد" },
  "foot.hoursVal": { en: "Sunday to Thursday<br />09:00 – 18:00 EET", ar: "الأحد إلى الخميس<br />٠٩:٠٠ – ١٨:٠٠ بتوقيت القاهرة" },
  "foot.disclaimer": {
    en: "Plinth is a fictional architecture studio created for a design demonstration. The practice, its people, projects, awards and contact details do not exist. All images are AI-generated; all text is illustrative.",
    ar: "«بلِنث» ستوديو معماري خيالي أُنشئ لأغراض عرض التصميم فقط. المكتب وأفراده ومشاريعه وجوائزه وبيانات التواصل غير موجودة في الواقع. جميع الصور مولّدة بالذكاء الاصطناعي، وكل النصوص لأغراض التوضيح."
  }
};

const TICKER = [
  { en: "Architecture", ar: "معمار" },
  { en: "Interiors", ar: "تصميم داخلي" },
  { en: "Urbanism", ar: "عمران" },
  { en: "Adaptive reuse", ar: "إعادة استخدام" },
  { en: "Cairo", ar: "القاهرة" },
  { en: "Lisbon", ar: "لشبونة" }
];

const PROCESS = [
  {
    en: { t: "Survey", d: "We measure the site, the light and the neighbours before we draw a line. Two visits, at different hours, with a camera and a notebook." },
    ar: { t: "المسح", d: "نقيس الموقع والضوء والجيران قبل أن نرسم خطاً. زيارتان في ساعتين مختلفتين، بكاميرا ودفتر." }
  },
  {
    en: { t: "Model", d: "Physical models at 1:200 and 1:50. If it does not work in cardboard, it will not work in concrete." },
    ar: { t: "المجسّم", d: "مجسّمات مادية بمقياس ١:٢٠٠ و١:٥٠. ما لا يعمل في الكرتون لن يعمل في الخرسانة." }
  },
  {
    en: { t: "Build", d: "We stay on site weekly and answer the contractor in the same meeting. Drawings are an instruction, not a promise." },
    ar: { t: "التنفيذ", d: "نبقى في الموقع أسبوعياً ونجيب المقاول في الاجتماع نفسه. المخططات تعليمات، لا وعود." }
  },
  {
    en: { t: "Hand over", d: "As-built drawings, a maintenance file, and a visit after the first summer, when the building shows what it really does." },
    ar: { t: "التسليم", d: "مخططات تنفيذية، وملف صيانة، وزيارة بعد الصيف الأول، حين يُظهر المبنى ما يفعله فعلاً." }
  }
];

const STATS = [
  { n: "38", en: "Built works", ar: "مشروعاً منفذاً" },
  { n: "11", en: "Years", ar: "سنة" },
  { n: "06", en: "Cities", ar: "مدن" },
  { n: "14", en: "People", ar: "شخصاً" }
];

const AWARDS = [
  { y: "2025", en: ["Shortlist, Aga Khan Award for Architecture", "Beit Al Fen"], ar: ["قائمة مختصرة، جائزة آغا خان للعمارة", "بيت الفن"] },
  { y: "2024", en: ["Middle East Architect — Adaptive Reuse", "Shouna 12"], ar: ["مهندس الشرق الأوسط — إعادة الاستخدام", "شونة ١٢"] },
  { y: "2023", en: ["Design Vanguard, Architectural Record", "Studio"], ar: ["ديزاين ڤانغارد، أركتكتشرال ريكورد", "الاستوديو"] },
  { y: "2022", en: ["Big SEE Wood Award", "Lattice Pavilion"], ar: ["جائزة بيغ سي إي إي للخشب", "جناح الشبكة"] }
];

/* ---------------- state ---------------- */
let lang = localStorage.getItem("pl-lang") || "en";
let theme = localStorage.getItem("pl-theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const t = (k) => (I18N[k] ? I18N[k][lang] : k);

function applyTheme(next) {
  theme = next;
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("pl-theme", theme);
}

/* ---------------- render ---------------- */
function renderTicker() {
  const items = TICKER.map((x) => `<span>${x[lang]}</span>`).join("");
  $("#ticker").innerHTML = items + items;
}

function renderProjects() {
  $("#projectGrid").innerHTML = PROJECTS.map((p, i) => `
    <a class="project ${i === 1 || i === 4 ? "tall" : ""}" href="project.html?p=${p.slug}" data-reveal style="--d:${(i % 2) * 90}ms">
      <span class="shot">
        <span class="idx">${String(i + 1).padStart(2, "0")}</span>
        <img src="assets/img/${p.img}" alt="${p[lang].name}" loading="lazy" />
        <span class="view">${t("works.view")}</span>
      </span>
      <span class="cap">
        <h3>${p[lang].name}</h3>
        <span>${p[lang].tag}</span>
      </span>
    </a>`).join("");
  observeReveals();
}

function renderProcess() {
  $("#processList").innerHTML = PROCESS.map((s, i) => `
    <div class="step" data-reveal style="--d:${i * 70}ms">
      <span class="n">${String(i + 1).padStart(2, "0")}</span>
      <h3>${s[lang].t}</h3>
      <p>${s[lang].d}</p>
    </div>`).join("");
  observeReveals();
}

function renderStats() {
  $("#stats").innerHTML = STATS.map((s) => `
    <div class="stat"><b>${s.n}</b><span>${s[lang]}</span></div>`).join("");
}

function renderAwards() {
  $("#awardList").innerHTML = AWARDS.map((a) => `
    <li>
      <span class="yr">${a.y}</span>
      <span class="what">${a[lang][0]}</span>
      <span class="who">${a[lang][1]}</span>
    </li>`).join("");
}

function applyLang(next) {
  lang = next;
  localStorage.setItem("pl-lang", lang);
  document.documentElement.lang = lang === "ar" ? "ar" : "en";
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $("#langLabel").textContent = lang === "ar" ? "EN" : "العربية";

  $$("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (!I18N[key]) return;
    if (key === "foot.disclaimerAr") {
      el.textContent = lang === "ar" ? "" : I18N[key].en;
      el.style.display = lang === "ar" ? "none" : "block";
      return;
    }
    el.innerHTML = I18N[key][lang];
  });

  renderTicker();
  renderProjects();
  renderProcess();
  renderStats();
  renderAwards();
  observeReveals();
}

/* ---------------- reveal ---------------- */
let revealObserver;
function observeReveals() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          revealObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
  }
  $$("[data-reveal]").forEach((el) => {
    if (!el.classList.contains("is-in")) revealObserver.observe(el);
  });
}

/* ---------------- before / after ---------------- */
function initBA() {
  const ba = $("#ba");
  const wrap = $("#afterWrap");
  const handle = $("#baHandle");
  if (!ba) return;
  let pos = 50;

  function set(p) {
    pos = Math.max(0, Math.min(100, p));
    wrap.style.clipPath = `inset(0 0 0 ${pos}%)`;
    handle.style.left = pos + "%";
    ba.setAttribute("aria-valuenow", Math.round(pos));
  }

  function fromEvent(ev) {
    const rect = ba.getBoundingClientRect();
    const x = (ev.touches ? ev.touches[0].clientX : ev.clientX) - rect.left;
    set((x / rect.width) * 100);
  }

  let dragging = false;
  const start = (ev) => { dragging = true; fromEvent(ev); };
  const move = (ev) => { if (dragging) { ev.preventDefault(); fromEvent(ev); } };
  const end = () => { dragging = false; };

  ba.addEventListener("pointerdown", start);
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", end);

  ba.addEventListener("keydown", (ev) => {
    if (ev.key === "ArrowLeft") { set(pos - 4); ev.preventDefault(); }
    if (ev.key === "ArrowRight") { set(pos + 4); ev.preventDefault(); }
  });

  // subtle auto-demo on first view
  const io = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    io.disconnect();
    let dir = 1;
    let cur = 50;
    const timer = setInterval(() => {
      cur += dir * 1.6;
      if (cur > 62 || cur < 38) dir *= -1;
      set(cur);
      if (Math.abs(cur - 50) < 0.2 && dir === 1) { /* keep */ }
    }, 40);
    setTimeout(() => { clearInterval(timer); set(50); }, 1500);
  }, { threshold: 0.4 });
  io.observe(ba);
}

/* ---------------- boot ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  applyTheme(theme);
  applyLang(lang);
  initBA();

  $("#themeToggle").addEventListener("click", () => applyTheme(theme === "dark" ? "light" : "dark"));
  $("#langToggle").addEventListener("click", () => applyLang(lang === "ar" ? "en" : "ar"));

  const drawer = $("#drawer");
  $("#burger").addEventListener("click", () => drawer.classList.add("on"));
  $("#drawerClose").addEventListener("click", () => drawer.classList.remove("on"));
  $$("#drawer a").forEach((a) => a.addEventListener("click", () => drawer.classList.remove("on")));
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") drawer.classList.remove("on"); });

  const head = $("#head");
  const onScroll = () => head.classList.toggle("stuck", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
});
