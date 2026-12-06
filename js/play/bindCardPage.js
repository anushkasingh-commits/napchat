import { sessionSet } from "../util/sessionSet.js";
import { renderRoute } from "../router/renderRoute.js";
import { bindStudio } from "../avatar/bindStudio.js";
import { bindChat } from "../chat/bindChat.js";
import { bindCopy } from "./bindCopy.js";

/**
 * Make the card page work: avatar builder, chat or copy & paste, and
 * the buttons that switch between "avatar" and "chat".
 *
 * @param {number} i - card position
 * @param {object} card - character card
 * @param {object} config - setup
 * @param {{user: string, bot: string}} names - who is who
 */
export function bindCardPage(i, card, config, names) {
  bindStudio(i);
  bindChat(i, card, config, names);
  bindCopy(card, config);
  for (const button of document.querySelectorAll("[data-step]")) {
    button.addEventListener("click", () => goStep(i, button.dataset.step));
  }
}

/**
 * Switch the card page to "avatar" or "chat" and put the focus on the
 * new step's heading.
 *
 * @param {number} i - card position
 * @param {string} step - "avatar" or "chat"
 */
async function goStep(i, step) {
  sessionSet(`step.${i}`, step);
  await renderRoute({ force: true, focus: false });
  const heading = document.querySelector(
    step === "chat" ? "#chat-title" : "#studio-title");
  if (!heading) return;
  heading.setAttribute("tabindex", "-1");
  heading.focus({ preventScroll: true });
  heading.scrollIntoView({ block: "start" });
}
