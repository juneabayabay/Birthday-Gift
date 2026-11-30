# SPEC — Birthday Film

The live page is the tap-through gift started from `src/main.ts`. Edit words and photo paths in `src/content/gift.ts`. The film described below is not the current page.

A private, phone-first birthday film for a partner. She opens one link, taps once, and watches. Photos assemble from code, then resolve into the real photographs. One instrumental plays underneath. The site is a static Vite build hosted on Vercel. It has no server and no database.

Sample lines in this document are placeholders. The maker replaces them in `src/config/site.config.ts` before the link is shared. Agents must not invent her name, the memories, the captions, or the letter.

## Open inputs

The film can be scaffolded before these exist. The shared link waits until they are filled in.

| Input | Where it goes | Notes |
| --- | --- | --- |
| Her name | `site.partnerName` | Shown on the start gate and available to the opening line |
| Birthday line | `site.birthdayLine` | One short line under her name on the gate |
| Opening lines | `site.openingLines` | Two or three short sentences, spoken in his voice |
| Photos | `public/images/` | 4–7 images. See the asset contract |
| Captions | `scenes[].caption` | One line per photo. Specific, plain, short |
| Instrumental | `public/audio/` | One track. See the asset contract |
| Closing letter | `site.closingLetter` | Three to five short lines, then a birthday wish |
| Reference stills | Shared with the maker | Used only to judge palette and pacing. They are not a scene |

Placeholder copy, marked so it is obvious in config:

- Partner name: `REPLACE_WITH_HER_NAME`
- Birthday line: `Happy birthday`
- Opening: `I made you something.` / `Every one of these is a day I still feel.`
- Caption: `REPLACE_WITH_A_LINE_ABOUT_THIS_PHOTO`
- Closing: `Happy birthday.` / `I love you.` / `REPLACE_WITH_HIS_LETTER`

## Chosen assets

- Scene 1 is `public/images/01.png`, the night selfie of the two of them. It is the first picture she sees.
- The maker chose Andrew Poil’s “[1 HOUR] HAPPY BIRTHDAY” relaxing piano, https://youtu.be/C7xYjdvxeas. That file stays on YouTube. Agents must not download it, scrape it, or hide a YouTube player to use it as a soundtrack. Music plays only from `public/audio/theme.mp3` when the maker adds a file they have the right to use. Until that file is there, the film is silent and the picture still plays.

## Epics

Implement in this order. Each epic lists what is in scope and what must wait.

### Epic 1 — Shell

A Vite + TypeScript page that loads, shows the configured background and type, and is safe to open on a phone. Nothing plays.

User stories:

- As the maker, I open the page on a phone-sized viewport and see a calm, full-screen ground in the configured colors.
- As the maker, I change a color, a font, or a path in `src/config/site.config.ts` and the page follows that change.
- As a stranger with a search engine, I do not get this URL as a result. The page sends `noindex`.

In scope: Vite app, HTML shell, viewport, theme tokens rendered on the page, `noindex` meta tag, empty centered stage.

Out of scope: the Play button, photos, canvas assembly, audio, scene timing, the letter, Vercel project files.

### Epic 2 — Start gate

The first screen she sees. It is still until she taps.

User stories:

- As his partner, I open the link and immediately see my name and a birthday line, with one clear Play control.
- As his partner, I tap once and the page is allowed to play sound. The film does not start before that tap.
- As his partner, I can read the screen and hit the control with a thumb. The control is large, and the type is large.

In scope: her name, the birthday line, one Play button, the single gesture that unlocks audio. After the tap, the gate leaves and a blank stage remains for the next epic. The soundtrack file is not required yet. The tap only resumes an audio context.

Out of scope: photos, code assembly, the instrumental file, captions, the opening lines, the letter, replay.

### Epic 3 — One memory

One photograph builds itself out of code, then becomes the real picture. This epic proves the effect. It does not sequence a film.

User stories:

- As his partner, I watch the photo print as a colored terminal portrait, the way a picture looks when it is drawn with characters, and then I see the actual photo, sharp and whole.
- As his partner, I read one caption with that photo.
- As the maker, a missing or broken image shows a soft color card and the caption, and the page stays up.

In scope: one scene from config, canvas code-assembly, crossfade into the real image element, one caption, reduced-motion cut straight to the photo, image fallback card.

Out of scope: a list of memories, opening lines, closing letter, crossfades between memories, music, replay, deploy.

### Epic 4 — Soundtrack

One instrumental, tied to the tap from Epic 2.

User stories:

- As his partner, I hear the music begin when I tap Play, and it stays under the picture.
- As his partner, the music fades at the end of the piece I am watching and does not loop harshly over the last frame.
- As the maker, a missing, blocked, or undecodable audio file leaves the page silent and still moving.

In scope: load the configured track after the Play tap, play it at the configured volume, fade it out over the configured duration, silent fallback.

Out of scope: multiple tracks, lyrics, a visualizer, per-scene music changes, the memory sequence.

### Epic 5 — Timeline

