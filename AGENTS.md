# AGENTS.md

Statische Website der Kleintierpraxis Versmold (Tierarztpraxis). Eleventy 3, Nunjucks, Markdown, Vanilla-CSS/JS ohne Bundler. ESM (`"type": "module"`).

## Befehle
- pnpm verwenden (Version in `package.json`); maßgeblich ist `pnpm-lock.yaml`. CI: Node 20.
- `pnpm start` (Dev-Server), `pnpm build` (→ `_site/`), `pnpm test` (node:test), `pnpm validate` (Build + a11y-Check)
- Vor Abschluss: `pnpm test && pnpm validate`.

## Struktur
- `pages/*.md`, `posts/*.md`: Inhalte; Layout und Permalink (aus `slug`) kommen aus `pages.json`/`posts.json`
- `index.njk`: Startseite mit Karussell aller Posts mit `published: true` + Inhalt von `pages/willkommen.md`
- `_includes/layouts/`: `base` (Header, Navigation, Footer), `page`, `post`
- `_data/site.json`: Stammdaten; `_data/media.json`: Bildregister
- `assets/`: wird 1:1 kopiert; ein Stylesheet: `assets/css/style.css`

## Fallstricke
- Sidebar-Widgets stehen in `_includes/sidebar-widgets.njk` (eingebunden in `index.njk`, `page.njk`, `post.njk`); Zeiten und Notdienstdaten in `_data/site.json`.
- `phoneHours` sind Telefonzeiten zur Terminvergabe, keine Sprechzeiten: nie als Sprech- oder Öffnungszeiten bezeichnen, auch nicht in strukturierten Daten.
- Die 0900-Nummer des Notdienstes nur mit Preisangabe direkt daneben (§ 109 TKG; die Ansage am Telefon genügt nicht).
- Navigation ist in `base.njk` fest verdrahtet: neue Seiten dort eintragen.
- `published: false` blendet Posts nur aus Listen/Karussell aus; die Seite bleibt per URL erreichbar.
- `featured_media` ist eine ID aus `_data/media.json`. Neues Bild: Datei nach `assets/images/`, Eintrag mit neuer ID und deutschem `alt`.
- Eleventy rendert jede `.md` im Repo als öffentliche Seite: interne Dateien in `.eleventyignore` aufnehmen.
- Interne Links root-relativ; in Templates mit `| url` (Preview läuft unter `/praxis/`).

## Monatsbeiträge
- `posts/01-januar.md` … `12-dezember.md`, Zuordnung in `monthly-publication.config.json`; genau einer ist aktiv.
- Eine GitHub Action schaltet `published` am Monatsersten um und committet direkt auf `main`: vor der Arbeit pullen, `published` hier nicht nebenbei ändern. Details: `README.md`.

## Konventionen
- Inhalte auf Deutsch, in der Regel Sie-Form. Medizinische Aussagen, Kontakt- und Notfalldaten nie erfinden.
- Frontmatter wie in bestehenden Dateien; bei Inhaltsänderungen `modified` aktualisieren.
- `excerpt` (Karussell, Meta-Description): kurzer, vollständiger Satz ohne HTML-Entities wie `[&hellip;]`.
- Barrierefreiheit: `ACCESSIBILITY.md` (genau ein `<main>`, nichts Fokussierbares in `aria-hidden`).
- Datenschutz: kein Tracking, keine Cookies. Externe Inhalte erst nach Klick laden (Karte: `.map-consent` + `assets/js/map.js`); neue externe Dienste nur nach Rücksprache und mit Abschnitt in der Datenschutzerklärung.
- `vercel.json` leitet alte WordPress-URLs weiter; bei geänderten Slugs ergänzen.
- Feature-Branch (`feat/…`, `fix/…`) + PR gegen `main`, Conventional Commits. Produktion: Vercel; Branch `preview` → GitHub Pages.
- Größere Änderungen optional per OpenSpec (`openspec/`, Skills in `.github/skills/`).
