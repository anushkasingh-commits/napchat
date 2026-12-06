import { LANGUAGES, DEFAULT_LANGUAGE } from "./languages.js";
import { storageGet } from "../util/storageGet.js";

/**
 * Find the language to start with.
 *
 * Order: 1. the saved choice, 2. the browser language, 3. English.
 *
 * @returns {string} a language code from LANGUAGES
 */
export function detectLanguage() {
  const saved = storageGet("lang");
  if (saved && LANGUAGES.includes(saved)) return saved;
  const browser = (navigator.language || "").slice(0, 2).toLowerCase();
  if (LANGUAGES.includes(browser)) return browser;
  return DEFAULT_LANGUAGE;
}
