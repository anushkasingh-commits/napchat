import { setLanguage } from "./setLanguage.js";

/**
 * Make the language buttons (EN / DE) work.
 */
export function initLanguageButtons() {
  for (const button of document.querySelectorAll("[data-lang]")) {
    button.addEventListener("click", () => {
      setLanguage(button.dataset.lang);
    });
  }
}
