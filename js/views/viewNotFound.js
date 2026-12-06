import { t } from "../i18n/t.js";
import { drawCat } from "../cat/drawCat.js";

/**
 * Page for unknown addresses: a puzzled cat and a way back home.
 *
 * @returns {{title: string, html: string}}
 */
export function viewNotFound() {
  const html = `<section class="not-found fur-cream">
    <div class="not-found-cat">${drawCat({ mood: "surprised" })}</div>
    <h1 id="page-title" tabindex="-1">${t("notFound.title")}</h1>
    <p>${t("notFound.text")}</p>
    <p><a class="button" href="#/">${t("notFound.home")}</a></p>
  </section>`;
  return { title: t("notFound.title"), html };
}
