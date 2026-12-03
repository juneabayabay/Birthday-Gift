const source = "/audio/clair-de-lune.mp3";
const credit = "Clair de Lune by Claude Debussy, piano by Laurens Goedhart, CC BY";
const steps = [0.12, 0.22, 0.32, 0.48, 0.66, 0.84, 1];

let audio: HTMLAudioElement | null = null;
let quiet = false;
let heard = false;
let fadeId = 0;
let pauseTimer = 0;
let step = 2;

function track(): HTMLAudioElement {
  if (!audio) {
    audio = new Audio(source);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0;
  }
  return audio;
}

function fadeTo(target: number): void {
  const node = track();
  fadeId += 1;
  const id = fadeId;
  const from = node.volume;
  const start = performance.now();
  const step = (now: number) => {
    if (id !== fadeId) {
      return;
    }
    const t = Math.min(1, (now - start) / 900);
    node.volume = from + (target - from) * t;
    if (t < 1) {
      requestAnimationFrame(step);
    }
  };
  requestAnimationFrame(step);
}

function play(): void {
  if (quiet) {
    return;
  }
  const node = track();
  const pending = node.play();
  if (!pending) {
    return;
  }
  pending
    .then(() => {
      if (quiet || heard) {
        return;
      }
      heard = true;
      fadeTo(steps[step]);
    })
    .catch(() => {
      heard = false;
    });
}

function volumeButton(label: string, name: string): HTMLButtonElement {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "music-step";
  button.textContent = label;
  button.setAttribute("aria-label", name);
  return button;
}

export function mountMusic(): void {
  const bar = document.createElement("div");
  bar.className = "music-bar";
  bar.title = credit;

  const down = volumeButton("−", "Quieter");
  const up = volumeButton("+", "Louder");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "music-toggle";
  button.textContent = "Music";
  button.setAttribute("aria-pressed", "true");
  button.setAttribute("aria-label", "Turn music off");

  const paintSteps = () => {
    down.disabled = step === 0;
    up.disabled = step === steps.length - 1;
  };

  const changeStep = (next: number) => {
    step = Math.max(0, Math.min(steps.length - 1, next));
    paintSteps();
    if (!quiet && heard) {
      fadeTo(steps[step]);
    }
  };

  paintSteps();

  const setQuiet = (next: boolean) => {
    quiet = next;
    button.setAttribute("aria-pressed", next ? "false" : "true");
    button.setAttribute("aria-label", next ? "Turn music on" : "Turn music off");
    button.textContent = next ? "Quiet" : "Music";
    window.clearTimeout(pauseTimer);
    if (next) {
      fadeTo(0);
      pauseTimer = window.setTimeout(() => {
        if (quiet) {
          track().pause();
        }
      }, 920);
      return;
    }
    heard = false;
    play();
  };

  button.addEventListener("click", (event) => {
    event.stopPropagation();
    setQuiet(!quiet);
  });
  down.addEventListener("click", (event) => {
    event.stopPropagation();
    changeStep(step - 1);
  });
  up.addEventListener("click", (event) => {
    event.stopPropagation();
    changeStep(step + 1);
  });

  const startFrom = (target: EventTarget | null) => {
    if (target instanceof Node && bar.contains(target)) {
      return;
    }
    play();
  };

  document.addEventListener("pointerdown", (event) => startFrom(event.target), { capture: true });
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Tab") {
        return;
      }
      startFrom(event.target);
    },
    { capture: true },
  );

  bar.append(down, button, up);
  document.body.append(bar);
}