The full film. Opening, every memory, closing letter, replay.

User stories:

- As his partner, after I tap Play I can watch the whole piece without another decision until it ends.
- As his partner, each memory assembles, holds, and gives way to the next. A short line of his sits with each photo.
- As his partner, the film ends on a letter I can read for as long as I want, and I can play it again.
- As the maker, I reorder photos, edit captions, and change durations only in config.

In scope: opening card, the `scenes` array in order, per-scene durations, exit crossfade, closing letter, replay control that restarts the timeline and the track from the beginning. The audio context from the first tap stays unlocked.

Out of scope: new visual effects, a menu, sharing buttons, accounts, deploy config.

### Epic 6 — Deploy

The film is a public URL that search engines are told to skip. She receives the link in a message.

User stories:

- As the maker, I deploy the Vite build to Vercel and open it on a phone over the real URL.
- As the maker, the response headers and the HTML both say `noindex`.
- As his partner, photos and music load from that URL the same way they do locally.

In scope: Vercel static hosting, `X-Robots-Tag: noindex` header, asset caching notes, a short deploy note in the README only if Epic 6 is the active epic.

Out of scope: a custom domain (optional later), a password wall, analytics, a backend.

## Functional design

### What she sees

1. **Gate.** Near-black full screen. Her name in the serif, large. The birthday line under it, smaller. One button: the configured play label (default `Play`). No photo. No music.
2. **Opening.** The gate leaves. Music begins. Two or three short lines, one after another, in the serif. No photo. This card uses `motion.openingHoldMs`.
3. **Memory.** For each scene: the photograph prints top to bottom inside a terminal window for `assembleMs`. Each character takes its color from the picture. The real photograph then replaces that portrait and is fully visible by the end of the phase. The caption fades in, the frame holds for `holdMs`, then the frame exits over `exitMs` into the next scene.
4. **Closing.** The last photo exits. The letter remains: a few short lines, a birthday wish, and the words he actually wrote. A quiet replay control sits at the bottom. The music fades across `audio.fadeOutMs`. The letter stays until she leaves or taps replay.
5. **Replay.** The timeline and the track start again from the opening. She does not pass through the gate a second time.

She never sees a loading spinner as the main event, a progress bar, confetti, a share sheet, or a login.

### Pacing targets

These numbers are the values the config file ships with. Runtime code reads them from config.

| Token | Target |
| --- | --- |
| `motion.assembleMs` | 3200 |
| `motion.holdMs` | 4000 |
| `motion.exitMs` | 800 |
| `motion.openingHoldMs` | 4000 |
| `audio.fadeOutMs` | 1800 |
| Scene count | 4–7 |
| Total length | about 45–70 seconds plus the letter, which waits |

Assembly eases in. It does not bounce, shake, or overshoot. The code pieces are the making of the picture. The held frame is the photograph, unobstructed, including her face.

### Visual direction

Until reference stills arrive, the theme tokens are:

| Token | Value | Use |
| --- | --- | --- |
| `theme.background` | `#0e0c0b` | Page ground, matched to the night photo |
| `theme.text` | `#f4efe8` | Name, captions, letter |
| `theme.accent` | `#d7a56a` | Play and replay, taken from the warm lights in the photo |
| `theme.muted` | `#b7ab9f` | Secondary line on the gate |
| `theme.fallbackCard` | `#2c261f` | Stand-in when a photo fails |
| `theme.fontSerif` | `Georgia, "Iowan Old Style", "Palatino Linotype", serif` | Name, captions, letter |
| `theme.fontMono` | `"Courier New", ui-monospace, monospace` | Code pieces only |

The photo frame is centered, inset from the screen edges, and sized for a 390px-wide phone first. Captions sit beneath the frame, one or two lines, left-aligned with the frame. Landscape still shows the same stack. Type stays large enough to read at arm's length.

`prefers-reduced-motion: reduce` skips assembly and cuts straight to the photograph. The caption, the letter, and the music stay.

### What the maker edits without code

- Her name, every line of copy, and the play / replay labels
- Scene order, image paths, and captions
- Durations, colors, fonts, glyph set, volume, and the audio path

Adding an eighth photo means adding one object to `scenes`. It does not mean a new component.

## Technical design

### Stack

- Vite, TypeScript, vanilla DOM and one Canvas for the code assembly
- Static files only. Vercel serves the Vite build
- No React. No router. No database. No accounts. No analytics

There is no persisted data. The only model is the config module.

### Architecture

A linear scene sequencer. One ordered timeline. One active scene. Each scene moves through three phases: `assemble`, `hold`, `exit`.

```
site.config.ts
    → sequencer clock (starts on Play)
        → active scene + phase
            → code-assembly canvas
            → photograph element
            → caption / letter
    Play tap
        → audio context unlock
        → soundtrack
```

The clock owns time. Renderers read the active scene and the phase. They do not start their own timers for sequencing. The opening card and the closing letter are scenes in the same timeline, with no image, so the clock has one path.

### Config shape

