import { drawCat } from "../cat/drawCat.js";

/**
 * Put two cats into the day/night button: an awake cat (shown by day)
 * and a sleeping cat (shown at night). CSS shows the one that fits.
 * The button keeps its name and aria-pressed for screen readers.
 */
export function drawThemeCats() {
  const button = document.getElementById("theme-toggle");
  if (!button) return;
  button.classList.add("fur-cream");
  button.innerHTML =
    `<span class="theme-cat day-only">` +
    `${drawCat({ pose: "sit", mood: "open" })}</span>` +
    `<span class="theme-cat theme-cat--sleep night-only">` +
    `${drawCat({ pose: "loaf", mood: "sleep" })}</span>`;
}
