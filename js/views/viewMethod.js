import { t } from "../i18n/t.js";
import { state } from "../app/state.js";
import { METHODS } from "../app/methods.js";
import { loadMarkdown } from "../markdown/loadMarkdown.js";
import { metaChips } from "./metaChips.js";
import { tocNav } from "./tocNav.js";
import { fallbackNote } from "./fallbackNote.js";
import { viewNotFound } from "./viewNotFound.js";

/**
 * Show one ready-made method: info chips, contents, full text and
 * buttons to download (Markdown) or print it.
 *
 * @param {string} id - method id from METHODS
 * @returns {Promise<{title: string, html: string}>}
 */
export async function viewMethod(id) {
  if (!METHODS.includes(id)) return viewNotFound();
  const file = await loadMarkdown(`methods/${id}`);
  if (!file) return viewNotFound();
  const lang = file.fallback ? "en" : state.lang;
  const source = `content/${lang}/methods/${id}.md`;
  const html = `
    <p class="crumb"><a href="#/methods">← ${t("content.back")}</a></p>
    ${fallbackNote(file.fallback)}
    <div class="method-layout">
      <aside class="method-side">
        ${metaChips(file.meta)}
        ${tocNav(`#/method/${id}`, file.headings)}
        <p class="side-actions">
          <a class="button button--small" href="${source}"
            download="${id}-${lang}.md">${t("content.download")}</a>
          <button type="button" class="button button--small
            button--ghost" data-action="print">${t("content.print")}
          </button>
        </p>
      </aside>
      <article class="prose" ${file.fallback ? 'lang="en"' : ""}>
        ${file.html}
      </article>
    </div>`;
  return { title: file.meta.title || id, html };
}
