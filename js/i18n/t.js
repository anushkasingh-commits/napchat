import { state } from "../app/state.js";

/**
 * Translate a UI key into the current language.
 *
 * Falls back to English, then to the key itself, so a missing
 * translation is visible but never breaks the page.
 * "{name}" placeholders are filled from `values`.
 *
 * @param {string} key - e.g. "nav.home"
 * @param {Object<string, string>} [values] - e.g. { name: "Mochi" }
 * @returns {string} translated text
 */
export function t(key, values = {}) {
  let text = state.strings[key] ?? state.fallback[key] ?? key;
  for (const [name, value] of Object.entries(values)) {
    text = text.replaceAll(`{${name}}`, value);
  }
  return text;
}
