# Reels mit Remotion 🎬

Vertikale Reels (1080×1920, 30 fps) mit arabischem Text (RTL), animierter Typografie, Fortschrittsbalken und optionaler Musik bzw. Hintergrundvideo. Jedes Video ist nur eine JSON-Datei in `data/`.

## Setup

```bash
cd remotion-reels
npm install
```

## Vorschau (Studio im Browser)

```bash
npm run studio
```

## Video rendern

```bash
npx remotion render Reel out/mein-video.mp4 --props=data/sample.json
```

## Neues Video = neue JSON-Datei

```json
{
  "theme": "night",
  "handle": "@mozien",
  "music": "music.mp3",
  "backgroundVideo": "bg.mp4",
  "scenes": [
    { "type": "hook",  "text": "Titel mit *Highlight*", "sub": "Untertitel" },
    { "type": "point", "title": "Punkt eins", "text": "Erklärung", "emoji": "📄" },
    { "type": "quote", "text": "Ein *Zitat*" },
    { "type": "cta",   "text": "Speichern 🔖", "sub": "Folg mir" }
  ]
}
```

| Feld | Bedeutung |
|---|---|
| `theme` | `night`, `sunset` oder `mint` (Farben in `src/theme.ts`) |
| `handle` | Wird unten und im CTA angezeigt |
| `music` / `backgroundVideo` | Optional, Datei in `public/` ablegen |
| `scenes[].seconds` | Optional, Dauer pro Szene (Standard: hook 3s, point 4s, quote 4s, cta 3s) |
| `*Wörter*` | Wörter in Sternchen werden farbig hervorgehoben |

Die Gesamtlänge wird automatisch aus den Szenen berechnet. Punkte werden automatisch nummeriert (١، ٢، ٣ …), außer es ist ein `emoji` gesetzt.

## Struktur

```
src/Root.tsx        Komposition + Längenberechnung
src/Reel.tsx        Szenen-Abfolge, Fortschrittsbalken, Musik
src/Scenes.tsx      hook / point / quote / cta
src/RichText.tsx    Wort-für-Wort-Animation + Highlights
src/Background.tsx  Animierter Verlauf oder Hintergrundvideo
data/*.json         Ein Video pro Datei
```
