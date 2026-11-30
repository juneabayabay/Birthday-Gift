export type Scene = {
  id: string;
  image: string;
  caption: string;
  alt?: string;
  assembleMs?: number;
  holdMs?: number;
  exitMs?: number;
};

export type SiteConfig = {
  site: {
    partnerName: string;
    birthdayLine: string;
    openingLines: string[];
    closingLetter: string[];
    playLabel: string;
    replayLabel: string;
  };
  theme: {
    background: string;
    text: string;
    accent: string;
    muted: string;
    fallbackCard: string;
    fontSerif: string;
    fontMono: string;
    frameMaxWidthPx: number;
    frameMaxHeightVh: number;
    frameAspect: number;
    pagePaddingPx: number;
    captionSizePx: number;
    nameSizePx: number;
    playSizePx: number;
    playMinHeightPx: number;
    playPadXPx: number;
    playPadYPx: number;
    playRadiusPx: number;
    playBorderPx: number;
    captionGapPx: number;
    gateGapPx: number;
    nameLetterSpacing: string;
  };
  motion: {
    assembleMs: number;
    holdMs: number;
    exitMs: number;
    openingHoldMs: number;
    gateFadeMs: number;
    easing: string;
  };
  assembly: {
    glyphSet: string;
    fontSizePx: number;
    columnCount: number;
    rowCount: number;
    glyphColor: string;
    minLuminance: number;
    scatterPx: number;
    staggerPortion: number;
    photoRevealStart: number;
    glyphFadeStart: number;
    maxDevicePixelRatio: number;
  };
  audio: {
    src: string;
    volume: number;
    fadeOutMs: number;
  };
  scenes: Scene[];
};

export const siteConfig: SiteConfig = {
  site: {
    partnerName: "",
    birthdayLine: "Happy birthday",
    openingLines: [
      "I made you something.",
      "Every one of these is a day I still feel.",
    ],
    closingLetter: ["Happy birthday.", "I love you.", "REPLACE_WITH_HIS_LETTER"],
    playLabel: "Play",
    replayLabel: "Play again",
  },
  theme: {
    background: "#0e0c0b",
    text: "#f4efe8",
    accent: "#d7a56a",
    muted: "#b7ab9f",
    fallbackCard: "#2c261f",
    fontSerif: 'Georgia, "Iowan Old Style", "Palatino Linotype", serif',
    fontMono: '"Courier New", ui-monospace, monospace',
    frameMaxWidthPx: 420,
    frameMaxHeightVh: 72,
    frameAspect: 600 / 804,
    pagePaddingPx: 24,
    captionSizePx: 18,
    nameSizePx: 52,
    playSizePx: 18,
    playMinHeightPx: 48,
    playPadXPx: 32,
    playPadYPx: 12,
    playRadiusPx: 999,
    playBorderPx: 1,
    captionGapPx: 20,
    gateGapPx: 32,
    nameLetterSpacing: "0.01em",
  },
  motion: {
    assembleMs: 2200,
    holdMs: 4000,
    exitMs: 800,
    openingHoldMs: 4000,
    gateFadeMs: 420,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
  assembly: {
    glyphSet: "01{}[]();=+-*/<>.",
    fontSizePx: 18,
    columnCount: 24,
    rowCount: 30,
    glyphColor: "#f4efe8",
    minLuminance: 0.2,
    scatterPx: 30,
    staggerPortion: 0.38,
    photoRevealStart: 0.38,
    glyphFadeStart: 0.62,
    maxDevicePixelRatio: 2,
  },
  audio: {
    src: "/audio/theme.mp3",
    volume: 0.75,
    fadeOutMs: 1800,
  },
  scenes: [
    {
      id: "night",
      image: "/images/01.png",
      caption: "",
      alt: "The two of you at night",
    },
  ],
};