All of these live in `src/config/site.config.ts`. Feature code imports from that module. Feature code does not restate the values.

```ts
type Scene = {
  id: string;
  image: string;       // public path, e.g. "/images/01.png"
  caption: string;
  alt?: string;
  assembleMs?: number; // falls back to motion.assembleMs
  holdMs?: number;
  exitMs?: number;
};

type SiteConfig = {
  site: {
    partnerName: string;
    birthdayLine: string;
    openingLines: string[];
    closingLetter: string[];
    playLabel: string;
    replayLabel: string;
  };
  theme: {
    background: string;
    text: string;
    accent: string;
    muted: string;
    fallbackCard: string;
    fontSerif: string;
    fontMono: string;
    frameMaxWidthPx: number;
    frameMaxHeightVh: number;
    frameAspect: number; // width / height, default 4 / 5
    pagePaddingPx: number;
    captionSizePx: number;
    nameSizePx: number;
    playSizePx: number;
    playMinHeightPx: number;
    playPadXPx: number;
    playPadYPx: number;
    playRadiusPx: number;
    playBorderPx: number;
    captionGapPx: number;
    gateGapPx: number;
    nameLetterSpacing: string;
    terminal: string;
    terminalBorder: string;
    terminalRadiusPx: number;
    terminalBarPx: number;
    dotSizePx: number;
    dotGapPx: number;
    dotClose: string;
    dotMin: string;
    dotZoom: string;
  };
  motion: {
    assembleMs: number;
    holdMs: number;
    exitMs: number;
    openingHoldMs: number;
    gateFadeMs: number;
    easing: string;
  };
  assembly: {
    glyphSet: string;
    fontSizePx: number;
    columnCount: number;
    rowCount: number;
    glyphColor: string;
    minLuminance: number;
    colorGamma: number;
    scatterPx: number;
    staggerPortion: number;
    rowFadePortion: number;
    photoRevealStart: number;
    glyphFadeStart: number;
    maxDevicePixelRatio: number;
  };
  audio: {
    src: string;        // "/audio/theme.mp3"
    volume: number;     // 0–1
    fadeOutMs: number;
  };
  scenes: Scene[];
};
```

`assembly.glyphSet` is a ramp from empty to solid, for example `" .:-=+*#%"`. Darker pixels pick earlier characters. Each drawn character is filled with the color of the pixel it stands for, so the terminal portrait is recognizable before the photograph replaces it. Rows print from top to bottom. The image element is the thing she looks at in the hold phase. The canvas is gone, or fully transparent, by the end of `assemble`.

### Asset contract

| Asset | Path | Format | Budget |
| --- | --- | --- | --- |
| Photographs | `public/images/` | JPEG, WebP, or PNG | About 1600px on the long edge. A few hundred KB each |
| Instrumental | `public/audio/theme.mp3` | MP3 | One track. Prefer under 4 MB |
| Config paths | `scenes[].image`, `audio.src` | Root-relative public paths | The path in config matches the file on disk |

Photos are displayed in full. `object-fit: cover` may crop edges to fit the frame. It must not crop so tightly that a face is lost. The frame aspect is set in config (`theme.frameAspect`), default `4 / 5`, which suits a phone.

### Browser audio

Browsers block sound that starts on load. The Play control is the unlock.

- The tap creates or resumes the audio context and starts the track.
- The track does not start on `load`, on scroll, or on a timer.
- Replay restarts the same element from the beginning. It does not ask for a second unlock.
- iOS needs a user gesture and an inline-friendly audio element. The film does not depend on hover.

### Fallbacks

Every asset load sits in try/catch, or in a load promise that handles rejection.

| Failure | What she still gets |
| --- | --- |
| Image 404, decode error, or throw | A rectangle filled with `theme.fallbackCard`, the caption, and the timeline moving on |
| Audio 404, decode error, or autoplay rejection | Silence. The film still plays |
| Empty `scenes` array | Opening and closing only. The page does not throw |
| `prefers-reduced-motion: reduce` | Photograph appears at the start of the scene. No glyph animation |

A fallback is a finished frame, not an error string and not a blank page.

### Deploy

Vercel, static, Hobby plan. Vite `build` output is the deployed folder. No server function.

The page is unlisted:

- HTML: `<meta name="robots" content="noindex, nofollow">`
- Header on every response: `X-Robots-Tag: noindex`

She gets the URL in a message. The site is not meant to be found by search. A custom domain can wait. Netlify or Cloudflare Pages can host the same build. Vercel is the chosen host.

Asset headers can cache images and audio. HTML stays revalidated so a new letter is not stuck behind an old page.

### Directory map

```
docs/SPEC.md
docs/AGENTS.md
public/images/
public/audio/
src/main.ts
src/config/site.config.ts
src/film/            sequencer and timeline
src/effects/code-assembly.ts
src/audio/soundtrack.ts
src/ui/              start gate, captions, closing letter
```

Epic 1 creates the shell and the config module. Later epics add the folders they own. An epic does not add folders for a later epic.
