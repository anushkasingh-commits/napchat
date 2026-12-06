import { t } from "../i18n/t.js";
import { fieldCheck } from "./fieldCheck.js";
import { fieldText } from "./fieldText.js";

/**
 * Step 4: workshop settings – timer, evaluation, group name,
 * support services of the region.
 *
 * @param {object} config - current setup
 * @returns {string} HTML
 */
export function sectionSettings(config) {
  const s = config.settings;
  return `<section class="panel" aria-labelledby="c-step4">
    <h2 id="c-step4"><span class="step-nr" aria-hidden="true">4</span>
      ${t("creator.step4")}</h2>
    ${fieldCheck("c-timer", t("creator.timer"), s.timer)}
    ${fieldText({ id: "c-minutes", label: t("creator.minutes"),
      value: String(s.minutes), type: "number",
      hint: t("creator.minutesHint") })}
    ${fieldCheck("c-evaluation", t("creator.evaluation"), s.evaluation)}
    ${fieldCheck("c-groupname", t("creator.groupName"), s.groupName)}
    ${fieldText({ id: "c-support", label: t("creator.support"),
      value: s.support, rows: 4, max: 1000,
      hint: t("creator.supportHint") })}
    <p class="field-hint">${t("creator.laterRounds")}</p>
  </section>`;
}
