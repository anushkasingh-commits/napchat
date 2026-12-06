import { t } from "../i18n/t.js";

/**
 * Build the full instruction for the AI from one character card.
 *
 * Card instruction + (if given) the support services of the region,
 * so every bot can point to real help.
 *
 * @param {object} card - character card
 * @param {object} config - whole setup (for the support services)
 * @returns {string} system prompt
 */
export function buildSystemPrompt(card, config) {
  const support = config.settings.support.trim();
  if (!support) return card.prompt.trim();
  return `${card.prompt.trim()}\n\n${t("prompt.support")}\n${support}`;
}
