# Architecture

> 🌐 **English** · [Deutsch](../de/architektur.md)

napchat is **one HTML page** with plain JavaScript modules. No framework,
no bundler, no server code. This keeps it simple to read, to host on
GitHub Pages and to run offline.

## The big picture

```text
index.html ── loads css/main.css and js/app/main.js
   │
   ├── js/app/main.js        start: texts → look → decoration → page
   ├── js/i18n/              languages: load ui.md, translate, switch
   ├── js/router/            the part after "#" decides the page
   ├── js/views/             each page is one function returning HTML
   ├── js/markdown/          small, safe Markdown renderer
   ├── js/scene/             sky (clouds, stars, jellyfish), meadow
   ├── js/cat/               cat drawings as SVG, in parts
   ├── js/theme/             day/night, pause animations
   └── js/util/              tiny helpers (storage, fetch, announce)
```

## Rules in the code

- **One function per file.** The file name is the function name.
  Lists of settings (e.g. `app/methods.js`) are also one file each.
- **Max. 80 characters per line**, checked by `tools/check_lines.py`.
- **Every file starts with a comment** in plain language.

## Pages and addresses

| Address | Shows | Function |
| --- | --- | --- |
| `#/` | start page | `views/viewHome.js` |
| `#/methods` | start page, jumps to methods | `views/viewHome.js` |
| `#/method/<id>` | one method | `views/viewMethod.js` |
| `#/method/<id>/<section>` | … and jumps to a section | |
| `#/page/<id>` | a text page | `views/viewPage.js` |
| `#/creator` | the creator | `creator/viewCreator.js` |
| `#/try` | play screen with look panel | `play/viewPlay.js` |
| `#/play` | play screen for groups | `play/viewPlay.js` |
| `#/play/<n>` | one character card (0–3) | `play/viewCard.js` |
| `#/load/<setup>` | load a shared setup | `play/viewLoad.js` |

Pages with forms or buttons return a `bind` function;
`router/renderRoute.js` calls it once the page is on screen.

Only ids listed in `app/methods.js` and `app/pages.js` can be loaded.

## Texts

- **UI texts:** `content/<lang>/ui.md`, one line `- key: text` each.
  `t("key")` returns the text in the current language, falling back to
  English, then to the key.
- **Long texts:** `content/<lang>/methods/*.md` and `pages/*.md`, with a
  small info block ("front matter") at the top.
- A missing translation shows the English text with a short note.

## Safety of the Markdown renderer

All text is HTML-escaped first. Only a small set of formats becomes HTML
(headings, lists, tables, quotes, code, bold, italic, links). Links with
other schemes than http, https and mailto (e.g. `javascript:`) become
`#`. This matters because setups can be imported.

## Decoration and accessibility

- Sky and meadow are drawn by JavaScript. Pure decoration is
  `aria-hidden`; the clickable cats are real buttons with names.
- Day and night versions both exist in the page; CSS hides the one that
  doesn't fit (`.day-only`, `.night-only`). Hidden things can't be
  focused.
- `.motion-paused` on `<html>` stops all animations.

## Styles

`scss/main.scss` imports small partials (`_tokens`, `_header`, …).
`tools/build_css.py` builds `css/main.css`, which is committed so the
page runs without a build. All colours are CSS variables in
`_tokens.scss`, with a dark set for `[data-theme="dark"]`.

## Storage

Only `localStorage`, keys prefixed with `napchat.` (see the privacy
page). Helpers: `util/storageGet.js`, `util/storageSet.js`.

## Setup (config)

A setup is one JSON object (`config/makeEmptyConfig.js`, schema
version `napchat: 1`). Everything that comes in – file, link, preset –
goes through `config/validateConfig.js`: only known fields, cut to a
maximum length, colours and backgrounds from fixed lists, pictures only
as checked `data:image/…` URLs, addresses only http/https. The API key
is never part of a setup. Presets are Markdown files in
`content/<lang>/presets/`, read by `config/parsePreset.js`.

## Next rounds (plan)

- QR code for the setup link.
- `js/avatar/` – builder using `js/cat/` parts, drag + keyboard.
- `js/chat/` – one connector for the OpenAI-compatible format (local and
  EU providers), copy & paste mode, emotions from a mood tag.
- `js/report/` – evaluation and print layout for A4 PDF.
- `tools/proxy.py` – optional local proxy that keeps the API key.
