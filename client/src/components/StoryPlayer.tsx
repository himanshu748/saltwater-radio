import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  chapterNames,
  scenes,
  type Choice,
  type Line,
  type Scene,
  type StoryState,
  resolveEnding,
} from "@/story";
import { audio } from "@/lib/audio";
import { SignalMeter } from "@/components/SignalMeter";
import { Volume2, VolumeX, BookOpen, RotateCcw, ChevronRight } from "lucide-react";

interface Props {
  state: StoryState;
  onChange: (next: StoryState) => void;
  onFinish: () => void;
  onRestart: () => void;
  onOpenChapters: () => void;
  onChoice: () => void;
  muted: boolean;
  onToggleMute: () => void;
  reduced: boolean;
}

const SPEAKER_LABEL: Record<Line["who"], string | null> = {
  narrator: null,
  wren: "Wren — Studio",
  delia: "Delia Fenn — Request line",
  eastham: "Mary Eastham — Marine band",
  coastguard: "Coast Guard, Otter Point",
  logbook: "Logbook",
};

function useTypewriter(text: string, animate: boolean, speed = 18) {
  const [count, setCount] = useState(animate ? 0 : text.length);

  useEffect(() => {
    setCount(animate ? 0 : text.length);
  }, [text, animate]);

  useEffect(() => {
    if (!animate || count >= text.length) return;
    const t = window.setTimeout(() => setCount((c) => Math.min(text.length, c + 2)), speed);
    return () => window.clearTimeout(t);
  }, [count, text, animate, speed]);

  return {
    shown: text.slice(0, count),
    done: count >= text.length,
    complete: () => setCount(text.length),
  };
}

function clampSignal(n: number) {
  return Math.max(0, Math.min(100, n));
}

