# Setlist

A street / hip-hop portfolio where the page is a DJ set. It has a name-tag hero, a turntable that plays my trajectory, a brick wall of project polaroids, draggable skill stickers, a crate of records for what I learned, three singles for stories, and a spray-paint wall to leave a tag on.

The layout, interactions and visual language are recreated from a screen recording of a Spanish-language portfolio. All copy is translated to English and the content is mine.

![Desktop hero](screenshots/desktop-preview.png)

## Run

```sh
npm install
npm run dev          # http://localhost:5173
npm run build        # type-check + production build into dist/
npm run screenshots  # build, then save desktop (1440×900) and phone (390×844) shots to screenshots/
```

Stack: Vite 8.3.5, TypeScript 5.9.3, Playwright 1.64.1 for screenshots. There's no UI framework. The bricks, record art, covers and spray cans are generated in code, the project polaroids are real screenshots (`public/projects/`), and all sound is synthesized with Web Audio.

## Sections

| Original (ES) | Here | What it does |
| --- | --- | --- |
| La previa | The Preview | "HEY YO they call me" name tag, polaroid, LED stat counters, lime marquee tape, paper card + pink note |
| Trayectoria | Trajectory | Turntable spins at 33⅓, the tonearm drops on play, click a track to swap the label and liner notes |
| Portafolio | Portfolio | Taped polaroids on a procedural brick wall, white logo tape marquee |
| Competencias clave | Key skills | Drag stickers anywhere, "Re-stick" springs them back |
| Formación | Education | Pull a record from the crate, Previous / Next through the card |
| Artículos | Stories | Album sleeves with the disc sliding out on hover |
| Contacto | Contact | Graffiti wall: 9 cans, 5 nozzles, size, pressure, drips / anti-drip, undo, clear, PNG export |

Also: sticky stacked sections (each one slides over the last), the "Now playing" pill with scroll progress, active-section nav underline and back-to-top.

## Music

27 tunes, all synthesized live with Web Audio; nothing is sampled or licensed.

Trajectory, Portfolio, Education and Stories are meant to sound nothing like each other, and neither are the discs inside them. Those 23 pieces are in [`src/tunes.ts`](src/tunes.ts), one genre each, and no instrument or drum is used by more than one of them:

| | Background | Discs |
| --- | --- | --- |
| Trajectory | Funk break | Marching band, chiptune, choir, bluegrass, glitch, drum and bass |
| Portfolio | Grime | Minimalist marimbas, theremin waltz, surf guitar |
| Education | Dub reggae | Pipe organ, salsa, acid house, koto and shakuhachi, industrial metal, gamelan, Irish jig |
| Stories | Music box | Tango, cinematic taiko, bhangra |

They're played by a step sequencer in [`src/ui/synth.ts`](src/ui/synth.ts), which explains the pattern notation. The preview, about, skills and contact sections keep the generative lo-fi jazz band in [`src/ui/music.ts`](src/ui/music.ts), written in `src/content.ts` as chord changes plus a tempo, a groove and a lead.

- **Sections:** each section's tune fades in once you settle on it.
- **Turntable:** plays the selected track while it spins and the deck is on screen.
- **Project polaroids:** play on hover or focus.
- **Crate:** a record plays once you pull one, while the crate is on screen.
- **Priority:** a disc plays over its section's tune and hands back to it when you let go.
- **Singles:** play on hover or focus; tap to toggle on touch screens.
- **Now playing:** the pill shows the tune's name.
- **Muting:** sound is off until the speaker button is pressed or a disc is clicked. If you mute on purpose it stays muted.

## Content

All copy is in [`src/content.ts`](src/content.ts). Anything wrapped in `PLACEHOLDER()` renders with a dashed underline. These are still open:

- Lessons for the InteleCorp internship and the application sprint; the NeuralCompress result.
- Links for the three stories. Until a story has an `href`, its card isn't clickable.

## Changes from the original

- WhatsApp buttons became GitHub, and Medium became GitHub.
- The ES/EN switch was dropped because the site is English only.
- The Awwwards "Nominee" side tab was dropped.
- Behance shots and client logos became screenshots of Linea, Recall and TraceHound, plus a wordmark strip of my own places and projects.

## Known gaps

- The display face is Bakbak One, the closest Google Font to the original's chunky rounded headline type. The marker face is Permanent Marker.
- On phones, three of the five hero stickers are hidden to keep the name tag readable, and the now-playing pill collapses to its disc.
