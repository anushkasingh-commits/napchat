import { parseFrontMatter } from "./parseFrontMatter.js";
import { renderBlocks } from "./renderBlocks.js";

/**
 * Render a whole Markdown file.
 *
 * @param {string} markdown - file content
 * @returns {{meta: object, html: string, headings: object[]}}
 *   meta: info block, html: safe HTML, headings: level-2 headings
 */
export function renderMarkdown(markdown) {
  const { meta, body } = parseFrontMatter(markdown);
  const ctx = {
    headings: [], ids: {}, tables: {}, label: meta.title || "",
  };
  const html = renderBlocks(body.split("\n"), ctx);
  return { meta, html, headings: ctx.headings };
}
