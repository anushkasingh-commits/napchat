# Checkliste Barrierefreiheit

> 🌐 [English](../en/accessibility-checklist.md) · **Deutsch**

Diese Liste für jede neue Funktion nutzen. Ziel: WCAG 2.2, Stufe AA.

## Tastatur

- [ ] Alles funktioniert mit Tab, Umschalt+Tab, Enter, Leertaste und
  Pfeiltasten.
- [ ] Der Fokusrahmen ist im Tag- und Nacht-Look sichtbar (2.4.7, 2.4.11).
- [ ] Die Fokus-Reihenfolge folgt der sichtbaren Reihenfolge (2.4.3).
- [ ] Nach einem Seitenwechsel springt der Fokus zum Titel.
- [ ] Zum Ziehen gibt es immer eine Alternative per Knopf oder Taste
  (2.5.7).

## Screenreader

- [ ] Knöpfe sind `<button>`, Links sind `<a href>`.
- [ ] Jedes Bedienelement hat einen Namen (sichtbarer Text oder
  `aria-label`).
- [ ] Deko ist `aria-hidden="true"`.
- [ ] Zustände werden angesagt (`aria-pressed`, `aria-expanded`,
  Live-Region).
- [ ] `lang` stimmt am `<html>` und bei Text in einer anderen Sprache.

## Sehen

- [ ] Textkontrast ≥ 4,5:1, große Schrift und Symbole ≥ 3:1
  (1.4.3, 1.4.11).
- [ ] Informationen nie nur über Farbe (1.4.1).
- [ ] Funktioniert bei 200 % Zoom und 320 px Breite (1.4.4, 1.4.10).

## Zeit und Bewegung

- [ ] Bewegte Deko lässt sich pausieren (2.2.2).
- [ ] `prefers-reduced-motion` startet pausiert.
- [ ] Timer lassen sich verlängern oder abschalten (2.2.1).
- [ ] Nichts blinkt öfter als dreimal pro Sekunde (2.3.1).

## Touch

- [ ] Ziele mindestens 24 × 24 px, besser 44 × 44 px (2.5.8).

## Sprache

- [ ] Einfache Sprache, kurze Sätze, ein Gedanke pro Satz.
- [ ] Fehlermeldungen sagen, was als Nächstes zu tun ist (3.3.1, 3.3.3).
