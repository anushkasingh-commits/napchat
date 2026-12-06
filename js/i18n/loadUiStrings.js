import { fetchText } from "../util/fetchText.js";
import { parseUiStrings } from "./parseUiStrings.js";

/**
 * Load the UI texts of one language.
 *
 * @param {string} lang - language code
 * @returns {Promise<Object<string, string>>} texts, empty if missing
 */
export async function loadUiStrings(lang) {
  const markdown = await fetchText(`content/${lang}/ui.md`);
  return markdown ? parseUiStrings(markdown) : {};
}
