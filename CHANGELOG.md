# Changelog

All notable changes are listed here. Newest first.

## 0.2.0 – round 2: creator and play screen

- Creator in six steps: method, role card, four character cards,
  settings, AI connection, share and test. Saved automatically, only on
  this device.
- Ready-made card sets for the three methods (`content/<lang>/presets/`),
  with the role card Taari.
- Export and import as `.json`, and a setup link (packed after `#`, never
  sent to a server). The API key is never part of a setup.
- "Try it now": background (meadow, sky, night, lavender, plain, own
  picture) and card colours, changes show at once.
- Play screen: groups tap their character card; the card page shows the
  role card and the bot instruction with a copy button.
- "Delete everything on this device" for shared workshop devices.
- Page "Which AI?" (was the creator preview).
- jellyqda jellyfish in the header (static, glows at night); the
  day/night button is a cat that is awake by day and asleep at night;
  the meadow is no longer cut off.
- The character is called Taari; texts are CC BY 4.0.

## 0.1.1 – round 1, polish

- Logo: the "h" is a little cat, its tail forms the arch; shape and
  colours from the jellyqda jellyfish. Also used as favicon.
- Header: no hard line any more, the sky fades softly into the page.
- Footer: new rolling-hills meadow (own SVG) with bushes, tufts and
  spots, as a day and a night version.

## 0.1.0 – round 1 (December 2026)

- Project skeleton: plain HTML, SCSS → CSS, ES modules (one function per
  file), Python tools.
- English and German interface; all texts as Markdown in `content/`.
- Day and night look: drifting clouds and a jellyfish by day; stars, moon,
  sleeping and cuddling cats and a glowing jellyfish link to jellyqda by
  night. All animations can be paused.
- Meadow cats in the footer that do little tricks when pressed.
- Three ready-made methods, reviewed and corrected (see
  `docs/en/method-review.md`): Speed dating with chatbots, The
  queer-sensitive AI, Build the perfect queer AI.
- Pages: about, privacy, accessibility, credits, creator preview with
  privacy-friendly AI recommendations.
- Checks: line length, translations.
