import { parseFrontMatter } from "../markdown/parseFrontMatter.js";
import { MAX_CARDS } from "./maxCards.js";

/**
 * Read a preset (ready-made setup) from Markdown.
 *
 * Layout of a preset file (see content/en/presets/):
 * - info block on top: title, method
 * - the first "## " section is the role card,
 *   every further "## " section is a character card (up to 10)
 * - each section starts with "key: value" lines (name, color,
 *   description), then free text; for cards the ```text block is the
 *   bot instruction, for the role card the free text is the card text
 *
 * @param {string} markdown - preset file
 * @returns {object} raw config (validate it before use)
 */
export function parsePreset(markdown) {
  const { meta, body } = parseFrontMatter(markdown);
  const sections = body.split(/^## .*$/m).slice(1).map(readSection);
  const [role = {}, ...cards] = sections;
  return {
    title: meta.title, method: meta.method,
    role: { name: role.name, text: role.text },
    cards: cards.slice(0, MAX_CARDS),
  };
}

/**
 * Read one section: key lines, free text and the code block.
 *
 * @param {string} text - section without its heading
 * @returns {object} { name, color, description, prompt, text }
 */
function readSection(text) {
  const out = {};
  const lines = text.trim().split("\n");
  while (lines.length && /^[a-z]+: /.test(lines[0])) {
    const [, key, value] = lines.shift().match(/^([a-z]+): (.*)$/);
    out[key] = value.trim();
  }
  const rest = lines.join("\n");
  const fence = rest.match(/```text\n([\s\S]*?)\n```/);
  out.prompt = fence ? fence[1] : "";
  out.text = rest.replace(/```text\n[\s\S]*?\n```/, "").trim();
  return out;
}
