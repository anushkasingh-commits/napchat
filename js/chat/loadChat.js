import { sessionGet } from "../util/sessionGet.js";
import { cleanText } from "../util/cleanText.js";

/**
 * The chat of card number i in this tab: [{ role, text, mood }].
 * role is "user" (the group) or "assistant" (the bot).
 *
 * @param {number} i - card position
 * @returns {object[]} messages
 */
export function loadChat(i) {
  let raw = [];
  try {
    raw = JSON.parse(sessionGet(`chat.${i}`) || "[]");
  } catch {
    raw = [];
  }
  return (Array.isArray(raw) ? raw : [])
    .filter((m) => m && (m.role === "user" || m.role === "assistant"))
    .map((m) => ({ role: m.role, text: cleanText(m.text, 20000),
      mood: cleanText(m.mood, 20) }));
}
