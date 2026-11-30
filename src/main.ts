import { startSoundtrack } from "./audio/soundtrack";
import { siteConfig } from "./config/site.config";
import "./style.css";
import { mountGate } from "./ui/gate";
import { mountMemory } from "./ui/memory";
import { applyTheme } from "./ui/theme";

const app = document.querySelector<HTMLElement>("#app");
if (!app) {
  throw new Error("Missing #app");
}

applyTheme(siteConfig);

const scene = siteConfig.scenes[0];
if (scene) {
  try {
    const preload = new Image();
    preload.src = scene.image;
  } catch {
    // The memory frame shows the fallback card if the file is missing.
  }
}

mountGate(app, siteConfig, {
  onPlay() {
    startSoundtrack(siteConfig.audio);
  },
  onFinished() {
    if (!scene) {
      app.replaceChildren();
      return;
    }
    void mountMemory(app, siteConfig, scene);
  },
});
