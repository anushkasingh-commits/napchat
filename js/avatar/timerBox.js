import { t } from "../i18n/t.js";
import { formatTime } from "./formatTime.js";

/**
 * The optional design timer (switched on in the creator).
 * It never blocks: when time is up it only says so.
 *
 * @param {number} minutes - time for the avatar
 * @returns {string} HTML
 */
export function timerBox(minutes) {
  return `<div class="timer" data-seconds="${minutes * 60}">
    <span class="timer-icon" aria-hidden="true">⏱</span>
    <span class="timer-time" id="timer-time">${formatTime(minutes * 60)}
    </span>
    <button type="button" class="button button--small"
      data-timer="toggle">${t("timer.start")}</button>
    <button type="button" class="button button--ghost button--small"
      data-timer="plus">${t("timer.plus")}</button>
  </div>`;
}
