import { MEADOW_CATS } from "./meadowCats.js";
import { catButton } from "./catButton.js";
import { catAction } from "./catAction.js";
import { drawMeadow } from "./drawMeadow.js";

/** Sleepy "zzz" next to each night cat (decoration only). */
const ZZZ = '<span class="cat-zzz" aria-hidden="true">z<i>z</i><b>z</b>' +
  "</span>";

/**
 * Fill the meadow in the footer with cats.
 *
 * Day: the cats stroll back and forth. Night: they sleep and cuddle.
 * Both sets exist; CSS shows the one that fits the theme, so hidden
 * cats cannot be reached by keyboard either.
 * Call again after a language change (cat names in labels).
 */
export function buildMeadow() {
  const meadow = document.getElementById("meadow-cats");
  if (!meadow) return;
  const hills = document.getElementById("meadow-hills");
  if (hills && !hills.firstChild) hills.innerHTML = drawMeadow();
  const day = MEADOW_CATS.map((cat) =>
    `<div class="walker day-only" style="--dur:${cat.dur}s;` +
    `animation-delay:-${cat.dur * cat.start / 100}s">` +
    `${catButton(cat, false)}</div>`).join("");
  const night = MEADOW_CATS.map((cat) =>
    `<div class="sleeper night-only" style="left:${cat.night.left}%">` +
    `${catButton(cat, true)}${ZZZ}</div>`).join("");
  const heart = '<span class="cuddle-heart night-only" ' +
    'aria-hidden="true">♥</span>';
  meadow.innerHTML = day + night + heart;
  for (const button of meadow.querySelectorAll(".cat-btn")) {
    button.addEventListener("click", () => catAction(button));
  }
}
