import { t } from "../i18n/t.js";
import { decodeConfig } from "../config/decodeConfig.js";
import { saveConfig } from "../config/saveConfig.js";

/**
 * Load a setup from a shared link ("#/load/<packed setup>"),
 * save it on this device and go on to the play screen.
 *
 * @param {string} packed - packed setup from the address
 * @returns {Promise<{title: string, html: string, bind?: Function}>}
 */
export async function viewLoad(packed) {
  const config = await decodeConfig(packed || "");
  if (!config) {
    const html = `<section class="panel">
      <h1 id="page-title" tabindex="-1">${t("load.failedTitle")}</h1>
      <p>${t("load.failedText")}</p>
      <p><a class="button" href="#/play">${t("load.toPlay")}</a></p>
    </section>`;
    return { title: t("load.failedTitle"), html };
  }
  saveConfig(config);
  const html = `<p class="note">${t("load.done")}</p>`;
  // Replace the long link in the address bar with the short one.
  const bind = () => window.location.replace("#/play");
  return { title: t("load.done"), html, bind };
}
