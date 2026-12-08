# Saltwater Radio

**An interactive night broadcast.** One night at a small-town radio station, one impossible phone call, and every word you say into the microphone decides whether a real boat comes home — and whether the dead keep calling.

Built for **Chroma Awards Season 2 — Game: Interactive Narrative, presented by Pickford**.

- Play: ~10 minutes, five chapters, six decisions, three endings
- Platform: web (static React app, no install, works on desktop and mobile)
- Headphones recommended

## What it is

You are Wren, the new overnight host at KVCC 88.1 in Cradle Cove. At 2 AM a call comes in on line two — a line that was disconnected in 1991 — from the *Mary Eastham*, a trawler that sank off Halibut Point in 1986 with five hands aboard. From there the night is yours: read the names, play the songs, answer the marine band, and decide how much of the truth to put on air.

A hidden **signal** value moves with every choice (up when you play along, down when you push back) and decides which of three endings you reach: *The Relay*, *The Long Wave* or *Static*.

## Running locally

```bash
pnpm install
pnpm dev:static     # http://localhost:3000
pnpm build:static   # static production build in dist/public
pnpm check          # TypeScript
```

## How it is built

- **React 19 + TypeScript + Vite + Tailwind v4**, wouter for routing, no backend.
- `client/src/story.ts` is the whole narrative as data: scenes, lines, speakers, voice clips, SFX cues, choices (signal deltas + flags), and the ending resolver.
- `client/src/components/StoryPlayer.tsx` is the scene engine: typewriter reveal, keyboard (Space/Enter) and tap input, background crossfades, consequence notes, save/resume.
- `client/src/lib/audio.ts` manages the score loop, SFX and voice playback with persistent mute.
- Save data lives in `localStorage` (`saltwater-radio-save-v1`); chapter select lets you re-read any chapter you have reached.

## Assets

All art, voice and music were generated for this piece and are stored in `client/public`:

- `art/` — seven background plates
- `audio/voices/` — 13 voice clips across six characters
- `audio/sfx/` — six designed effects
- `audio/music/bed.mp3` — the ambient score loop
- `saltwater-radio-gameplay.mp4` — a captioned playthrough of the *Relay* path

Story, structure and dialogue were authored by hand. Code, QA, art direction, casting and audio post were produced with Manus AI.

## Credits

Written, coded and produced with Manus AI · Chroma Awards S2 · Interactive Narrative, presented by Pickford
