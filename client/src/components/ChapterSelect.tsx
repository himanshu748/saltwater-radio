import { chapterNames } from "@/story";
import { X, Lock, RotateCcw } from "lucide-react";

interface Props {
  visited: number[];
  current: number;
  onJump: (chapter: number) => void;
  onClose: () => void;
  onRestart: () => void;
}

const BLURBS: Record<number, string> = {
  1: "2:00 AM · The sign-on, the logbook, and Delia's request.",
  2: "2:40 AM · Line two rings for the first time since 1991.",
  3: "3:20 AM · A song, a name, and a chair that is warm.",
  4: "4:05 AM · A mayday, and a choice you cannot take back.",
  5: "5:50 AM · Dawn, and whatever the night has earned.",
};

export function ChapterSelect({ visited, current, onJump, onClose, onRestart }: Props) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Chapter select"
      onClick={onClose}
    >
      <div
        className="fade-up w-full max-w-lg rounded-sm border border-white/12 bg-[rgba(7,18,24,0.97)] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.34em] text-[#f2a65a]/80">Broadcast log</p>
            <h3 className="mt-1 font-display text-2xl text-[#f7f1e4]">Chapter select</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close chapter select"
            className="rounded-sm border border-white/10 p-1.5 text-[#ece5d8]/60 hover:text-[#f2a65a]"
          >
            <X size={16} />
          </button>
        </div>

        <ol className="space-y-1.5">
          {[1, 2, 3, 4, 5].map((chapter) => {
            const unlocked = visited.includes(chapter);
            const isCurrent = chapter === current;
            return (
              <li key={chapter}>
                <button
                  disabled={!unlocked}
                  onClick={() => onJump(chapter)}
                  className={`flex w-full items-center justify-between gap-3 rounded-sm border px-4 py-3 text-left transition ${
                    unlocked
                      ? "border-white/10 hover:border-[#f2a65a]/60 hover:bg-[#12232b]"
                      : "cursor-not-allowed border-white/5 opacity-40"
                  } ${isCurrent ? "border-[#f2a65a]/50 bg-[#12232b]" : ""}`}
                >
                  <span>
                    <span className="block font-display text-base text-[#f3ecdf]">
                      {chapter}. {chapterNames[chapter]}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-[#93a6a2]">{BLURBS[chapter]}</span>
                  </span>
                  {!unlocked && <Lock size={13} className="shrink-0 text-[#ece5d8]/40" />}
                </button>
              </li>
            );
          })}
        </ol>

        <button
          onClick={onRestart}
          className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#ece5d8]/50 transition hover:text-[#f2a65a]"
        >
          <RotateCcw size={12} /> Restart the night from 2:00 AM
        </button>
      </div>
    </div>
  );
}
