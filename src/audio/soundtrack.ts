import type { SiteConfig } from "../config/site.config";

export function startSoundtrack(audio: SiteConfig["audio"]): void {
  try {
    const track = new Audio(audio.src);
    track.preload = "auto";
    track.loop = false;
    track.volume = audio.volume;
    const pending = track.play();
    if (pending) {
      pending.catch(() => {
        // Missing file or a blocked play. The film stays silent.
      });
    }
    track.addEventListener("error", () => {
      // Silent fallback. The picture still plays.
    });
  } catch {
    // Silent fallback. The picture still plays.
  }
}