export function StoryPlayer({
  state,
  onChange,
  onFinish,
  onRestart,
  onOpenChapters,
  onChoice,
  muted,
  onToggleMute,
  reduced,
}: Props) {
  const scene: Scene = scenes[state.sceneId] ?? scenes.s1;
  const [lineIndex, setLineIndex] = useState(0);
  const [showChoices, setShowChoices] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [fading, setFading] = useState(false);
  const [bgLayers, setBgLayers] = useState<{ a: string; b: string; front: "a" | "b" }>({
    a: scene.bg,
    b: scene.bg,
    front: "a",
  });
  const panelRef = useRef<HTMLDivElement>(null);
  const advanceRef = useRef<() => void>(() => {});

  const line = scene.lines[Math.min(lineIndex, scene.lines.length - 1)];
  const isLastLine = lineIndex >= scene.lines.length - 1;
  const typewriter = useTypewriter(line?.text ?? "", !reduced);

  /* Crossfade the background whenever the scene changes. */
  useEffect(() => {
    setBgLayers((prev) => {
      if (prev[prev.front] === scene.bg) return prev;
      const back = prev.front === "a" ? "b" : "a";
      return { ...prev, [back]: scene.bg, front: back };
    });
  }, [scene.bg]);

  /* Reset the scene when we arrive at a new one. */
  useEffect(() => {
    setLineIndex(0);
    setShowChoices(false);
    setNote(null);
    audio.start();
  }, [state.sceneId]);

  /* SFX + voice for the current line. */
  useEffect(() => {
    const l = scene.lines[lineIndex];
    if (!l) return;
    if (l.sfx) audio.playSfx(l.sfx);
    if (l.audio && !muted) void audio.playVoice(l.audio);
    return () => {
      audio.stopVoice();
    };
  }, [state.sceneId, lineIndex, scene.lines, muted]);

  /* Record chapter progress once per chapter. */
  useEffect(() => {
    if (!state.visitedChapters.includes(scene.chapter)) {
      onChange({ ...state, visitedChapters: [...state.visitedChapters, scene.chapter] });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene.chapter]);

  const advance = useCallback(() => {
    if (note) return;
    if (!typewriter.done) {
      typewriter.complete();
      return;
    }
    if (isLastLine) {
      if (scene.choices) {
        setShowChoices(true);
        return;
      }
      if (scene.ending) {
        onFinish();
        return;
      }
      if (scene.next) {
        audio.stopVoice();
        setFading(true);
        const target = scene.next === "s5" ? resolveEnding(state) : scene.next;
        window.setTimeout(() => {
          onChange({ ...state, sceneId: target });
          setFading(false);
        }, 320);
        return;
      }
      onFinish();
      return;
    }
    setLineIndex((i) => i + 1);
  }, [note, typewriter, isLastLine, scene, onFinish, onChange, state]);

  advanceRef.current = advance;

  /* Keyboard: Space / Enter advances, Escape closes nothing here. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["BUTTON", "A", "INPUT", "TEXTAREA"].includes(target.tagName)) return;
      if (e.code === "Space" || e.code === "Enter" || e.code === "ArrowRight") {
        e.preventDefault();
        advanceRef.current();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const choose = (choice: Choice) => {
    const nextSignal = clampSignal(state.signal + choice.signal);
    const nextFlags = Array.from(new Set([...(state.flags ?? []), ...(choice.flags ?? [])]));
    onChoice();
    setShowChoices(false);
    setNote(choice.note ?? null);
    onChange({ ...state, signal: nextSignal, flags: nextFlags });

    window.setTimeout(
      () => {
        const target = choice.goto;
        setNote(null);
        audio.stopVoice();
        setFading(true);
        window.setTimeout(() => {
          onChange({
            ...state,
            signal: nextSignal,
            flags: nextFlags,
            sceneId: target,
            visitedChapters: Array.from(
              new Set([...(state.visitedChapters ?? []), scenes[target]?.chapter ?? scene.chapter])
            ),
          });
          setFading(false);
        }, 320);
      },
      reduced ? 900 : 2600
    );
  };

  const label = SPEAKER_LABEL[line?.who ?? "narrator"];
  const isLogbook = line?.who === "logbook";
  const bgStyle = (src: string) => ({ backgroundImage: `url(${src})` });

  return (
    <div className={`relative flex min-h-[100dvh] w-full flex-col overflow-hidden ${reduced ? "reduce-motion" : ""}`}>
      {/* Background layers */}
      <div className="absolute inset-0">
        <div
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-[1200ms] ${reduced ? "" : "slow-drift"}`}
          style={{ ...bgStyle(bgLayers.a), opacity: bgLayers.front === "a" ? 1 : 0 }}
        />
        <div
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-[1200ms] ${reduced ? "" : "slow-drift"}`}
          style={{ ...bgStyle(bgLayers.b), opacity: bgLayers.front === "b" ? 1 : 0 }}
        />
        <div className="absolute inset-0 bg-[rgba(5,13,18,0.55)]" />
        <div className="vignette absolute inset-0" />
        <div className="scanlines absolute inset-0 opacity-60" />
        <div className="film-grain absolute inset-0 overflow-hidden" />
      </div>

      {/* Top HUD */}
      <header className="relative z-20 flex items-start justify-between gap-3 px-4 pt-4 sm:px-8 sm:pt-6">
        <div className="flex items-center gap-3">
          <span className="on-air-dot mt-1 inline-block h-2 w-2 rounded-full bg-[#c1543f]" aria-hidden />
          <div className="leading-tight">
            <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-[#f2a65a]/90">
              KVCC 88.1 · On air
            </p>
            <p className="font-display text-sm text-[#ece5d8]/80 sm:text-base">
              Chapter {scene.chapter} — {chapterNames[scene.chapter]}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <span className="mr-2 font-mono text-xs tabular-nums text-[#ece5d8]/60">{scene.time}</span>
          <button
            onClick={onToggleMute}
            aria-label={muted ? "Unmute sound" : "Mute sound"}
            className="rounded-sm border border-white/10 bg-black/30 p-2 text-[#ece5d8]/70 transition hover:border-[#f2a65a]/50 hover:text-[#f2a65a]"
          >
            {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>
          <button
            onClick={onOpenChapters}
            aria-label="Open chapter select"
            className="rounded-sm border border-white/10 bg-black/30 p-2 text-[#ece5d8]/70 transition hover:border-[#f2a65a]/50 hover:text-[#f2a65a]"
          >
            <BookOpen size={15} />
          </button>
          <button
            onClick={onRestart}
            aria-label="Restart the night"
            className="rounded-sm border border-white/10 bg-black/30 p-2 text-[#ece5d8]/70 transition hover:border-[#f2a65a]/50 hover:text-[#f2a65a]"
          >
            <RotateCcw size={15} />
          </button>
        </div>
      </header>

      {/* Dialogue */}
      <main className="relative z-10 flex flex-1 items-end justify-center px-3 pb-4 pt-6 sm:items-center sm:px-6 sm:pb-8">
        <div className="w-full max-w-3xl">
          <div
            ref={panelRef}
            onClick={() => !showChoices && advance()}
            role="button"
            tabIndex={0}
            aria-live="polite"
            aria-label="Dialogue. Press Space or tap to continue."
            onKeyDown={(e) => {
              if (e.key === "Enter" && !showChoices) advance();
            }}
            className="fade-up cursor-pointer rounded-md border border-white/10 bg-[rgba(6,16,21,0.82)] p-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur-md sm:p-8"
          >
            {label && (
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.28em] text-[#4fd1c5]/80">{label}</p>
            )}
            {line?.who === "narrator" ? (
              <p className="font-display text-[17px] leading-relaxed text-[#e9e2d4] sm:text-xl sm:leading-relaxed">
                <span className={typewriter.done ? "" : "caret"}>{typewriter.shown}</span>
              </p>
            ) : (
              <p
                className={
                  isLogbook
                    ? "whitespace-pre-line font-mono text-[15px] leading-relaxed text-[#f2c48c] sm:text-lg"
                    : "font-display text-[19px] leading-snug text-[#fdf6e7] sm:text-2xl sm:leading-snug"
                }
              >
                <span className={typewriter.done ? "" : "caret"}>{typewriter.shown}</span>
              </p>
            )}

            {typewriter.done && !showChoices && (
              <div className="mt-5 flex items-center justify-end gap-1 font-mono text-[10px] uppercase tracking-[0.24em] text-[#ece5d8]/40">
                <span>{isLastLine && (scene.choices || scene.ending) ? "Continue" : "Next"}</span>
                <ChevronRight size={12} />
              </div>
            )}
          </div>

          {/* Consequence note */}
          {note && (
            <div className="fade-in mt-3 rounded-sm border-l-2 border-[#f2a65a]/70 bg-[rgba(12,26,33,0.9)] px-4 py-3">
              <p className="font-display text-sm italic text-[#e9d9bf] sm:text-base">{note}</p>
            </div>
          )}

          {/* Choices */}
          {showChoices && !note && (
            <div className="fade-up mt-3 space-y-2" role="group" aria-label="Choices">
              {scene.choices?.map((choice, i) => (
                <button
                  key={choice.label}
                  onClick={() => choose(choice)}
                  className="choice-card block w-full rounded-sm border border-white/12 bg-[rgba(10,22,29,0.88)] px-4 py-3 text-left backdrop-blur-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f2a65a]/70 sm:px-5 sm:py-4"
                >
                  <span className="flex items-start gap-3">
                    <span className="mt-0.5 font-mono text-[10px] text-[#f2a65a]/70">{String(i + 1).padStart(2, "0")}</span>
                    <span>
                      <span className="block font-display text-[15px] leading-snug text-[#f6efe2] sm:text-lg">
                        {choice.label}
                      </span>
                      {choice.detail && (
                        <span className="mt-1 block text-xs leading-relaxed text-[#9fb2ae] sm:text-sm">{choice.detail}</span>
                      )}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Bottom HUD */}
      <footer className="relative z-20 flex items-end justify-between gap-4 px-4 pb-4 sm:px-8 sm:pb-6">
        <SignalMeter value={state.signal} />
        <p className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-[#ece5d8]/35 sm:block">
          Space / tap to continue
        </p>
      </footer>

      {/* Scene fade */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 z-30 bg-[#050d12] transition-opacity duration-300 ${
          fading ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
