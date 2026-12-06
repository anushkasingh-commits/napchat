import { t } from "../i18n/t.js";
import { copyText } from "../util/copyText.js";
import { buildSystemPrompt } from "../config/buildSystemPrompt.js";
import { showStatus } from "../creator/showStatus.js";

/**
 * Make the "copy bot instruction" button work.
 *
 * @param {object} card - character card
 * @param {object} config - whole setup
 */
export function bindCopy(card, config) {
  const button = document.querySelector('[data-action="copy-prompt"]');
  if (!button) return;
  button.addEventListener("click", async () => {
    const ok = await copyText(buildSystemPrompt(card, config));
    showStatus(t(ok ? "play.copied" : "play.copyFailed"));
  });
}
