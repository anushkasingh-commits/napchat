import { t } from "../i18n/t.js";
import { fieldText } from "./fieldText.js";
import { fieldColors } from "./fieldColors.js";

/**
 * The form for one character card: name, description, colour and
 * the bot instruction (system prompt) that goes to the AI.
 *
 * @param {object} card - character card
 * @param {number} i - position (0 = first)
 * @param {boolean} [hidden=false] - not the open card of the slide show
 * @returns {string} HTML
 */
export function cardFieldset(card, i, hidden = false) {
  const n = i + 1;
  return `<fieldset class="card-fieldset" data-card="${i}"
    ${hidden ? "hidden" : ""}>
    <legend>${t("creator.cardN", { n: String(n) })}</legend>
    ${fieldText({ id: `c-card${i}-name`, label: t("creator.cardName"),
      value: card.name, max: 40 })}
    ${fieldText({ id: `c-card${i}-desc`, label: t("creator.cardDesc"),
      value: card.description, rows: 2, max: 400,
      hint: t("creator.cardDescHint") })}
    ${fieldColors(`c-card${i}-color`, t("creator.cardColor"),
      card.color)}
    ${fieldText({ id: `c-card${i}-prompt`, label: t("creator.cardPrompt"),
      value: card.prompt, rows: 8, max: 6000,
      hint: t("creator.cardPromptHint") })}
  </fieldset>`;
}
