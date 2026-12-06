import { renderInline } from "./renderInline.js";
import { slugify } from "./slugify.js";

/**
 * Read a heading ("# Title" ... "###### Small title").
 *
 * Gives it an id (for links and the table of contents) and remembers
 * level-2 headings in ctx.headings.
 *
 * @param {string} line - heading line
 * @param {object} ctx - render context
 * @returns {string} HTML of the heading
 */
export function takeHeading(line, ctx) {
  const level = line.match(/^#+/)[0].length;
  const raw = line.replace(/^#+\s+/, "").trim();
  const html = renderInline(raw);
  let id = slugify(raw) || "section";
  // Make ids unique, e.g. two "Notes" headings → notes, notes-2.
  ctx.ids[id] = (ctx.ids[id] || 0) + 1;
  if (ctx.ids[id] > 1) id += "-" + ctx.ids[id];
  ctx.label = raw.replace(/[*_`]/g, "");
  if (level === 2) ctx.headings.push({ id, html });
  return `<h${level} id="${id}">${html}</h${level}>`;
}
