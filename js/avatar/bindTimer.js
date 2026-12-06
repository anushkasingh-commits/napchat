import { t } from "../i18n/t.js";
import { announce } from "../util/announce.js";
import { formatTime } from "./formatTime.js";

/**
 * Make the design timer work: start / pause, "+1 minute".
 * Screen readers hear "1 minute left" and "time is up" – not every
 * second. Stops by itself when the page is left.
 */
export function bindTimer() {
  const box = document.querySelector(".timer");
  if (!box) return;
  let left = Number(box.dataset.seconds);
  let clock = 0;
  const time = box.querySelector("#timer-time");
  const toggle = box.querySelector('[data-timer="toggle"]');
  const stop = () => {
    window.clearInterval(clock);
    clock = 0;
    toggle.textContent = t("timer.start");
  };
  const tick = () => {
    if (!box.isConnected) return window.clearInterval(clock);
    left -= 1;
    time.textContent = formatTime(left);
    if (left === 60) announce(t("timer.oneLeft"));
    if (left <= 0) {
      stop();
      box.classList.add("is-done");
      time.textContent = t("timer.done");
      announce(t("timer.done"));
    }
  };
  toggle.addEventListener("click", () => {
    if (clock) return stop();
    if (left <= 0) return;
    clock = window.setInterval(tick, 1000);
    toggle.textContent = t("timer.pause");
  });
  box.querySelector('[data-timer="plus"]').addEventListener("click", () => {
    left = Math.max(0, left) + 60;
    box.classList.remove("is-done");
    time.textContent = formatTime(left);
  });
}
