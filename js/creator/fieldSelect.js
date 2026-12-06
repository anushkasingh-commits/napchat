import { escapeHtml } from "../markdown/escapeHtml.js";

/**
 * A labelled drop-down list.
 *
 * @param {string} id - id and name
 * @param {string} label - visible label
 * @param {{value: string, label: string}[]} options - choices
 * @param {string} value - selected value
 * @returns {string} HTML
 */
export function fieldSelect(id, label, options, value) {
  const items = options.map((o) =>
    `<option value="${escapeHtml(o.value)}"` +
    `${o.value === value ? " selected" : ""}>${escapeHtml(o.label)}` +
    `</option>`).join("");
  return `<div class="field"><label for="${id}">${label}</label>` +
    `<select id="${id}" name="${id}">${items}</select></div>`;
}
