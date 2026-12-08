import { endingMeta, type Scene } from "@/story";
import { RotateCcw, BookOpen } from "lucide-react";

interface Props {
  ending: Scene["ending"];
  signal: number;
  choicesMade: number;
  onRestart: () => void;
  onOpenChapters: () => void;
}

export function EndingScreen({ ending, signal, choicesMade, onRestart, onOpenChapters }: Props) {
  const meta = endingMeta(ending);

  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col overflow-hidden">
      <div className="absolute inset-0">
        <div
          className="slow-drift absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/art/dawn.webp)" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,13,18,0.6)_0%,rgba(5,13,18,0.82)_50%,rgba(5,13,18,0.97)_100%)]" />
        <div className="vignette absolute inset-0" />
        <div className="scanlines absolute inset-0 opacity-40" />
        <div className="film-grain absolute inset-0 overflow-hidden" />
      </div>

      <div className="relative z-10 flex flex-1 flex-col justify-center px-5 py-12 sm:px-10">
        <div className="max-w-2xl">
          <p className="fade-in font-mono text-[10px] uppercase tracking-[0.42em] text-[#f2a65a]/80">{meta.kicker}</p>
          <h2 className="fade-up mt-4 font-display text-5xl leading-none text-[#f7f1e4] text-glow sm:text-7xl">
            {meta.title}
          </h2>
          <p className="fade-up mt-6 max-w-xl font-display text-lg leading-relaxed text-[#e6dfd0]/90">{meta.blurb}</p>

          <div className="fade-up mt-8 grid max-w-md grid-cols-2 gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10">
            <div className="bg-[rgba(7,18,24,0.92)] p-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-[#ece5d8]/45">Final signal</p>
              <p className="mt-1 font-display text-2xl text-[#f2a65a]">{signal}%</p>
            </div>
            <div className="bg-[rgba(7,18,24,0.92)] p-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-[#ece5d8]/45">Decisions made</p>
              <p className="mt-1 font-display text-2xl text-[#4fd1c5]">{choicesMade}</p>
            </div>
          </div>

          <div className="fade-up mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={onRestart}
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#f2a65a] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.22em] text-[#1a0f05] transition hover:bg-[#ffb86f] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <RotateCcw size={14} /> Play again
            </button>
            <button
              onClick={onOpenChapters}
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/15 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.22em] text-[#ece5d8]/80 transition hover:border-[#f2a65a]/60 hover:text-[#f2a65a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f2a65a]"
            >
              <BookOpen size={14} /> Chapters
            </button>
          </div>

          <p className="mt-10 max-w-xl text-[11px] leading-relaxed text-[#ece5d8]/35">
            Saltwater Radio is a work of fiction. Written, coded and produced with Manus AI. Original art, voice and
            score generated for this piece; the story, structure and dialogue were authored by hand. Submitted to the
            Chroma Awards Season 2 — Interactive Narrative, presented by Pickford.
          </p>
        </div>
      </div>
    </div>
  );
}
