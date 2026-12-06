import { t } from "../i18n/t.js";
import { fieldText } from "./fieldText.js";

/**
 * Step 2: the role card – the fictional character everybody chats as.
 *
 * @param {object} config - current setup
 * @returns {string} HTML
 */
export function sectionRole(config) {
  return `<section class="panel" aria-labelledby="c-step2">
    <h2 id="c-step2"><span class="step-nr" aria-hidden="true">2</span>
      ${t("creator.step2")}</h2>
    <p>${t("creator.step2Text")}</p>
    ${fieldText({ id: "c-role-name", label: t("creator.roleName"),
      value: config.role.name, max: 40 })}
    ${fieldText({ id: "c-role-text", label: t("creator.roleText"),
      value: config.role.text, rows: 8, max: 4000,
      hint: t("creator.markdownHint") })}
  </section>`;
}
