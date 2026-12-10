// 번역 문구 — 한국어는 index.html 본문에, 영어는 아래 en 사전에 있습니다.
// 문구를 바꿀 때는 index.html의 한국어와 아래 영어를 함께 수정하세요.
const translations = {
  en: {
    "nav.about": "About",
    "nav.products": "Products",
    "nav.portfolio": "Portfolio",
    "nav.contact": "Contact",

    "hero.eyebrow": "Software Company",
    "hero.title": "We build software that makes<br>work and life easier",
    "hero.sub": "Jinsoft plans, builds and runs its own software products — easy to use and built to last.",
    "hero.cta1": "See products",
    "hero.cta2": "Contact us",

    "about.eyebrow": "About",
    "about.title": "About us",
    "about.lead": "We believe good software makes complex things simple.",
    "about.body": "Jinsoft starts from the real problems people face. We start small, improve fast, and keep updating our products long after launch, growing together with our users.",
    "about.v1.title": "User first",
    "about.v1.body": "We look at the user's problem before the feature list.",
    "about.v2.title": "Continuous improvement",
    "about.v2.body": "Launch is only the start; feedback keeps shaping the product.",
    "about.v3.title": "Reliable quality",
    "about.v3.body": "We build products that run stably and securely.",

    "products.eyebrow": "Products",
    "products.title": "Products",
    "products.sub": "Products that Jinsoft builds and runs itself.",
    "products.p1.name": "Product A",
    "products.p1.body": "Add a one- or two-line description of Product A and the problem it solves.",
    "products.p2.name": "Product B",
    "products.p2.body": "Add a one- or two-line description of Product B, its key features or audience.",
    "products.p3.name": "Product C",
    "products.p3.body": "Add a one- or two-line description of Product C. Link to it if it is a web service.",

    "portfolio.eyebrow": "Portfolio",
    "portfolio.title": "Portfolio",
    "portfolio.sub": "Work we have shipped and run so far.",
    "portfolio.w1.title": "Project 1",
    "portfolio.w1.body": "Add a project description.",
    "portfolio.w2.title": "Project 2",
    "portfolio.w2.body": "Add a project description.",
    "portfolio.w3.title": "Project 3",
    "portfolio.w3.body": "Add a project description.",
    "portfolio.w4.title": "Project 4",
    "portfolio.w4.body": "Add a project description.",

    "contact.eyebrow": "Contact",
    "contact.title": "Contact",
    "contact.sub": "Product questions and partnership proposals are all welcome.",
    "contact.email": "Email",
    "contact.address": "Address",
    "contact.addressValue": "Enter your address",
    "contact.phone": "Phone",
    "contact.cta": "Send an email",

    "footer.ceo": "CEO",
    "footer.biz": "Business Reg. No."
  }
};

const STORAGE_KEY = "jinsoft-lang";
const i18nNodes = document.querySelectorAll("[data-i18n]");

// 한국어 원문을 저장해 두었다가 KO로 돌아올 때 사용
i18nNodes.forEach(el => { el.dataset.i18nKo = el.innerHTML; });

function setLanguage(lang) {
  const dict = translations[lang];
  i18nNodes.forEach(el => {
    const key = el.dataset.i18n;
    el.innerHTML = dict && dict[key] ? dict[key] : el.dataset.i18nKo;
  });
  document.documentElement.lang = lang;
  document.querySelectorAll(".lang-switch button").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
  try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
}

document.querySelectorAll(".lang-switch button").forEach(btn => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

(function initLanguage() {
  let saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
  const browserLang = (navigator.language || "ko").toLowerCase().startsWith("ko") ? "ko" : "en";
  const preferred = saved || browserLang;
  if (preferred !== "ko") setLanguage(preferred);
})();

// 모바일 메뉴
const nav = document.getElementById("nav");
const menuToggle = document.getElementById("menuToggle");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// 스크롤 시 헤더 테두리
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// 현재 섹션 메뉴 강조 + 등장 애니메이션
if ("IntersectionObserver" in window) {
  const links = nav.querySelectorAll("a");
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("section[id]").forEach(s => sectionObserver.observe(s));

  const revealTargets = document.querySelectorAll(".section-head, .about-grid, .card, .work, .contact-item");
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => { el.classList.add("reveal"); revealObserver.observe(el); });
}

document.getElementById("year").textContent = new Date().getFullYear();
