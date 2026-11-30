import type { PenguinMood } from "../content/gift";

function heart(x: number, y: number, scale: number): string {
  return `<path transform="translate(${x} ${y}) scale(${scale})" d="M0 8 C-7 2 -8 -4 -3 -6 C-1 -7 0 -5 0 -4 C0 -5 1 -7 3 -6 C8 -4 7 2 0 8 Z" fill="#f4b4c8"/>`;
}

function face(mood: PenguinMood): string {
  if (mood === "annoyed") {
    return `
      <path d="M86 118 q12 -10 20 0" fill="none" stroke="#3a3140" stroke-width="3" stroke-linecap="round"/>
      <path d="M128 114 q12 -6 22 2" fill="none" stroke="#3a3140" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="96" cy="132" rx="7" ry="8" fill="#3a3140"/>
      <ellipse cx="142" cy="132" rx="7" ry="8" fill="#3a3140"/>
      <circle cx="94" cy="130" r="2" fill="#fff"/>
      <circle cx="140" cy="130" r="2" fill="#fff"/>
      <path d="M108 156 q12 2 22 -6" fill="none" stroke="#e39a62" stroke-width="3" stroke-linecap="round"/>
    `;
  }
  if (mood === "shy") {
    return `
      <ellipse cx="96" cy="132" rx="6" ry="7" fill="#3a3140"/>
      <ellipse cx="144" cy="132" rx="6" ry="7" fill="#3a3140"/>
      <circle cx="94" cy="130" r="2" fill="#fff"/>
      <circle cx="142" cy="130" r="2" fill="#fff"/>
      <ellipse cx="78" cy="146" rx="12" ry="7" fill="#f7b7c8"/>
      <ellipse cx="162" cy="146" rx="12" ry="7" fill="#f7b7c8"/>
      <ellipse cx="78" cy="150" rx="14" ry="10" fill="#fffaf6"/>
      <ellipse cx="162" cy="150" rx="14" ry="10" fill="#fffaf6"/>
    `;
  }
  if (mood === "gift") {
    return `
      <ellipse cx="96" cy="130" rx="7" ry="8" fill="#3a3140"/>
      <ellipse cx="144" cy="130" rx="7" ry="8" fill="#3a3140"/>
      <circle cx="94" cy="128" r="2.2" fill="#fff"/>
      <circle cx="142" cy="128" r="2.2" fill="#fff"/>
      <path d="M108 150 q12 10 24 0" fill="none" stroke="#3a3140" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="78" cy="144" rx="11" ry="6" fill="#f7b7c8"/>
      <ellipse cx="162" cy="144" rx="11" ry="6" fill="#f7b7c8"/>
    `;
  }
  return `
    <path d="M82 128 q14 12 26 0" fill="none" stroke="#3a3140" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M132 128 q14 12 26 0" fill="none" stroke="#3a3140" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M108 152 q12 8 24 0" fill="none" stroke="#3a3140" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="78" cy="144" rx="11" ry="6" fill="#f7b7c8"/>
    <ellipse cx="162" cy="144" rx="11" ry="6" fill="#f7b7c8"/>
  `;
}

function prop(mood: PenguinMood): string {
  if (mood === "blush") {
    return `${heart(36, 78, 1.15)}${heart(186, 96, 1)} ${heart(198, 58, 0.75)}`;
  }
  if (mood === "gift") {
    return `
      <rect x="86" y="168" width="68" height="50" rx="8" fill="#f3b4c9"/>
      <path d="M120 168 v50" stroke="#fff" stroke-width="7"/>
      <path d="M86 190 h68" stroke="#fff" stroke-width="7"/>
      <path d="M120 168 c-12 -18 -32 -14 -24 2 c8 5 18 2 24 -2z" fill="#fff"/>
      <path d="M120 168 c12 -18 32 -14 24 2 c-8 5 -18 2 -24 -2z" fill="#fff"/>
    `;
  }
  if (mood === "party") {
    return `
      <path d="M104 58 l16 -36 16 36z" fill="#8fd0ea"/>
      <circle cx="120" cy="18" r="6" fill="#f7b7c8"/>
      <rect x="168" y="156" width="48" height="30" rx="8" fill="#f7d5e4"/>
      <rect x="174" y="146" width="36" height="14" rx="6" fill="#d7eef8"/>
      <rect x="188" y="128" width="6" height="22" rx="3" fill="#f3a15c"/>
      <circle cx="191" cy="124" r="5" fill="#ff8a4a"/>
    `;
  }
  return "";
}

