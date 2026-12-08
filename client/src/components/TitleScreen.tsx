import { chapterNames } from "@/story";
import { Volume2, VolumeX } from "lucide-react";

interface Props {
  hasSave: boolean;
  savedChapter: number;
  onBegin: () => void;
  onContinue: () => void;
  onOpenChapters: () => void;
  muted: boolean;
  onToggleMute: () => void;
}

export function TitleScreen({ hasSave, savedChapter, onBegin, onContinue, onOpenChapters, muted, onToggleMute }: Props) {
  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col overflow-hidden">
      <div className="absolute inset-0">
        <div
          className="slow-drift absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/art/booth-night.webp)" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,13,18,0.55)_0%,rgba(5,13,18,0.72)_45%,rgba(5,13,18,0.96)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,13,18,0.9)_0%,rgba(5,13,18,0.6)_48%,rgba(5,13,18,0.2)_100%)]" />
        <div className="vignette absolute inset-0" />
        <div className="scanlines absolute inset-0 opacity-50" />
        <div className="film-grain absolute inset-0 overflow-hidden" />
      </div>

      <div className="relative z-10 flex flex-1 flex-col justify-between px-5 py-6 sm:px-10 sm:py-9">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#f2a65a]/80">KVCC 88.1 · Cradle Cove</p>
          <button
            onClick={onToggleMute}
            aria-label={muted ? "Unmute sound" : "Mute sound"}
            className="rounded-sm border border-white/10 bg-black/30 p-2 text-[#ece5d8]/70 transition hover:border-[#f2a65a]/50 hover:text-[#f2a65a]"
          >
            {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>
        </div>

        <div className="max-w-2xl">
          <p className="fade-in mb-4 font-mono text-[11px] uppercase tracking-[0.42em] text-[#4fd1c5]/70">
            An interactive night broadcast
          </p>
          <h1 className="fade-up font-display text-[13vw] leading-[0.86] tracking-tight text-[#f7f1e4] text-glow sm:text-[86px]">
            Saltwater
            <br />
            Radio
          </h1>
          <p className="fade-up mt-6 max-w-xl font-display text-base leading-relaxed text-[#d9d2c4]/90 sm:text-lg">
            One night at a small-town radio station. One impossible phone call. Every word you say into the microphone
            decides whether a real boat comes home — and whether the dead keep calling.
          </p>

          <div className="fade-up mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            {hasSave ? (
              <>
                <button
                  onClick={onContinue}
                  className="group inline-flex items-center justify-center gap-2 rounded-sm bg-[#f2a65a] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.22em] text-[#1a0f05] transition hover:bg-[#ffb86f] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Continue — Chapter {savedChapter}: {chapterNames[savedChapter]}
                </button>
                <button
                  onClick={onBegin}
                  className="inline-flex items-center justify-center rounded-sm border border-white/15 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.22em] text-[#ece5d8]/80 transition hover:border-[#f2a65a]/60 hover:text-[#f2a65a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f2a65a]"
                >
                  Start over
                </button>
              </>
            ) : (
              <button
                onClick={onBegin}
                className="inline-flex items-center justify-center rounded-sm bg-[#f2a65a] px-7 py-4 font-mono text-xs uppercase tracking-[0.24em] text-[#1a0f05] transition hover:bg-[#ffb86f] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Begin the broadcast
              </button>
            )}
            {hasSave && (
              <button
                onClick={onOpenChapters}
                className="inline-flex items-center justify-center rounded-sm border border-white/10 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.22em] text-[#ece5d8]/60 transition hover:border-white/25 hover:text-[#ece5d8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f2a65a]"
              >
                Chapters
              </button>
            )}
          </div>

          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.24em] text-[#ece5d8]/40">
            ~10 minutes · headphones recommended · three endings
          </p>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/8 pt-4 text-[11px] leading-relaxed text-[#ece5d8]/35 sm:flex-row sm:items-center sm:justify-between">
          <p>Written, coded and produced with Manus AI · Original art, voice and score generated for this piece.</p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono uppercase tracking-[0.24em]">
            <a href="/behind" className="transition hover:text-[#f2a65a]">How it was made</a>
            <a href="/saltwater-radio-gameplay.mp4" target="_blank" rel="noreferrer" className="transition hover:text-[#f2a65a]">Gameplay video</a>
            <span>Chroma Awards S2 · Interactive Narrative</span>
          </p>
        </div>
      </div>
    </div>
  );
}
