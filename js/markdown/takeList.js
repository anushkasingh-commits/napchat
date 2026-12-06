import { renderInline } from "./renderInline.js";

/**
 * Read a list (bullets "- " or numbers "1. "), with one sub-level.
 *
 * "- [ ] text" becomes a checkbox symbol for printable checklists.
 *
 * @param {string[]} lines - all lines
 * @param {number} start - first list line
 * @returns {{html: string, next: number}}
 */
export function takeList(lines, start) {
  const ordered = /^\s*\d+\.\s/.test(lines[start]);
  const items = [];
  let i = start;
  while (i < lines.length && /^\s*([-*]|\d+\.)\s/.test(lines[i])) {
    const indent = lines[i].match(/^\s*/)[0].length;
    const text = lines[i].replace(/^\s*([-*]|\d+\.)\s+/, "");
    if (indent >= 2 && items.length) {
      items[items.length - 1].children.push(text);
    } else {
      items.push({ text, children: [] });
    }
    i += 1;
  }
  const tag = ordered ? "ol" : "ul";
  const html = items.map(renderItem).join("");
  return { html: `<${tag}>${html}</${tag}>`, next: i };
}

/**
 * Render one list item and its sub-items.
 *
 * @param {{text: string, children: string[]}} item
 * @returns {string} HTML of the <li>
 */
function renderItem(item) {
  let text = item.text;
  let cls = "";
  if (/^\[[ xX]\]\s/.test(text)) {
    const done = /^\[[xX]\]/.test(text);
    text = (done ? "☑ " : "☐ ") + text.slice(4);
    cls = ' class="task"';
  }
  const sub = item.children.length
    ? `<ul>${item.children
      .map((c) => `<li>${renderInline(c)}</li>`).join("")}</ul>`
    : "";
  return `<li${cls}>${renderInline(text)}${sub}</li>`;
}
