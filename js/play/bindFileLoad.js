import { t } from "../i18n/t.js";
import { importConfig } from "../creator/importConfig.js";
import { saveConfig } from "../config/saveConfig.js";
import { showStatus } from "../creator/showStatus.js";
import { renderRoute } from "../router/renderRoute.js";

/**
 * Make the "load setup file" input on the play pages work:
 * check the file, save it on this device, show the cards.
 */
export function bindFileLoad() {
  const input = document.querySelector('[data-action="play-import"]');
  if (!input) return;
  input.addEventListener("change", async () => {
    const config = await importConfig(input.files[0]);
    input.value = "";
    if (!config) {
      showStatus(t("creator.importFailed"));
      return;
    }
    saveConfig(config);
    await renderRoute({ force: true });
  });
}
