import { t } from "../i18n/t.js";
import { cardFieldset } from "./cardFieldset.js";
import { cardTabs } from "./cardTabs.js";
import { cardPager } from "./cardPager.js";
import { creatorState } from "./creatorState.js";

/**
 * Step 3: the character cards, shown as a slide show.
 * One card is open at a time; the quick menu switches, "+" adds one.
 *
 * @param {object} config - current setup
 * @returns {string} HTML
 */
export function sectionCards(config) {
  const count = config.cards.length;
  const current = Math.min(creatorState.card, count - 1);
  creatorState.card = current;
  const forms = config.cards
    .map((card, i) => cardFieldset(card, i, i !== current)).join("");
  return `<section class="panel" aria-labelledby="c-step3">
    <h2 id="c-step3"><span class="step-nr" aria-hidden="true">3</span>
      ${t("creator.step3")}</h2>
    <p>${t("creator.step3Text")}</p>
    ${cardTabs(config.cards, current)}
    <div class="card-forms">${forms}</div>
    ${cardPager(count, current)}
  </section>`;
}
