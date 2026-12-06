import { sessionSet } from "../util/sessionSet.js";

/**
 * Save the chat of card number i – only for this tab. Closing the
 * tab deletes it.
 *
 * @param {number} i - card position
 * @param {object[]} messages - chat messages
 */
export function saveChat(i, messages) {
  sessionSet(`chat.${i}`, messages.length ? JSON.stringify(messages)
    : null);
}
