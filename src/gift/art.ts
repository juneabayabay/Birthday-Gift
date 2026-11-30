import type { PenguinMood } from "../content/gift";

function eyes(mood: PenguinMood): string {
  if (mood === "annoyed") {
    return `
      <path d="M78 118 q10 -8 18 0" fill="none" stroke="#2b241f" stroke-width="3" stroke-linecap="round"/>
      <circle cx="86" cy="128" r="3.2" fill="#2b241f"/>
      <circle cx="124" cy="128" r="3.2" fill="#2b241f"/>
      <path d="M100 142 q10 4 18 -2" fill="none" stroke="#e39a62" stroke-width="3" stroke-linecap="round"/>
    `;
  }
  if (mood === "shy") {
    return `
      <circle cx="90" cy="126" r="3" fill="#2b241f"/>
      <circle cx="130" cy="126" r="3" fill="#2b241f"/>
      <ellipse cx="72" cy="140" rx="12" ry="7" fill="#f6b7c6"/>
      <ellipse cx="148" cy="140" rx="12" ry="7" fill="#f6b7c6"/>
      <path d="M78 150 q12 16 8 28" fill="none" stroke="#f4f1ea" stroke-width="8" stroke-linecap="round"/>
      <path d="M142 150 q-12 16 -8 28" fill="none" stroke="#f4f1ea" stroke-width="8" stroke-linecap="round"/>
    `;
  }
  if (mood === "blush" || mood === "party") {
    return `
      <path d="M78 124 q12 10 22 0" fill="none" stroke="#2b241f" stroke-width="3" stroke-linecap="round"/>
      <path d="M120 124 q12 10 22 0" fill="none" stroke="#2b241f" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="74" cy="138" rx="10" ry="6" fill="#f6b7c6"/>
      <ellipse cx="146" cy="138" rx="10" ry="6" fill="#f6b7c6"/>
    `;
  }
  return `
    <circle cx="90" cy="124" r="3.4" fill="#2b241f"/>
    <circle cx="130" cy="124" r="3.4" fill="#2b241f"/>
    <path d="M100 138 q10 8 20 0" fill="none" stroke="#2b241f" stroke-width="2.5" stroke-linecap="round"/>
    <ellipse cx="74" cy="136" rx="10" ry="6" fill="#f6b7c6"/>
    <ellipse cx="146" cy="136" rx="10" ry="6" fill="#f6b7c6"/>
  `;
}

function prop(mood: PenguinMood): string {
  if (mood === "blush") {
    return `
      <path d="M46 78 c8 8 8 16 0 22 c-8 -6 -8 -14 0 -22z" fill="#f6b7c6"/>
      <path d="M168 96 c8 8 8 16 0 22 c-8 -6 -8 -14 0 -22z" fill="#f6b7c6"/>
      <path d="M176 64 c6 6 6 12 0 16 c-6 -4 -6 -10 0 -16z" fill="#f6b7c6"/>
    `;
  }
  if (mood === "gift") {
    return `
      <rect x="78" y="154" width="64" height="46" rx="6" fill="#f4b6cb"/>
      <path d="M110 154 v46" stroke="#fff" stroke-width="6"/>
      <path d="M78 172 h64" stroke="#fff" stroke-width="6"/>
      <path d="M110 154 c-10 -16 -28 -12 -22 2 c8 4 16 2 22 -2z" fill="#fff"/>
      <path d="M110 154 c10 -16 28 -12 22 2 c-8 4 -16 2 -22 -2z" fill="#fff"/>
    `;
  }
  if (mood === "party") {
    return `
      <path d="M96 62 l18 -34 18 34z" fill="#7ec8e3"/>
      <circle cx="114" cy="24" r="5" fill="#f6b7c6"/>
      <rect x="148" y="150" width="46" height="28" rx="6" fill="#f7d7e4"/>
      <rect x="154" y="142" width="34" height="12" rx="4" fill="#c9e7f5"/>
      <rect x="168" y="124" width="6" height="22" rx="2" fill="#f0a05a"/>
      <circle cx="171" cy="120" r="5" fill="#ff8a4a"/>
    `;
  }
  return "";
}

export function penguinMarkup(mood: PenguinMood): string {
  return `
    <svg viewBox="0 0 220 250" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="110" cy="158" rx="64" ry="72" fill="#f6f1ea" stroke="#e7ddd2" stroke-width="3"/>
      <path d="M72 128 Q110 62 148 128 Q150 150 110 142 Q70 150 72 128 Z" fill="#3d3834"/>
      <ellipse cx="110" cy="178" rx="30" ry="34" fill="#fff"/>
      <ellipse cx="86" cy="214" rx="20" ry="9" fill="#f0a05a"/>
      <ellipse cx="136" cy="214" rx="20" ry="9" fill="#f0a05a"/>
      <ellipse cx="110" cy="132" rx="11" ry="7" fill="#f0a05a"/>
      ${eyes(mood)}
      ${prop(mood)}
    </svg>
  `;
}

export function bearMarkup(): string {
  return `
    <svg viewBox="0 0 220 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M70 70 c14 -28 40 -20 48 2" fill="none" stroke="#f6b7c6" stroke-width="8" stroke-linecap="round"/>
      <path d="M150 66 c8 20 28 22 36 4" fill="none" stroke="#f6b7c6" stroke-width="8" stroke-linecap="round"/>
      <circle cx="78" cy="78" r="22" fill="#f0c14a"/>
      <circle cx="142" cy="78" r="22" fill="#f0c14a"/>
      <circle cx="78" cy="78" r="10" fill="#f7d77a"/>
      <circle cx="142" cy="78" r="10" fill="#f7d77a"/>
      <ellipse cx="110" cy="118" rx="58" ry="50" fill="#f0c14a"/>
      <ellipse cx="110" cy="132" rx="28" ry="22" fill="#f7d77a"/>
      <circle cx="96" cy="112" r="4" fill="#2b241f"/>
      <circle cx="124" cy="112" r="4" fill="#2b241f"/>
      <ellipse cx="110" cy="124" rx="7" ry="5" fill="#e39a62"/>
      <path d="M40 150 q20 -28 36 -6 q8 16 -6 22z" fill="#fff"/>
      <path d="M168 146 q18 -20 34 2 q2 18 -20 16z" fill="#fff"/>
    </svg>
  `;
}

export function duckMarkup(): string {
  return `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="40" cy="50" rx="24" ry="18" fill="#ffe56a"/>
      <circle cx="40" cy="30" r="14" fill="#ffe56a"/>
      <circle cx="46" cy="28" r="2" fill="#2b241f"/>
      <path d="M50 32 q10 2 8 8 q-10 0 -8 -8z" fill="#f0a05a"/>
      <path d="M30 16 l8 -10 6 12z" fill="#9fd7ef"/>
    </svg>
  `;
}
