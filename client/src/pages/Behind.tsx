import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

const steps = [
  {
    n: "01",
    title: "A premise, not a pitch deck",
    body: "The whole piece grew from one image: a small-town overnight radio host, alone at 2 AM, who takes a call from a boat that sank forty years ago. Everything else — the town, the logbook, the request line, the lamp on the point — was built to serve that single impossible phone call.",
  },
  {
    n: "02",
    title: "The story, written by hand",
    body: "Twelve scenes, five chapters and three endings were written and structured by the author, not generated. The branching was mapped first: six decision points, each one moving a hidden signal value between 0 and 100 and setting flags that the final scene reads. The endings are not a menu — you earn the one you get.",
  },
  {
    n: "03",
    title: "The look: generated paintings",
    body: "Seven background plates were generated with an AI image model and curated for one continuous palette — wet asphalt, sodium lamps, fog, and the amber of analog meters. Each chapter gets its own light: the booth at 2 AM, the harbour in rain, the trawler in fog, the radar glow at 4 AM, and finally dawn.",
  },
  {
    n: "04",
    title: "The voices",
    body: "Thirteen voice performances were generated with a text-to-speech model and cast against each other: the narrator, Ivo's logbook, Delia on the request line, the coast guard, and the crew of the Mary Eastham — whose voices had to sound ordinary, because the horror is that they sound ordinary.",
  },
  {
    n: "05",
    title: "The sound",
    body: "A looping ambient score, plus six designed effects (dial-up static, the foghorn, rain on glass, the studio hum, the sea, the phone). All generated for this piece, then trimmed and levelled in FFmpeg so they can sit under dialogue without swallowing it.",
  },
  {
    n: "06",
    title: "The machine",
    body: "Built as a static React application with a data-driven scene engine: typewriter dialogue, crossfades, keyboard and touch input, an audio manager with persistent mute, a save system that resumes at the right chapter, and a chapter select for re-reading. No backend, no accounts, no tracking beyond page views.",
  },
];

const tools = [
  ["Story, structure & dialogue", "Authored by hand"],
  ["Code, build & QA", "Manus AI agent (React, TypeScript, Vite)"],
  ["Background paintings", "AI image generation, curated and colour-matched"],
  ["Voice performances", "AI text-to-speech, 13 clips across 6 characters"],
  ["Score & sound design", "AI music and SFX generation"],
  ["Audio post", "FFmpeg (trim, normalise, encode)"],
];

export default function Behind() {
  return (
    <div className="relative min-h-[100dvh] w-full overflow-hidden bg-[#050d12]">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: "url(/art/logbook.webp)" }} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,13,18,0.86)_0%,rgba(5,13,18,0.94)_40%,rgba(5,13,18,1)_100%)]" />
        <div className="vignette absolute inset-0" />
        <div className="scanlines absolute inset-0 opacity-40" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-[#ece5d8]/50 transition hover:text-[#f2a65a]"
        >
          <ArrowLeft size={13} /> Back to the broadcast
        </Link>

        <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.42em] text-[#4fd1c5]/70">Behind the broadcast</p>
        <h1 className="mt-4 font-display text-4xl leading-tight text-[#f7f1e4] sm:text-6xl">How the night was made</h1>
        <p className="mt-6 font-display text-lg leading-relaxed text-[#d9d2c4]/85">
          Saltwater Radio is a short interactive story about a radio host, a dead trawler, and the things we keep
          broadcasting because stopping would mean admitting who is gone. It takes about ten minutes to play and has
          three endings.
        </p>

        <div className="mt-14 space-y-10">
          {steps.map((s) => (
            <section key={s.n} className="grid gap-4 border-t border-white/8 pt-6 sm:grid-cols-[64px_1fr]">
              <p className="font-mono text-xs tracking-[0.24em] text-[#f2a65a]/80">{s.n}</p>
              <div>
                <h2 className="font-display text-2xl text-[#f7f1e4]">{s.title}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#d9d2c4]/75">{s.body}</p>
              </div>
            </section>
          ))}
        </div>

        <section className="mt-14 border-t border-white/8 pt-8">
          <h2 className="font-display text-2xl text-[#f7f1e4]">Credits</h2>
          <dl className="mt-5 divide-y divide-white/8 border-y border-white/8">
            {tools.map(([k, v]) => (
              <div key={k} className="grid gap-1 py-3 sm:grid-cols-[220px_1fr]">
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#ece5d8]/45">{k}</dt>
                <dd className="text-sm text-[#ece5d8]/85">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-12 border-t border-white/8 pt-8">
          <h2 className="font-display text-2xl text-[#f7f1e4]">Design notes</h2>
          <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#d9d2c4]/75">
            <li>
              <span className="text-[#4fd1c5]">The signal meter</span> is the only visible number in the piece. It
              rises when you play along with the callers and falls when you push back. It decides which of the three
              endings you reach, and it never tells you what it is doing.
            </li>
            <li>
              <span className="text-[#4fd1c5]">No timers, no failure states.</span> You can stop on any line. The
              chapter select exists so that a second playthrough is an invitation, not a chore.
            </li>
            <li>
              <span className="text-[#4fd1c5]">Written for headphones</span> — the phone line is mixed slightly left,
              the studio room tone slightly right, and the voice of the Mary Eastham is deliberately under-modulated.
            </li>
          </ul>
        </section>

        <p className="mt-14 font-mono text-[10px] uppercase tracking-[0.24em] text-[#ece5d8]/35">
          Saltwater Radio · Chroma Awards Season 2 · Interactive Narrative, presented by Pickford
        </p>
      </div>
    </div>
  );
}
