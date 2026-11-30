import type { SiteConfig } from "../config/site.config";

export function applyTheme(config: SiteConfig): void {
  const root = document.documentElement;
  const theme = config.theme;
  const motion = config.motion;

  const set = (name: string, value: string) => {
    root.style.setProperty(name, value);
  };

  set("--background", theme.background);
  set("--text", theme.text);
  set("--accent", theme.accent);
  set("--muted", theme.muted);
  set("--fallback", theme.fallbackCard);
  set("--font-serif", theme.fontSerif);
  set("--font-mono", theme.fontMono);
  set("--frame-max-width", `${theme.frameMaxWidthPx}px`);
  set("--frame-max-height", `${theme.frameMaxHeightVh}dvh`);
  set("--frame-aspect", String(theme.frameAspect));
  set("--page-padding", `${theme.pagePaddingPx}px`);
  set("--caption-size", `${theme.captionSizePx}px`);
  set("--name-size", `${theme.nameSizePx}px`);
  set("--play-size", `${theme.playSizePx}px`);
  set("--play-min-height", `${theme.playMinHeightPx}px`);
  set("--play-pad-x", `${theme.playPadXPx}px`);
  set("--play-pad-y", `${theme.playPadYPx}px`);
  set("--play-radius", `${theme.playRadiusPx}px`);
  set("--play-border", `${theme.playBorderPx}px`);
  set("--caption-gap", `${theme.captionGapPx}px`);
  set("--gate-gap", `${theme.gateGapPx}px`);
  set("--name-tracking", theme.nameLetterSpacing);
  set("--terminal", theme.terminal);
  set("--terminal-border", theme.terminalBorder);
  set("--terminal-radius", `${theme.terminalRadiusPx}px`);
  set("--terminal-bar", `${theme.terminalBarPx}px`);
  set("--dot-size", `${theme.dotSizePx}px`);
  set("--dot-gap", `${theme.dotGapPx}px`);
  set("--exit-ms", `${motion.exitMs}ms`);
  set("--easing", motion.easing);

  document.title = config.site.birthdayLine;

  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) {
    themeColor.setAttribute("content", theme.background);
    return;
  }

  const meta = document.createElement("meta");
  meta.name = "theme-color";
  meta.content = theme.background;
  document.head.append(meta);
}
