---
title: Privacy
---

# Privacy

**In short: napchat runs in your browser and tracks nothing.** No cookies, no analytics, no ads, no external fonts or scripts.

The legally binding imprint and privacy notice for all jellyqda family projects is on the [jellyqda website](https://thedivingshellyfish.github.io/jellyqda/impressum/). This page explains what napchat itself does.

## What napchat saves – only on your device

napchat uses the browser's local storage (`localStorage`) for a few settings. They never leave your device.

| Key | What it is | Why |
| --- | --- | --- |
| `napchat.lang` | your language (en / de) | so the page speaks your language next time |
| `napchat.theme` | day or night look | so the look stays as you chose it |
| `napchat.motion` | animations on or paused | so the animations stay paused if you paused them |

You can delete these entries at any time in your browser settings (site data). In a later round, napchat will also have a **"Delete everything"** button – important for shared workshop devices.

These entries are strictly necessary for functions you choose yourself. No consent banner is needed for them, and nobody can use them to track you.

## Hosting

napchat is hosted on **GitHub Pages**. When you open the page, GitHub receives technical data such as your IP address – as with every website. napchat has no access to this data. Details: [GitHub privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

**Even more private:** you can run napchat from a local copy without any internet connection (`python3 tools/serve.py`, see README).

## Chatting with an AI (coming in round 2)

As soon as the chat is ready, this will matter: **whatever is typed in the chat goes to the AI you choose.**

- With a **local model** (e.g. Ollama on the workshop laptop) the chat stays in the room.
- With an **online provider** (e.g. Mistral AI) the chat goes to that company. Its privacy policy applies.
- The **API key** is never put into exported files.

The creator will recommend privacy-friendly options, from strongest to weakest. In all methods everybody chats as a fictional character – **please never type real personal data.**
