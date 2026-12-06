import { state } from "../app/state.js";

/**
 * Mark the button of the active language as pressed.
 *
 * Buttons carry data-lang="en" etc. aria-pressed tells screen readers
 * which language is on.
 */
export function updateLanguageButtons() {
  for (const button of document.querySelectorAll("[data-lang]")) {
    const active = button.dataset.lang === state.lang;
    button.setAttribute("aria-pressed", String(active));
  }
}
