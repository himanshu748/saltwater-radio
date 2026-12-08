/**
 * Tiny audio manager for Saltwater Radio.
 * One looping music bed, a handful of one-shot SFX, and one voice channel.
 * Everything is created lazily after the first user gesture so browsers allow playback.
 */

type SfxName = "static" | "foghorn" | "rain" | "phone" | "hum" | "sea";

const SFX_SRC: Record<SfxName, string> = {
  static: "/audio/sfx/static.mp3",
  foghorn: "/audio/sfx/foghorn.mp3",
  rain: "/audio/sfx/rain.mp3",
  phone: "/audio/sfx/phone.mp3",
  hum: "/audio/sfx/hum.mp3",
  sea: "/audio/sfx/sea.mp3",
};

const MUTE_KEY = "saltwater-radio-muted";

class AudioManager {
  private music: HTMLAudioElement | null = null;
  private voice: HTMLAudioElement | null = null;
  private sfxCache = new Map<SfxName, HTMLAudioElement>();
  private started = false;
  muted = false;

  constructor() {
    if (typeof window !== "undefined") {
      this.muted = window.localStorage.getItem(MUTE_KEY) === "1";
    }
  }

  /** Called from a user gesture: unlocks playback and starts the bed. */
  start() {
    if (this.started) return;
    this.started = true;
    this.music = new Audio("/audio/music/bed.mp3");
    this.music.loop = true;
    this.music.volume = this.muted ? 0 : 0.32;
    void this.music.play().catch(() => {
      /* autoplay policy — the bed will start on the next gesture */
    });
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    window.localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
    if (this.music) this.music.volume = muted ? 0 : 0.32;
    if (muted) {
      this.stopVoice();
    }
  }

  duck(on: boolean) {
    if (!this.music || this.muted) return;
    this.music.volume = on ? 0.12 : 0.32;
  }

  playSfx(name: SfxName) {
    if (this.muted) return;
    let el = this.sfxCache.get(name);
    if (!el) {
      el = new Audio(SFX_SRC[name]);
      el.preload = "auto";
      this.sfxCache.set(name, el);
    }
    try {
      el.currentTime = 0;
      el.volume = name === "phone" ? 0.5 : 0.28;
      void el.play().catch(() => {});
    } catch {
      /* ignore */
    }
  }

  /** Plays a voice clip; resolves when finished (or immediately when muted/missing). */
  playVoice(src: string): Promise<void> {
    this.stopVoice();
    if (this.muted) return Promise.resolve();
    return new Promise((resolve) => {
      const el = new Audio(`/audio/voices/${src}`);
      this.voice = el;
      el.volume = 0.95;
      this.duck(true);
      const done = () => {
        this.duck(false);
        resolve();
      };
      el.addEventListener("ended", done, { once: true });
      el.addEventListener("error", done, { once: true });
      void el.play().catch(done);
    });
  }

  stopVoice() {
    if (this.voice) {
      this.voice.pause();
      this.voice = null;
      this.duck(false);
    }
  }
}

export const audio = new AudioManager();
