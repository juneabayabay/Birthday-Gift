import type { PenguinMood } from "../content/gift";

let serial = 0;

function heart(cx: number, cy: number, delay: string): string {
  return `
    <path class="float-heart" style="animation-delay:${delay}" fill="#f48fb4" d="
      M ${cx} ${cy + 9}
      C ${cx - 9} ${cy + 1}, ${cx - 10} ${cy - 8}, ${cx - 4} ${cy - 10}
      C ${cx - 1} ${cy - 11}, ${cx} ${cy - 8}, ${cx} ${cy - 7}
      C ${cx} ${cy - 8}, ${cx + 1} ${cy - 11}, ${cx + 4} ${cy - 10}
      C ${cx + 10} ${cy - 8}, ${cx + 9} ${cy + 1}, ${cx} ${cy + 9}
      Z"/>
  `;
}

function face(mood: PenguinMood): string {
  if (mood === "annoyed") {
    return `
      <path d="M86 124 q14 -12 24 0" fill="none" stroke="#3a3140" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M132 118 q14 -6 26 2" fill="none" stroke="#3a3140" stroke-width="3.5" stroke-linecap="round"/>
      <g class="penguin-eyes">
        <ellipse cx="98" cy="140" rx="8" ry="9" fill="#2c2633"/>
        <ellipse cx="146" cy="140" rx="8" ry="9" fill="#2c2633"/>
        <circle cx="95" cy="136" r="2.6" fill="#fff"/>
        <circle cx="143" cy="136" r="2.6" fill="#fff"/>
      </g>
      <path d="M112 172 q10 2 18 -7" fill="none" stroke="#d9896a" stroke-width="3" stroke-linecap="round"/>
    `;
  }
  if (mood === "shy") {
    return `
      <g class="penguin-eyes">
        <ellipse cx="98" cy="142" rx="8" ry="9" fill="#2c2633"/>
        <ellipse cx="146" cy="142" rx="8" ry="9" fill="#2c2633"/>
        <circle cx="95" cy="138" r="2.6" fill="#fff"/>
        <circle cx="143" cy="138" r="2.6" fill="#fff"/>
      </g>
      <ellipse cx="74" cy="156" rx="16" ry="11" fill="#fffdfb"/>
      <ellipse cx="166" cy="156" rx="16" ry="11" fill="#fffdfb"/>
    `;
  }
  if (mood === "gift") {
    return `
      <g class="penguin-eyes">
        <ellipse cx="98" cy="136" rx="9" ry="10" fill="#2c2633"/>
        <ellipse cx="146" cy="136" rx="9" ry="10" fill="#2c2633"/>
        <circle cx="95" cy="132" r="3" fill="#fff"/>
        <circle cx="143" cy="132" r="3" fill="#fff"/>
      </g>
      <path d="M110 162 q12 10 24 0" fill="none" stroke="#3a3140" stroke-width="3" stroke-linecap="round"/>
    `;
  }
  return `
    <path d="M84 136 q16 16 30 0" fill="none" stroke="#3a3140" stroke-width="4" stroke-linecap="round"/>
    <path d="M130 136 q16 16 30 0" fill="none" stroke="#3a3140" stroke-width="4" stroke-linecap="round"/>
    <path d="M108 166 q14 10 28 0" fill="none" stroke="#3a3140" stroke-width="3" stroke-linecap="round"/>
  `;
}

