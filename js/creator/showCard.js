import { t } from "../i18n/t.js";
import { creatorState } from "./creatorState.js";

/**
 * Open card number i in the creator's slide show, without redrawing:
 * show its form, press its menu button, update back / forward.
 *
 * @param {HTMLFormElement} form - the creator form
 * @param {number} i - card to open (0 = first)
 */
export function showCard(form, i) {
  const sets = [...form.querySelectorAll(".card-fieldset")];
  const n = Math.max(0, Math.min(i, sets.length - 1));
  creatorState.card = n;
  sets.forEach((set, k) => { set.hidden = k !== n; });
  form.querySelectorAll("[data-card-go]").forEach((tab) => {
    tab.setAttribute("aria-pressed", String(Number(tab.dataset.cardGo)
      === n));
  });
  form.querySelector('[data-card-step="-1"]').disabled = n === 0;
  form.querySelector('[data-card-step="1"]').disabled =
    n >= sets.length - 1;
  form.querySelector("#card-count").textContent = t("creator.cardOf",
    { n: String(n + 1), total: String(sets.length) });
}