export function penguinMarkup(mood: PenguinMood): string {
  return `
    <svg viewBox="0 0 240 270" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="120" cy="236" rx="54" ry="10" fill="#ead7e2"/>
      <ellipse cx="92" cy="228" rx="26" ry="12" fill="#f3a15c"/>
      <ellipse cx="150" cy="228" rx="26" ry="12" fill="#f3a15c"/>
      <ellipse cx="120" cy="146" rx="78" ry="90" fill="#3f3a46"/>
      <ellipse cx="58" cy="162" rx="18" ry="30" fill="#322e3a" transform="rotate(-22 58 162)"/>
      <ellipse cx="182" cy="162" rx="18" ry="30" fill="#322e3a" transform="rotate(22 182 162)"/>
      <ellipse cx="120" cy="164" rx="52" ry="64" fill="#fffdfb"/>
      <ellipse cx="120" cy="146" rx="16" ry="11" fill="#f3a15c"/>
      ${face(mood)}
      ${prop(mood)}
    </svg>
  `;
}

export function bearMarkup(): string {
  return `
    <svg viewBox="0 0 240 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      ${heart(46, 36, 0.8)}
      ${heart(176, 28, 0.7)}
      ${heart(196, 78, 0.55)}
      <ellipse cx="120" cy="196" rx="46" ry="8" fill="#ead7e2"/>
      <ellipse cx="78" cy="78" rx="26" ry="24" fill="#f0c14a"/>
      <ellipse cx="162" cy="78" rx="26" ry="24" fill="#f0c14a"/>
      <ellipse cx="78" cy="80" rx="12" ry="11" fill="#f8df8a"/>
      <ellipse cx="162" cy="80" rx="12" ry="11" fill="#f8df8a"/>
      <ellipse cx="120" cy="128" rx="62" ry="56" fill="#f0c14a"/>
      <ellipse cx="120" cy="142" rx="34" ry="28" fill="#f8df8a"/>
      <ellipse cx="100" cy="118" rx="6" ry="7" fill="#3a3140"/>
      <ellipse cx="140" cy="118" rx="6" ry="7" fill="#3a3140"/>
      <circle cx="98" cy="116" r="2" fill="#fff"/>
      <circle cx="138" cy="116" r="2" fill="#fff"/>
      <ellipse cx="120" cy="132" rx="8" ry="6" fill="#e39a62"/>
      <path d="M108 140 q12 8 24 0" fill="none" stroke="#3a3140" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="58" cy="150" rx="22" ry="16" fill="#fff" transform="rotate(-24 58 150)"/>
      <ellipse cx="182" cy="150" rx="22" ry="16" fill="#fff" transform="rotate(24 182 150)"/>
    </svg>
  `;
}

export function duckMarkup(): string {
  return `
    <svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="46" cy="58" rx="26" ry="18" fill="#ffe56a"/>
      <circle cx="48" cy="36" r="16" fill="#ffe56a"/>
      <circle cx="54" cy="33" r="2.4" fill="#3a3140"/>
      <ellipse cx="64" cy="38" rx="8" ry="5" fill="#f3a15c"/>
      <path d="M36 20 l8 -12 8 14z" fill="#9fd7ef"/>
    </svg>
  `;
}
