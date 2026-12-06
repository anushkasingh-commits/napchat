/**
 * Shared app state.
 *
 * One small object that every module can read. It only lives in memory:
 * nothing here is sent anywhere. Saved choices (language, theme, motion)
 * are written to localStorage by their own modules.
 */
export const state = {
  /** Current language code, e.g. "en" or "de". */
  lang: "en",
  /** UI texts of the current language: { key: text }. */
  strings: {},
  /** English UI texts, used when a key is missing in another language. */
  fallback: {},
  /** The current workshop setup (see config/makeEmptyConfig.js). */
  config: null,
};
