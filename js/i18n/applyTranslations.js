import { t } from "./t.js";

/**
 * Fill all fixed texts in index.html with the current language.
 *
 * Elements say what they need with data attributes:
 * - data-i18n="key"       → visible text
 * - data-i18n-label="key" → aria-label (name for screen readers)
 * - data-i18n-title="key" → tooltip
 *
 * @param {ParentNode} [root=document] - where to look
 */
export function applyTranslations(root = document) {
  for (const el of root.querySelectorAll("[data-i18n]")) {
    el.textContent = t(el.dataset.i18n);
  }
  for (const el of root.querySelectorAll("[data-i18n-label]")) {
    el.setAttribute("aria-label", t(el.dataset.i18nLabel));
  }
  for (const el of root.querySelectorAll("[data-i18n-title]")) {
    el.setAttribute("title", t(el.dataset.i18nTitle));
  }
}
