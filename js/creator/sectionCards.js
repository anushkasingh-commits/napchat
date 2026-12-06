import { t } from "../i18n/t.js";
import { cardFieldset } from "./cardFieldset.js";

/**
 * Step 3: the four character cards.
 *
 * @param {object} config - current setup
 * @returns {string} HTML
 */
export function sectionCards(config) {
  return `<section class="panel" aria-labelledby="c-step3">
    <h2 id="c-step3"><span class="step-nr" aria-hidden="true">3</span>
      ${t("creator.step3")}</h2>
    <p>${t("creator.step3Text")}</p>
    <div class="card-forms">${config.cards.map(cardFieldset).join("")}
    </div>
  </section>`;
}
