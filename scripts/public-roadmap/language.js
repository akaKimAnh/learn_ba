const picker = document.querySelector("#language-picker");
const buttons = picker.querySelectorAll("[data-select-language]");
const localized = document.querySelectorAll("[data-language]");

function applyLanguage(language) {
  const english = language === "en";
  document.documentElement.lang = language;
  document.title = english
    ? "BA learning roadmap · BA With Love"
    : "Lộ trình BA · BA With Love";
  picker.setAttribute("aria-label", english ? "Language" : "Ngôn ngữ");
  for (const text of localized)
    text.hidden = text.dataset.language !== language;
  for (const button of buttons) {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.selectLanguage === language),
    );
  }
}

let language = "vi";
try {
  if (localStorage.getItem("ba-roadmap-language") === "en") language = "en";
} catch {
  // The reader can still switch languages when storage is unavailable.
}
applyLanguage(language);
picker.hidden = false;

for (const button of buttons) {
  button.addEventListener("click", () => {
    const selected = button.dataset.selectLanguage;
    applyLanguage(selected);
    try {
      localStorage.setItem("ba-roadmap-language", selected);
    } catch {
      // The current page already reflects the selected language.
    }
  });
}
