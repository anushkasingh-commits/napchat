---
title: Barrierefreiheit
---

# Barrierefreiheit

napchat soll **WCAG 2.2, Stufe AA** erfüllen. Barrierefreiheit gehört von Anfang an zu jeder Funktion.

## Was schon eingebaut ist

- **Tastatur:** Alles funktioniert ohne Maus. Als Erstes kommt ein Link „Zum Inhalt springen“. Der Fokusrahmen ist immer gut sichtbar, im Tag- und im Nacht-Look.
- **Screenreader:** klare Bereiche (Kopf, Menü, Inhalt, Fußzeile), die Sprache der Seite ist richtig gesetzt, nach einem Seitenwechsel springt der Fokus zum Titel, und kurze Meldungen (z. B. was eine Wiesen-Katze macht) werden vorgelesen.
- **Kontrast:** Alle Text- und Hintergrundfarben erreichen mindestens 4,5:1, die meisten mehr als 7:1.
- **Bewegung:** Alle dekorativen Animationen lassen sich mit einem Knopf pausieren. Wenn dein System weniger Bewegung wünscht, starten sie pausiert.
- **Schriftgröße:** Die Seite folgt der Schriftgröße deines Browsers und lässt sich auf 200 % und mehr vergrößern.
- **Touch:** Knöpfe sind mindestens 44 × 44 Pixel groß.
- **Tabellen** lassen sich mit der Tastatur seitlich scrollen und tragen den Namen ihres Abschnitts.
- **Einfache Sprache:** Wir versuchen, Dinge einfach und kurz zu erklären.

## Geplant für die nächsten Runden

- Avatare lassen sich mit der Maus **und** mit Pfeiltasten oder Knöpfen bewegen (WCAG 2.5.7).
- Timer lassen sich verlängern oder abschalten (WCAG 2.2.1).
- Der PDF-Export enthält echten Text, damit Screenreader ihn lesen können.
- Tests mit Menschen, die assistive Technik nutzen.

## Bekannte Lücken

- Runde 1 ist mit automatischen Werkzeugen und per Tastatur geprüft, aber noch nicht mit Screenreader-Nutzenden.
- Einige Tabellen in den Methoden sind breit; auf kleinen Bildschirmen scrollen sie seitlich.

## Rückmeldung

Eine Barriere gefunden? Bitte sag uns Bescheid – über ein Issue im [Quellcode-Repository](https://github.com/thedivingshellyfish/napchat/issues) oder den Kontakt im [jellyqda-Impressum](https://thedivingshellyfish.github.io/jellyqda/de/impressum/).
