import { state } from "../app/state.js";
import { fetchText } from "../util/fetchText.js";
import { renderMarkdown } from "./renderMarkdown.js";

/**
 * Load and render a content file in the current language.
 *
 * If the file is missing in that language, the English file is used
 * and `fallback` is true, so the page can say so.
 *
 * @param {string} path - path inside content/<lang>/, e.g. "pages/about"
 * @returns {Promise<object|null>} rendered file plus `fallback`, or null
 */
export async function loadMarkdown(path) {
  let text = await fetchText(`content/${state.lang}/${path}.md`);
  let fallback = false;
  if (text === null && state.lang !== "en") {
    text = await fetchText(`content/en/${path}.md`);
    fallback = true;
  }
  if (text === null) return null;
  return { ...renderMarkdown(text), fallback, path };
}
