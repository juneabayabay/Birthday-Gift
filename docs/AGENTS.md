# AGENTS — Birthday Film

Rules for every coding agent that implements this project. `CLAUDE.md` and `GEMINI.md`, when they exist, must restate this file or point at it. If those files disagree with this one, this one wins.

Read [SPEC.md](SPEC.md) before writing code. The spec is the scope. This file is how you are allowed to build it.

## App overview

The page she opens is a tap-through birthday gift. She accepts it, picks a penguin, then moves through the pages with Click me. Words and photo paths live in `src/content/gift.ts`. The maker replaces those. The penguins on the page are drawn there until a photo path is set.

The older film (code assembly, soundtrack, sequencer) is still in the repo and is not what `src/main.ts` starts. Do not switch the entry back to the film unless the maker asks.

The page is unlisted. Search engines are told not to index it.

## Tech stack

| Layer | Choice |
| --- | --- |
| App | Vite + TypeScript |
| UI | Vanilla DOM |
| Photo effect | One Canvas in `src/effects/code-assembly.ts` |
| Sound | One audio element, started from the Play tap |
| Host | Vercel, static Hobby plan, serving the Vite build |
| Data | `src/config/site.config.ts` only |

No React. No router. No server. No database. No authentication. No analytics. No comments. No share buttons.

## Architecture

**Linear scene sequencer.**

One ordered timeline. One active scene. Phases are `assemble`, `hold`, and `exit`. The sequencer clock is the only owner of scene time. The canvas, the photo element, the captions, and the soundtrack read the active scene and the phase. They do not run their own sequencing timers.

The opening card and the closing letter are scenes on that same timeline. They have copy and no image.

This is not MVC, not Clean Architecture, and not ECS. Do not introduce controllers, use-cases, entities, or component systems to host a film.

```
src/config/site.config.ts
    → src/film/ sequencer
        → src/effects/code-assembly.ts
        → photograph element
        → src/ui/ captions and letter
Play tap
    → src/audio/soundtrack.ts
```

## Project structure

Create a folder only when the active epic needs it.

```
docs/SPEC.md
docs/AGENTS.md
public/images/
public/audio/
src/main.ts
src/config/site.config.ts
src/film/
src/effects/code-assembly.ts
src/audio/soundtrack.ts
src/ui/
```

- `src/main.ts` starts the page and wires the active epic.
- `src/config/site.config.ts` is the only place values live.
- `src/film/` owns the clock, the phase, and the scene list.
- `src/effects/code-assembly.ts` owns the glyph canvas for one frame.
- `src/audio/soundtrack.ts` owns loading, playing, fading, and the silent fallback.
- `src/ui/` owns the start gate, captions, and the closing letter.

Do not add `components/`, `services/`, `store/`, `api/`, or a second config file.

## Strict configuration

Hardcoded speeds, colors, sizes, paths, counts, volumes, and thresholds are not allowed in feature code.

Every one of these is exported from `src/config/site.config.ts` and imported where it is used:

- Durations and easing
- Colors and fonts
- Frame size, padding, type size, aspect ratio
- Glyph set, glyph size, column count, row count
- Image paths and the audio path
- Volume and fade length
- Labels and every line of copy

A new visual or timing decision means a new field in that file, then an import. A literal in a component is a bug, including a fallback written "just in case" next to the import.

The shape of the config is defined in [SPEC.md](SPEC.md). Keep the file matching that shape.

## Defensive asset loading

Any load of an image, an audio file, or other external data uses try/catch, or a promise that handles rejection.

| Failure | Required fallback |
| --- | --- |
| Image missing or undecodable | A rectangle filled with `theme.fallbackCard`, the scene caption, timeline continues |
| Audio missing, undecodable, or rejected | Silence. The film continues |
| `scenes` is empty | Opening and closing still play. The page does not throw |
| Reduced motion | Skip the glyph assembly. Show the photograph immediately |

The page must not crash during prototyping because a file is missing. Do not show a stack trace, an alert, or a blank screen as the fallback. A fallback is a finished frame.

## Atomic implementation

Build one epic at a time, in the order in [SPEC.md](SPEC.md).

1. Shell
2. Start gate
3. One memory
4. Soundtrack
5. Timeline
6. Deploy

Before coding, name the epic. Implement only that epic. The "Out of scope" list in the spec is binding. Do not stub, scaffold, or leave hooks for the next epic. Do not add a photo effect during the shell epic, a playlist during the soundtrack epic, or a deploy file during the timeline epic.

When the epic works on a phone-sized viewport, stop. Report what was built and which epic is next. Wait.

## Copy and privacy

- Read her name, the captions, the opening, and the letter from config.
- Do not invent memories, pet names, dates, or feelings to fill a placeholder.
- Leave `REPLACE_*` strings in place until the maker supplies the real words.
- Keep the `noindex` meta tag once the shell epic adds it.
- Do not add a public gallery, an indexable title full of private detail, or a third-party tracker.

## Output routing

The step-by-step plan and the reasoning belong in the chat response.

You may edit the application files the active epic owns. You may edit `docs/SPEC.md` or `docs/AGENTS.md` only when the architecture itself has permanently changed, and the chat must say what changed and why.

You may not use the docs folder for status notes, journals, epic checklists, or scratch plans. You may not add a second spec.

## Definition of done for an epic

- The behavior in that epic's user stories is visible in the running page.
- Values used by the epic come from `src/config/site.config.ts`.
- A missing asset does not crash the page, once the epic is one that loads assets.
- Nothing from a later epic is present.
- The chat states the epic name, the files touched, and how to look at it.
