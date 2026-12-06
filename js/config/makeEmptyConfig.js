import { CARD_COLORS } from "./cardColors.js";

/** Default colours of the four cards. */
const START_COLORS = ["pink", "sky", "mint", "lemon"];

/**
 * A fresh, empty workshop setup.
 *
 * This is the shape of every napchat config (version 1). Exported
 * files and links contain exactly these fields – never an API key.
 *
 * @returns {object} config
 */
export function makeEmptyConfig() {
  return {
    napchat: 1,
    title: "",
    method: "custom",
    role: { name: "Taari", text: "" },
    cards: START_COLORS.map((color) => ({
      name: "", description: "", prompt: "",
      color: CARD_COLORS.find((c) => c.id === color).id,
    })),
    settings: {
      timer: false, minutes: 5, evaluation: true, groupName: false,
      support: "",
    },
    ai: { preset: "copy", baseUrl: "", model: "" },
    look: { background: "meadow", image: "" },
  };
}
