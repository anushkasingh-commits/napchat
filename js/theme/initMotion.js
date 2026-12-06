import { applyMotion } from "./applyMotion.js";
import { storageGet } from "../util/storageGet.js";
import { storageSet } from "../util/storageSet.js";

/**
 * Start the animation setting and make the pause button work.
 *
 * If the system asks for less motion (prefers-reduced-motion),
 * animations start paused, unless someone switched them on here.
 */
export function initMotion() {
  const saved = storageGet("motion");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  applyMotion(saved ? saved === "paused" : reduce.matches);
  const button = document.getElementById("motion-toggle");
  if (!button) return;
  button.addEventListener("click", () => {
    const paused = !document.documentElement.classList
      .contains("motion-paused");
    applyMotion(paused);
    storageSet("motion", paused ? "paused" : "playing");
  });
}
