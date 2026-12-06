import { applyTheme } from "./applyTheme.js";
import { drawThemeCats } from "./drawThemeCats.js";
import { storageGet } from "../util/storageGet.js";
import { storageSet } from "../util/storageSet.js";

/**
 * Start the theme: saved choice, else the system setting.
 * Also makes the day/night button work.
 */
export function initTheme() {
  const saved = storageGet("theme");
  const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  drawThemeCats();
  applyTheme(saved || (dark ? "dark" : "light"));
  const button = document.getElementById("theme-toggle");
  if (!button) return;
  button.addEventListener("click", () => {
    const now = document.documentElement.dataset.theme;
    const next = now === "dark" ? "light" : "dark";
    applyTheme(next);
    storageSet("theme", next);
  });
}
