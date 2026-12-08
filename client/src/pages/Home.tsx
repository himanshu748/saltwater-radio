import { useCallback, useEffect, useMemo, useState } from "react";
import { TitleScreen } from "@/components/TitleScreen";
import { StoryPlayer } from "@/components/StoryPlayer";
import { EndingScreen } from "@/components/EndingScreen";
import { ChapterSelect } from "@/components/ChapterSelect";
import { audio } from "@/lib/audio";
import { START_SIGNAL, resolveEnding, scenes, type StoryState } from "@/story";

const SAVE_KEY = "saltwater-radio-save-v1";

type Mode = "title" | "playing" | "ending";

interface SaveData {
  story: StoryState;
  choices: number;
  savedAt: number;
}

function freshStory(): StoryState {
  return { signal: START_SIGNAL, flags: [], sceneId: "s1", visitedChapters: [1], finished: false };
}

function loadSave(): SaveData | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as SaveData;
    if (!data?.story?.sceneId || !scenes[data.story.sceneId]) return null;
    return data;
  } catch {
    return null;
  }
}

const CHAPTER_SCENE: Record<number, string> = { 1: "s1", 2: "s2", 3: "s3", 4: "s4" };

export default function Home() {
  const [mode, setMode] = useState<Mode>("title");
  const [story, setStory] = useState<StoryState>(freshStory);
  const [choices, setChoices] = useState(0);
  const [saved, setSaved] = useState<SaveData | null>(null);
  const [showChapters, setShowChapters] = useState(false);
  const [muted, setMuted] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setSaved(loadSave());
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    setMuted(audio.muted);
  }, []);

  useEffect(() => {
    if (mode === "title") return;
    const data: SaveData = { story, choices, savedAt: Date.now() };
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    } catch {
      /* storage full or blocked — the story still plays */
    }
  }, [story, choices, mode]);

  const begin = useCallback(() => {
    audio.start();
    setStory(freshStory());
    setChoices(0);
    setMode("playing");
  }, []);

  const continueSave = useCallback(() => {
    audio.start();
    if (saved) {
      setStory(saved.story);
      setChoices(saved.choices);
    }
    setMode("playing");
  }, [saved]);

  const restart = useCallback(() => {
    setStory(freshStory());
    setChoices(0);
    setShowChapters(false);
    setMode("title");
  }, []);

  const jumpToChapter = useCallback(
    (chapter: number) => {
      const target =
        chapter === 5
          ? resolveEnding({ ...story, finished: false })
          : CHAPTER_SCENE[chapter] ?? "s1";
      setStory((prev) => ({
        ...prev,
        sceneId: target,
        visitedChapters: Array.from(new Set([...prev.visitedChapters, chapter])),
      }));
      setShowChapters(false);
      setMode("playing");
    },
    [story]
  );

  const onChange = useCallback((next: StoryState) => {
    setStory(next);
  }, []);

  const toggleMute = useCallback(() => {
    const next = !muted;
    setMuted(next);
    audio.setMuted(next);
  }, [muted]);

  const ending = useMemo(() => scenes[story.sceneId]?.ending, [story.sceneId]);

  return (
    <div className={`min-h-[100dvh] bg-[#050d12] text-[#ece5d8] ${reduced ? "reduce-motion" : ""}`}>
      {mode === "title" && (
        <TitleScreen
          hasSave={Boolean(saved)}
          savedChapter={saved ? (scenes[saved.story.sceneId]?.chapter ?? 1) : 1}
          onBegin={begin}
          onContinue={continueSave}
          onOpenChapters={() => setShowChapters(true)}
          muted={muted}
          onToggleMute={toggleMute}
        />
      )}

      {mode === "playing" && (
        <StoryPlayer
          state={story}
          onChange={onChange}
          onFinish={() => {
            setMode("ending");
            const final = { ...story, sceneId: resolveEnding(story), finished: true };
            setStory(final);
          }}
          onRestart={restart}
          onOpenChapters={() => setShowChapters(true)}
          onChoice={() => setChoices((c) => c + 1)}
          muted={muted}
          onToggleMute={toggleMute}
          reduced={reduced}
        />
      )}

      {mode === "ending" && (
        <EndingScreen
          ending={ending ?? "relay"}
          signal={story.signal}
          choicesMade={choices}
          onRestart={begin}
          onOpenChapters={() => setShowChapters(true)}
        />
      )}

      {showChapters && (
        <ChapterSelect
          visited={story.visitedChapters}
          current={scenes[story.sceneId]?.chapter ?? 1}
          onJump={jumpToChapter}
          onClose={() => setShowChapters(false)}
          onRestart={restart}
        />
      )}
    </div>
  );
}
