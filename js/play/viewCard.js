import { t } from "../i18n/t.js";
import { escapeHtml } from "../markdown/escapeHtml.js";
import { renderMarkdown } from "../markdown/renderMarkdown.js";
import { loadConfig } from "../config/loadConfig.js";
import { buildSystemPrompt } from "../config/buildSystemPrompt.js";
import { AI_PRESETS } from "../config/aiPresets.js";
import { drawCat } from "../cat/drawCat.js";
import { cardColor } from "./cardColor.js";
import { cardFur } from "./cardFur.js";
import { noConfig } from "./noConfig.js";
import { bindCopy } from "./bindCopy.js";
import { viewNotFound } from "../views/viewNotFound.js";

/**
 * One character card, after a group tapped it: role card, character
 * card and how to start the chat.
 * Round 2: copy & paste. Avatar and built-in chat follow in round 3.
 *
 * @param {string} id - card position, "0" = first card
 * @returns {{title: string, html: string, bind?: Function}}
 */
export function viewCard(id) {
  const config = loadConfig();
  if (!config) return noConfig();
  const i = Number(id);
  const card = config.cards[i];
  if (!card || !/^\d{1,2}$/.test(id)) return viewNotFound();
  const name = escapeHtml(card.name || t("play.cardN", { n: String(i + 1) }));
  const mode = AI_PRESETS.find((p) => p.id === config.ai.preset).mode;
  const role = config.role.name ? `<section class="panel role-card">
      <h2>${t("play.roleTitle", { name: escapeHtml(config.role.name) })}
      </h2><div class="prose">${renderMarkdown(config.role.text).html}
      </div></section>` : "";
  const html = `
    <p class="crumb"><a href="#/play">← ${t("play.back")}</a></p>
    <section class="panel card-head" style="--card-bg:${cardColor(
      card.color)}">
      <span class="play-card-cat ${cardFur(i)}">
        ${drawCat({ pose: "wave", mood: "open" })}</span>
      <div><h1 id="page-title" tabindex="-1">${name}</h1>
      <p>${escapeHtml(card.description)}</p></div>
    </section>
    ${role}
    <section class="panel" aria-labelledby="chat-title">
      <h2 id="chat-title">${t("play.chatTitle")}</h2>
      ${mode === "copy" ? "" : `<p class="note">${t("play.chatSoon")}</p>`}
      <ol class="steps-list">
        <li>${t("play.copyStep1")}</li>
        <li>${t("play.copyStep2")}</li>
        <li>${t("play.copyStep3", {
          name: escapeHtml(config.role.name || "–") })}</li>
      </ol>
      <button type="button" class="button" data-action="copy-prompt">
        ${t("play.copyPrompt")}</button>
      <details class="prompt-box"><summary>${t("play.showPrompt")}
        </summary><pre tabindex="0"><code>${escapeHtml(
          buildSystemPrompt(card, config))}</code></pre></details>
      <p id="creator-status" class="status" role="status"></p>
    </section>`;
  return { title: name, html, bind: () => bindCopy(card, config) };
}
