import { state } from "../app/state.js";
import { storageSet } from "../util/storageSet.js";
import { loadUiStrings } from "./loadUiStrings.js";
import { applyTranslations } from "./applyTranslations.js";
import { updateLanguageButtons } from "./updateLanguageButtons.js";

/**
 * Switch the whole page to another language.
 *
 * Loads the texts, sets <html lang> (important for screen readers),
 * saves the choice and tells the page to redraw ("napchat:lang").
 *
 * @param {string} lang - language code
 */
export async function setLanguage(lang) {
  state.lang = lang;
  state.strings = await loadUiStrings(lang);
  document.documentElement.lang = lang;
  storageSet("lang", lang);
  applyTranslations();
  updateLanguageButtons();
  document.dispatchEvent(new CustomEvent("napchat:lang"));
}
