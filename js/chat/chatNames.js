import { t } from "../i18n/t.js";

/**
 * Who is who in the chat: the group (as the role card) and the bot.
 *
 * @param {object} card - character card
 * @param {object} config - setup (role card)
 * @param {number} i - card position
 * @returns {{user: string, bot: string}} plain text names
 */
export function chatNames(card, config, i) {
  return {
    user: config.role.name || t("chat.you"),
    bot: card.name || t("play.cardN", { n: String(i + 1) }),
  };
}
