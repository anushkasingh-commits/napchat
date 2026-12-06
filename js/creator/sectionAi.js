import { t } from "../i18n/t.js";
import { AI_PRESETS } from "../config/aiPresets.js";
import { fieldSelect } from "./fieldSelect.js";
import { fieldText } from "./fieldText.js";

/**
 * Step 5: how the bots talk – local model, privacy-friendly API or
 * copy & paste. The API key is never asked here: it is typed on the
 * device during the workshop and never exported.
 *
 * @param {object} config - current setup
 * @returns {string} HTML
 */
export function sectionAi(config) {
  const options = AI_PRESETS.map((p) =>
    ({ value: p.id, label: `${p.name} – ${t("ai.mode." + p.mode)}` }));
  const preset = AI_PRESETS.find((p) => p.id === config.ai.preset);
  return `<section class="panel" aria-labelledby="c-step5">
    <h2 id="c-step5"><span class="step-nr" aria-hidden="true">5</span>
      ${t("creator.step5")}</h2>
    <p>${t("creator.step5Text")}
      <a href="#/page/ai-guide">${t("creator.aiGuide")}</a></p>
    ${fieldSelect("c-ai-preset", t("creator.aiPreset"), options,
      config.ai.preset)}
    <p class="note" id="c-ai-note">${t("ai.preset." + preset.id)}</p>
    <div class="ai-fields" ${preset.mode === "copy" ? "hidden" : ""}>
      ${fieldText({ id: "c-ai-url", label: t("creator.aiUrl"),
        value: config.ai.baseUrl, type: "url",
        hint: t("creator.aiUrlHint") })}
      ${fieldText({ id: "c-ai-model", label: t("creator.aiModel"),
        value: config.ai.model, max: 80 })}
    </div>
    <p class="field-hint">${t("creator.aiNoKey")}</p>
  </section>`;
}
