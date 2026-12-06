import { t } from "../i18n/t.js";

/**
 * A short note when a text is shown in English because the
 * translation is still missing.
 *
 * @param {boolean} fallback - true if the English file was used
 * @returns {string} HTML, or "" if not needed
 */
export function fallbackNote(fallback) {
  if (!fallback) return "";
  return `<p class="note" lang="en">${t("content.fallback")}</p>`;
}
