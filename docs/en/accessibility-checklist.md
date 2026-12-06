# Accessibility checklist

> 🌐 **English** · [Deutsch](../de/barrierefreiheit-checkliste.md)

Use this list for every new feature. Target: WCAG 2.2, level AA.

## Keyboard

- [ ] Everything works with Tab, Shift+Tab, Enter, Space and arrow keys.
- [ ] The focus ring is visible in day and night look (2.4.7, 2.4.11).
- [ ] Focus order follows the visual order (2.4.3).
- [ ] After a page change, focus goes to the title.
- [ ] Dragging always has a button or key alternative (2.5.7).

## Screen readers

- [ ] Buttons are `<button>`, links are `<a href>`.
- [ ] Every control has a name (visible text or `aria-label`).
- [ ] Decoration is `aria-hidden="true"`.
- [ ] State is announced (`aria-pressed`, `aria-expanded`, live region).
- [ ] `lang` is correct on `<html>` and on text in another language.

## Seeing

- [ ] Text contrast ≥ 4.5:1, large text and icons ≥ 3:1 (1.4.3, 1.4.11).
- [ ] Information is never shown by colour alone (1.4.1).
- [ ] Works at 200 % zoom and 320 px width (1.4.4, 1.4.10).

## Time and motion

- [ ] Moving decoration can be paused (2.2.2).
- [ ] `prefers-reduced-motion` starts paused.
- [ ] Timers can be extended or switched off (2.2.1).
- [ ] Nothing flashes more than 3 times per second (2.3.1).

## Touch

- [ ] Targets are at least 24 × 24 px, ideally 44 × 44 px (2.5.8).

## Language

- [ ] Plain language, short sentences, one idea per sentence.
- [ ] Error messages say what to do next (3.3.1, 3.3.3).
