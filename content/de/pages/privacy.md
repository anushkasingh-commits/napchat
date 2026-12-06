---
title: Datenschutz
---

# Datenschutz

**Kurz gesagt: napchat läuft in deinem Browser und trackt nichts.** Keine Cookies, keine Statistik-Tools, keine Werbung, keine externen Schriften oder Skripte.

Das rechtlich verbindliche Impressum und die Datenschutzerklärung für alle Projekte der jellyqda-Familie stehen auf der [jellyqda-Website](https://thedivingshellyfish.github.io/jellyqda/de/impressum/). Diese Seite erklärt, was napchat selbst tut.

## Was napchat speichert – nur auf deinem Gerät

napchat nutzt den lokalen Speicher des Browsers (`localStorage`) für wenige Einstellungen. Sie verlassen dein Gerät nie.

| Schlüssel | Was es ist | Wozu |
| --- | --- | --- |
| `napchat.lang` | deine Sprache (en / de) | damit die Seite beim nächsten Mal deine Sprache spricht |
| `napchat.theme` | Tag- oder Nacht-Look | damit der Look so bleibt, wie du ihn gewählt hast |
| `napchat.motion` | Animationen an oder pausiert | damit pausierte Animationen pausiert bleiben |

Du kannst diese Einträge jederzeit in den Browser-Einstellungen löschen (Website-Daten). In einer späteren Runde bekommt napchat außerdem einen Knopf **„Alles löschen“** – wichtig für geteilte Workshop-Geräte.

Diese Einträge sind für Funktionen, die du selbst wählst, unbedingt nötig. Dafür braucht es kein Einwilligungs-Banner, und niemand kann dich damit verfolgen.

## Hosting

napchat liegt auf **GitHub Pages**. Wenn du die Seite öffnest, bekommt GitHub technische Daten wie deine IP-Adresse – wie bei jeder Website. napchat hat auf diese Daten keinen Zugriff. Details: [Datenschutzerklärung von GitHub](https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement).

**Noch privater:** Du kannst napchat als lokale Kopie ganz ohne Internet nutzen (`python3 tools/serve.py`, siehe README).

## Chatten mit einer KI (kommt in Runde 2)

Sobald der Chat fertig ist, wird wichtig: **Was im Chat getippt wird, geht an die KI, die du auswählst.**

- Mit einem **lokalen Modell** (z. B. Ollama auf dem Workshop-Laptop) bleibt der Chat im Raum.
- Mit einem **Online-Anbieter** (z. B. Mistral AI) geht der Chat an diese Firma. Es gilt deren Datenschutzerklärung.
- Der **API-Schlüssel** kommt nie in exportierte Dateien.

Der Creator wird datenschutzfreundliche Möglichkeiten empfehlen, von stark bis schwach. In allen Methoden chatten alle als fiktive Figur – **bitte nie echte persönliche Daten eintippen.**
