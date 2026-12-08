# Saltwater Radio — build notes (Chroma S2, Interactive Narrative / Pickford)

## Category rules (chromaawards.com/prizes/game-interactive-narrative-presented-by-pickford)
- Web playable, no download; public judging link (not unlisted/private/password).
- Must include a gameplay video link. English text/subtitles.
- Judged: story & choice, player agency, craft & technical execution.
- Prizes $2,000 / $1,000 / $500 + Pickford Grand Prize. Submissions close Jan 7 2027 23:45 PT.
- Tag tools + proof => eligible for sponsor awards.

## Project
- Dir /home/ubuntu/saltradio, webdev project wdp_d4bb11e6fe08e8828ab08f7f, static React (server=false).
- Dev: pnpm dev:static on 3000 (declared via runtime/dev-commands).
- Story data: client/src/story.ts (12 scenes, 5 chapters, 3 endings: relay/longwave/static).
- Components: StoryPlayer, SignalMeter, TitleScreen, EndingScreen, ChapterSelect; pages/Home.tsx.
- Audio: lib/audio.ts (music bed + 6 sfx + voice). Voices mp3 in client/public/audio/voices (n1-n3, d1-d2, e1-e6, c1-c2).

## Assets (Managed Storage URLs — served by platform gateway, not localhost)
- Art: /manus-storage/public/async-images/6TkYcJa8OQoinPhCIQh6ok/image-1..5.webp = booth-night, logbook, harbour-rain, foghorn, eastham
- Art: /manus-storage/public/async-images/dlJDX04go4DsYMn07ZdEz9/image-1..2.webp = radar, dawn
- Music bed job: job_m_be1aafd3c42c -> client/public/audio/music/bed.mp3

## TODO
- [ ] Verify music bed file exists; adjust signal level thresholds (30 should read Steady).
- [ ] Test full playthrough incl. endings + chapter select + save/resume.
- [ ] Build /behind-the-scenes page for BTS category.
- [ ] Record gameplay video (needed for submission).
- [ ] Publish to Vercel, submit on submit.chromaawards.com.

## STATUS 2026-12-08 (post-build)
- Published: https://saltradio-gdgmeorv.manus.space (public, verified art/audio load).
- GitHub repo: https://github.com/himanshu748/saltwater-radio (pushed, remote "github").
- Gameplay video: client/public/saltwater-radio-gameplay.mp4 (1:51, captioned, VO+score).
- Thumbnail: /home/ubuntu/saltradio/thumbnail-saltwater-radio.jpg (1280x720).
- Chroma draft: https://submit.chromaawards.com/submit/5?id=a528bac6-7629-4754-9535-658e7bc301d6
  Game > Interactive Narrative, PG-13, English, 00:10, trailer = mp4 URL (accepted), playable = manus.space.
  No sponsor tool tags (no Manus entry in list). Distribution opt-ins skipped. 30 hrs, $0.
  Blocker: thumbnail upload (hidden file input); workaround = base64 File in console.
  Checkboxes on review page still to accept + Submit Project.
- Vercel: MCP auth still "waiting" (user card) — deploy pending user authorization.
