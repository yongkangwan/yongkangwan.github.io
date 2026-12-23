const page = document.documentElement;
const languageButton = document.querySelector("#langBtn");
const mobileMenu = document.querySelector("#menuBtn");
const navigation = document.querySelector("#navigation");
const masthead = document.querySelector(".mast");
const languageKey = "yongkang-home-language";

const bilingualText = Array.from(document.querySelectorAll("[data-zh]"), element => ({
  element, english: element.textContent, chinese: element.dataset.zh
}));
const bilingualAttributes = Array.from(document.querySelectorAll("[data-zh-label], [data-zh-alt]"), element => {
  const label = element.hasAttribute("data-zh-label");
  const attribute = label ? "aria-label" : "alt";
  return { element, attribute, english: element.getAttribute(attribute), chinese: label ? element.dataset.zhLabel : element.dataset.zhAlt };
});

function setLanguage(language) {
  const chinese = language === "zh-CN";
  page.lang = chinese ? "zh-CN" : "en";
  for (const item of bilingualText) item.element.textContent = chinese ? item.chinese : item.english;
  for (const item of bilingualAttributes) item.element.setAttribute(item.attribute, chinese ? item.chinese : item.english);
  languageButton.textContent = chinese ? "EN" : "中文";
  languageButton.lang = chinese ? "en" : "zh-CN";
  languageButton.setAttribute("aria-label", chinese ? "Switch to English" : "切换到中文");
  document.title = chinese ? "万永康 | 人工智能研究" : "Yongkang Wan | Artificial Intelligence Research";
}

function setMenu(open) {
  mobileMenu.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("open", open);
}

try { setLanguage(localStorage.getItem(languageKey)); } catch { setLanguage("en"); }
languageButton.addEventListener("click", () => {
  setLanguage(page.lang === "en" ? "zh-CN" : "en");
  try { localStorage.setItem(languageKey, page.lang); } catch { /* Storage is optional. */ }
});
mobileMenu.addEventListener("click", () => setMenu(mobileMenu.getAttribute("aria-expanded") !== "true"));
navigation.addEventListener("click", event => { if (event.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && mobileMenu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    mobileMenu.focus();
  }
});
document.addEventListener("click", event => {
  if (!masthead.contains(event.target)) setMenu(false);
});
window.matchMedia("(min-width: 681px)").addEventListener("change", () => setMenu(false));
function syncMasthead() { masthead.classList.toggle("scrolled", window.scrollY > 4); }
window.addEventListener("scroll", syncMasthead, { passive: true });
syncMasthead();
