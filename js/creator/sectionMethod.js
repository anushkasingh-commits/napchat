import { t } from "../i18n/t.js";
import { METHODS } from "../app/methods.js";
import { fieldSelect } from "./fieldSelect.js";
import { fieldText } from "./fieldText.js";

/**
 * Step 1: start from a ready-made method (or empty) and name the setup.
 *
 * @param {object} config - current setup
 * @returns {string} HTML
 */
export function sectionMethod(config) {
  const options = [...METHODS, "custom"].map((id) =>
    ({ value: id, label: t("creator.method." + id) }));
  return `<section class="panel" aria-labelledby="c-step1">
    <h2 id="c-step1"><span class="step-nr" aria-hidden="true">1</span>
      ${t("creator.step1")}</h2>
    <p>${t("creator.step1Text")}</p>
    <div class="row">
      ${fieldSelect("c-method", t("creator.method"), options,
        config.method)}
      <button type="button" class="button button--ghost"
        data-action="load-preset">${t("creator.loadPreset")}</button>
    </div>
    ${fieldText({ id: "c-title", label: t("creator.title"),
      value: config.title, max: 120 })}
  </section>`;
}