function prop(mood: PenguinMood, id: string): string {
  if (mood === "blush") {
    return `${heart(42, 78, "0s")}${heart(188, 92, "1s")}${heart(200, 52, "1.7s")}`;
  }
  if (mood === "gift") {
    return `
      <rect x="84" y="168" width="72" height="52" rx="10" fill="url(#${id}-gift)"/>
      <path d="M120 168 v52" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
      <path d="M84 190 h72" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
      <path d="M120 168 c-14 -20 -36 -16 -26 2 c10 6 20 2 26 -2z" fill="#fff"/>
      <path d="M120 168 c14 -20 36 -16 26 2 c-10 6 -20 2 -26 -2z" fill="#fff"/>
    `;
  }
  if (mood === "party") {
    return `
      <path d="M102 64 l18 -40 18 40z" fill="url(#${id}-hat)"/>
      <circle cx="120" cy="20" r="7" fill="#f7b7c8"/>
      <rect x="168" y="150" width="50" height="32" rx="8" fill="#f7d5e4"/>
      <rect x="174" y="140" width="38" height="14" rx="6" fill="#d7eef8"/>
      <rect x="190" y="122" width="6" height="22" rx="3" fill="#f3a15c"/>
      <circle cx="193" cy="118" r="5" fill="#ff8a4a"/>
      ${heart(46, 70, "0.4s")}
    `;
  }
  return "";
}

export function penguinMarkup(mood: PenguinMood): string {
  const id = `pg${serial++}`;
  return `
    <svg class="penguin" viewBox="0 0 240 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="${id}-body" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stop-color="#6d6578"/>
          <stop offset="48%" stop-color="#3c3644"/>
          <stop offset="100%" stop-color="#241f2b"/>
        </radialGradient>
        <radialGradient id="${id}-belly" cx="38%" cy="32%" r="72%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="62%" stop-color="#fff8f5"/>
          <stop offset="100%" stop-color="#f4d5e0"/>
        </radialGradient>
        <linearGradient id="${id}-beak" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffd7a8"/>
          <stop offset="100%" stop-color="#ef8638"/>
        </linearGradient>
        <radialGradient id="${id}-blush" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ff8eaf"/>
          <stop offset="70%" stop-color="#ff8eaf" stop-opacity="0.15"/>
          <stop offset="100%" stop-color="#ff8eaf" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="${id}-gift" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f8c4d6"/>
          <stop offset="100%" stop-color="#e789ab"/>
        </linearGradient>
        <linearGradient id="${id}-hat" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#b7e4f6"/>
          <stop offset="100%" stop-color="#6eb8d8"/>
        </linearGradient>
      </defs>
      <ellipse cx="120" cy="138" rx="84" ry="90" fill="url(#${id}-body)"/>
      <ellipse cx="46" cy="162" rx="18" ry="28" fill="url(#${id}-body)" transform="rotate(-32 46 162)"/>
      <ellipse cx="194" cy="162" rx="18" ry="28" fill="url(#${id}-body)" transform="rotate(32 194 162)"/>
      <ellipse cx="96" cy="78" rx="30" ry="16" fill="#ffffff" opacity="0.16"/>
      <ellipse cx="120" cy="158" rx="58" ry="68" fill="url(#${id}-belly)"/>
      <ellipse cx="100" cy="128" rx="26" ry="16" fill="#ffffff" opacity="0.55"/>
      <ellipse cx="92" cy="224" rx="26" ry="12" fill="url(#${id}-beak)"/>
      <ellipse cx="150" cy="224" rx="26" ry="12" fill="url(#${id}-beak)"/>
      <ellipse cx="120" cy="154" rx="14" ry="10" fill="url(#${id}-beak)"/>
      <ellipse cx="76" cy="160" rx="18" ry="12" fill="url(#${id}-blush)"/>
      <ellipse cx="164" cy="160" rx="18" ry="12" fill="url(#${id}-blush)"/>
      ${face(mood)}
      ${prop(mood, id)}
    </svg>
  `;
}

export function bearMarkup(): string {
  return `
    <svg viewBox="0 0 240 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="78" cy="78" rx="26" ry="24" fill="#f0c14a"/>
      <ellipse cx="162" cy="78" rx="26" ry="24" fill="#f0c14a"/>
      <ellipse cx="78" cy="80" rx="12" ry="11" fill="#f8df8a"/>
      <ellipse cx="162" cy="80" rx="12" ry="11" fill="#f8df8a"/>
      <ellipse cx="120" cy="128" rx="62" ry="56" fill="#f0c14a"/>
      <ellipse cx="104" cy="108" rx="22" ry="14" fill="#fff" opacity="0.28"/>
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
