---
title: Accessibility
---

# Accessibility

napchat aims to meet **WCAG 2.2, level AA**. Accessibility is part of every feature from the start.

## What is already built in

- **Keyboard:** everything works without a mouse. A "Skip to content" link comes first. The focus ring is always clearly visible, in day and night look.
- **Screen readers:** clear landmarks (header, menu, main, footer), the page language is set correctly, the focus moves to the title after a page change, and short messages (e.g. what a meadow cat does) are announced.
- **Contrast:** all text and background colours reach at least 4.5:1, most of them more than 7:1.
- **Motion:** all decorative animations can be paused with one button. If your system asks for less motion, they start paused.
- **Text size:** the page follows your browser's font size and can be zoomed to 200 % and more.
- **Touch:** buttons are at least 44 × 44 pixels.
- **Tables** can be scrolled sideways with the keyboard and are named after their section.
- **Plain language:** we try to explain things simply and briefly.

## Planned for the next rounds

- Avatars can be moved with the mouse **and** with arrow keys or buttons (WCAG 2.5.7).
- Timers can be extended or switched off (WCAG 2.2.1).
- The PDF export uses real text, so screen readers can read it.
- Tests with people who use assistive technology.

## Known gaps

- Round 1 has been checked with automated tools and keyboard tests, but not yet with screen reader users.
- Some method tables are wide; on small screens they scroll sideways.

## Feedback

Found a barrier? Please tell us – via an issue in the [source code repository](https://github.com/thedivingshellyfish/napchat/issues) or the contact on the [jellyqda imprint](https://thedivingshellyfish.github.io/jellyqda/impressum/).
