import { t } from "../i18n/t.js";
import { drawAvatar } from "./drawAvatar.js";
import { studioForm } from "./studioForm.js";
import { itemPicker } from "./itemPicker.js";
import { itemList } from "./itemList.js";
import { itemControls } from "./itemControls.js";
import { timerBox } from "./timerBox.js";

/**
 * The avatar builder: the cat on the left, choices on the right.
 * Extras can be dragged with mouse or finger, or moved with keys and
 * buttons.
 *
 * @param {object} avatar - current avatar
 * @param {object} settings - config.settings (timer)
 * @returns {string} HTML
 */
export function avatarStudio(avatar, settings) {
  const timer = settings.timer ? timerBox(settings.minutes) : "";
  return `<section class="panel studio" aria-labelledby="studio-title">
    <h2 id="studio-title">${t("avatar.title")}</h2>
    <p>${t("avatar.text")}</p>
    ${timer}
    <div class="studio-grid">
      <div class="studio-stage" id="studio-stage">
        ${drawAvatar(avatar, { id: "studio" })}</div>
      <div class="studio-tools">
        ${studioForm(avatar)}
        <h3>${t("avatar.addTitle")}</h3>
        <p class="field-hint">${t("avatar.addHint")}</p>
        ${itemPicker()}
        <h3>${t("avatar.onCat")}</h3>
        <div id="item-area">${itemList(avatar.items, -1)}
          ${itemControls(false)}</div>
      </div>
    </div>
    <div class="button-row">
      <button type="button" class="button" data-step="chat">
        ${t("avatar.done")}</button>
    </div>
  </section>`;
}
