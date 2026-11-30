import type { SiteConfig } from "../config/site.config";

const placeholderName = "REPLACE_";

type GateHandlers = {
  onPlay: () => void;
  onFinished: () => void;
};

export function mountGate(root: HTMLElement, config: SiteConfig, handlers: GateHandlers): void {
  const gate = document.createElement("section");
  gate.className = "gate";

  const name = config.site.partnerName.trim();
  const showName = name.length > 0 && !name.startsWith(placeholderName);

  const title = document.createElement("h1");
  title.textContent = showName ? name : config.site.birthdayLine;
  gate.append(title);

  if (showName) {
    const line = document.createElement("p");
    line.className = "line";
    line.textContent = config.site.birthdayLine;
    gate.append(line);
  }

  const button = document.createElement("button");
  button.type = "button";
  button.className = "play";
  button.textContent = config.site.playLabel;
  gate.append(button);

  button.addEventListener("click", () => {
    button.disabled = true;
    handlers.onPlay();
    const fade = gate.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: config.motion.gateFadeMs,
      easing: config.motion.easing,
      fill: "forwards",
    });
    fade.onfinish = () => {
      handlers.onFinished();
    };
  });

  root.replaceChildren(gate);
}
