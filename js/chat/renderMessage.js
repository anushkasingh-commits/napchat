import { escapeHtml } from "../markdown/escapeHtml.js";

/**
 * One chat message as a list item. Text is escaped; line breaks stay
 * (CSS white-space: pre-wrap).
 *
 * @param {object} message - { role, text }
 * @param {{user: string, bot: string}} names - who is who
 * @returns {string} HTML
 */
export function renderMessage(message, names) {
  const bot = message.role === "assistant";
  return `<li class="msg ${bot ? "msg--bot" : "msg--user"}">
    <span class="msg-who">${escapeHtml(bot ? names.bot : names.user)}
    </span>
    <p class="msg-text">${escapeHtml(message.text)}</p></li>`;
}
