import { t } from "../i18n/t.js";
import { FURS, EYES, NOSES, PATTERNS, MOODS } from "./avatarParts.js";
import { fieldSwatches } from "../creator/fieldSwatches.js";
import { fieldRadios } from "../creator/fieldRadios.js";

/**
 * The choices of the avatar builder: fur, eyes, nose, pattern, face.
 *
 * @param {object} avatar - current avatar
 * @returns {string} HTML of the form
 */
export function studioForm(avatar) {
  const sw = (list, group) => list.map((x) => ({ id: x.id,
    value: x.fur || x.value, label: t(`avatar.${group}.${x.id}`) }));
  const radios = (list, group) => list.map((id) =>
    ({ value: id, label: t(`avatar.${group}.${id}`) }));
  return `<form id="studio-form" class="studio-form">
    ${fieldSwatches("av-fur", t("avatar.furTitle"), sw(FURS, "fur"),
      avatar.fur)}
    ${fieldRadios("av-pattern", t("avatar.patternTitle"),
      radios(PATTERNS, "pattern"), avatar.pattern)}
    ${fieldSwatches("av-eyes", t("avatar.eyesTitle"), sw(EYES, "eyes"),
      avatar.eyes)}
    ${fieldSwatches("av-nose", t("avatar.noseTitle"), sw(NOSES, "nose"),
      avatar.nose)}
    ${fieldRadios("av-mood", t("avatar.moodTitle"),
      radios(MOODS, "mood"), avatar.mood)}
  </form>`;
}
