import type { Scene, SiteConfig } from "../config/site.config";
import { assembleCodePhoto } from "../effects/code-assembly";
import { runMemoryTimeline } from "../film/sequencer";

function nextFrame(): Promise<void> {
  return new Promise((resolve) => {
    requestAnimationFrame(() => resolve());
  });
}

function whenReady(image: HTMLImageElement): Promise<void> {
  if (image.complete && image.naturalWidth > 0) {
    return Promise.resolve();
  }
  return new Promise((resolve, reject) => {
    image.onload = () => resolve();
    image.onerror = () => reject(new Error("image"));
  });
}

export async function mountMemory(
  root: HTMLElement,
  config: SiteConfig,
  scene: Scene,
): Promise<void> {
  const stage = document.createElement("section");
  stage.className = "stage";

  const frame = document.createElement("div");
  frame.className = "frame terminal";

  const bar = document.createElement("div");
  bar.className = "terminal-bar";
  for (const color of [config.theme.dotClose, config.theme.dotMin, config.theme.dotZoom]) {
    const dot = document.createElement("span");
    dot.className = "dot";
    dot.style.background = color;
    bar.append(dot);
  }

  const screen = document.createElement("div");
  screen.className = "terminal-screen";

  const photo = document.createElement("img");
  photo.alt = scene.alt ?? "";
  photo.draggable = false;
  photo.src = scene.image;

  const canvas = document.createElement("canvas");
  screen.append(photo, canvas);
  frame.append(bar, screen);
  stage.append(frame);

  const captionText = scene.caption.trim();
  let caption: HTMLParagraphElement | null = null;
  if (captionText) {
    caption = document.createElement("p");
    caption.className = "caption";
    caption.textContent = captionText;
    stage.append(caption);
  }

  root.replaceChildren(stage);

  const showCaption = () => {
    caption?.classList.add("is-visible");
  };

  const showFallback = () => {
    canvas.remove();
    photo.remove();
    const card = document.createElement("div");
    card.className = "fallback";
    screen.append(card);
    showCaption();
  };

  try {
    await whenReady(photo);
  } catch {
    showFallback();
    return;
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    photo.style.opacity = "1";
    canvas.style.opacity = "0";
    showCaption();
    return;
  }

  await nextFrame();

  try {
    await runMemoryTimeline({
      holdMs: scene.holdMs ?? config.motion.holdMs,
      assemble: () => assembleCodePhoto({ canvas, photo, config }),
      onHold: showCaption,
    });
  } catch {
    photo.style.opacity = "1";
    canvas.style.opacity = "0";
    showCaption();
  }
}
