/* PLINTH — project detail page */

const I18N = {
  "brand.tag": { en: "Architecture", ar: "معمار" },
  "nav.works": { en: "Works", ar: "أعمال" },
  "nav.reuse": { en: "Reuse", ar: "إعادة استخدام" },
  "nav.process": { en: "Process", ar: "المنهج" },
  "nav.studio": { en: "Studio", ar: "الاستوديو" },
  "nav.contact": { en: "Contact", ar: "تواصل" },
  "pp.all": { en: "All works", ar: "كل الأعمال" },
  "pp.prev": { en: "Previous project", ar: "المشروع السابق" },
  "pp.next": { en: "Next project", ar: "المشروع التالي" },
  "pp.facts": { en: "Facts", ar: "بيانات" },
  "pp.location": { en: "Location", ar: "الموقع" },
  "pp.program": { en: "Programme", ar: "البرنامج" },
  "pp.area": { en: "Area", ar: "المساحة" },
  "pp.year": { en: "Year", ar: "السنة" },
  "pp.status": { en: "Status", ar: "الحالة" },
  "pp.client": { en: "Client", ar: "العميل" },
  "cta.kicker": { en: "New commissions", ar: "مشروعات جديدة" },
  "cta.title": { en: "Let's build<br /><span class=\"accent\">something</span><br />that lasts.", ar: "لنبْنِ<br /><span class=\"accent\">شيئاً</span><br />يبقى." },
  "foot.disclaimer": {
    en: "Plinth is a fictional architecture studio created for a design demonstration. The practice, its people, projects, awards and contact details do not exist. All images are AI-generated; all text is illustrative.",
    ar: "«بلِنث» ستوديو معماري خيالي أُنشئ لأغراض عرض التصميم فقط. المكتب وأفراده ومشاريعه وجوائزه وبيانات التواصل غير موجودة في الواقع. جميع الصور مولّدة بالذكاء الاصطناعي، وكل النصوص لأغراض التوضيح."
  }
};

let lang = localStorage.getItem("pl-lang") || "en";
let theme = localStorage.getItem("pl-theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const t = (k) => (I18N[k] ? I18N[k][lang] : k);

const params = new URLSearchParams(location.search);
const slug = params.get("p");
let index = PROJECTS.findIndex((p) => p.slug === slug);
if (index < 0) index = 0;
const project = PROJECTS[index];

function applyTheme(next) {
  theme = next;
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("pl-theme", theme);
}

function render() {
  document.title = `${project[lang].name} — PLINTH`;
  $("#ppTag").textContent = project[lang].tag;
  $("#ppName").textContent = project[lang].name;
  const hero = $("#ppHero");
  hero.src = `assets/img/${project.img}`;
  hero.alt = project[lang].name;

  const f = project.facts[lang];
  $("#ppFacts").innerHTML = [
    ["pp.location", f.loc],
    ["pp.program", f.prog],
    ["pp.area", f.area],
    ["pp.year", project.year],
    ["pp.status", f.status],
    ["pp.client", f.client]
  ].map(([k, v]) => `<div><dt>${t(k)}</dt><dd>${v}</dd></div>`).join("");

  $("#ppText").innerHTML = project[lang].body.map((p) => `<p>${p}</p>`).join("");
  $("#ppGallery").innerHTML = project.gallery
    .map((g) => `<img src="assets/img/${g}" alt="${project[lang].name}" loading="lazy" />`)
    .join("");

  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  $("#ppPrev").href = `project.html?p=${prev.slug}`;
  $("#ppPrev").querySelector("b").textContent = prev[lang].name;
  $("#ppNext").href = `project.html?p=${next.slug}`;
  $("#ppNext").querySelector("b").textContent = next[lang].name;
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

  render();
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(theme);
  applyLang(lang);

  $("#themeToggle").addEventListener("click", () => applyTheme(theme === "dark" ? "light" : "dark"));
  $("#langToggle").addEventListener("click", () => applyLang(lang === "ar" ? "en" : "ar"));

  const drawer = $("#drawer");
  $("#burger").addEventListener("click", () => drawer.classList.add("on"));
  $("#drawerClose").addEventListener("click", () => drawer.classList.remove("on"));
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") drawer.classList.remove("on"); });
});
