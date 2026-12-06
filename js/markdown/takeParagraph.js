import { renderInline } from "./renderInline.js";
import { isBlockStart } from "./isBlockStart.js";

/**
 * Read a paragraph: all lines until an empty line or a new block.
 *
 * @param {string[]} lines - all lines
 * @param {number} start - first line of the paragraph
 * @returns {{html: string, next: number}}
 */
export function takeParagraph(lines, start) {
  const parts = [lines[start].trim()];
  let i = start + 1;
  while (
    i < lines.length &&
    lines[i].trim() !== "" &&
    !isBlockStart(lines[i], lines[i + 1])
  ) {
    parts.push(lines[i].trim());
    i += 1;
  }
  return { html: `<p>${renderInline(parts.join(" "))}</p>`, next: i };
}
