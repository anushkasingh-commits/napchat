import { t } from "../i18n/t.js";
import { loadConfig } from "../config/loadConfig.js";
import { saveConfig } from "../config/saveConfig.js";
import { cleanImage } from "../config/cleanImage.js";
import { validateConfig } from "../config/validateConfig.js";
import { readFileAs } from "../util/readFileAs.js";
import { showStatus } from "../creator/showStatus.js";
import { stageStyle } from "./stageStyle.js";
import { cardColor } from "./cardColor.js";

/**
 * Make the look panel work. Changes are applied directly to the page
 * (no redraw), so keyboard focus stays where it is.
 */
export function bindLook() {
  const form = document.getElementById("look-form");
  if (!form) return;
  form.addEventListener("change", async (event) => {
    const config = structuredClone(loadConfig());
    if (event.target.id === "look-image") {
      const image = await readImage(event.target.files[0]);
      if (!image) return showStatus(t("look.imageFailed"));
      config.look.image = image;
      config.look.background = "image";
      form.querySelector('[name="look-bg"][value="image"]').checked = true;
    }
    config.look.background = form["look-bg"].value;
    config.cards.forEach((card, i) => {
      card.color = form[`look-color${i}`].value;
    });
    const ok = saveConfig(validateConfig(config));
    applyLook(loadConfig());
    showStatus(t(ok ? "creator.saved" : "creator.saveFull"));
  });
}

/**
 * Read a picked picture as data URL and check it.
 *
 * @param {File} file - picked image
 * @returns {Promise<string>} data URL, or "" if not usable
 */
async function readImage(file) {
  if (!file || file.size > 1_500_000) return "";
  return cleanImage(await readFileAs(file, "dataUrl"));
}

/**
 * Show the current look on the stage and the cards.
 *
 * @param {object} config - current setup
 */
function applyLook(config) {
  const stage = document.querySelector(".stage");
  const holder = document.createElement("div");
  holder.innerHTML = `<div ${stageStyle(config.look)}></div>`;
  stage.className = holder.firstChild.className;
  stage.style.backgroundImage = holder.firstChild.style.backgroundImage;
  document.querySelectorAll(".play-card").forEach((el) => {
    const card = config.cards[Number(el.dataset.card)];
    el.style.setProperty("--card-bg", cardColor(card.color));
  });
}
