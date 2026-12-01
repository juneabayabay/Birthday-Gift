export type PenguinMood = "blush" | "shy" | "annoyed" | "gift" | "party";

export type PhotoSlot = {
  image: string;
  alt: string;
  label: string;
};

export type PenguinChoice = {
  id: string;
  image: string;
  alt: string;
  mood: PenguinMood;
  clip?: string;
  title: string;
  photo: PhotoSlot | null;
  lines: string[];
  verse: string;
  reference: string;
  closing: string;
};

export type GiftTheme = {
  page: string;
  glow: string;
  card: string;
  gold: string;
  ink: string;
  muted: string;
  accent: string;
  accentDeep: string;
  accentInk: string;
  pink: string;
  pinkSoft: string;
  fallback: string;
  finaleInk: string;
  finaleBar: string;
  fontDisplay: string;
  fontBody: string;
  cardRadiusPx: number;
};

export type LifeNote = {
  title: string;
  lines: string[];
  verse: string;
  reference: string;
};

export type GiftContent = {
  pageTitle: string;
  missingPhoto: string;
  backLabel: string;
  menuLabel: string;
  portraits: Record<PenguinMood, string>;
  clips: Partial<Record<PenguinMood, string>>;
  theme: GiftTheme;
  gate: {
    title: string;
    yes: string;
    no: string;
    moods: PenguinMood[];
  };
  reject: {
    title: string;
    retry: string;
    mood: PenguinMood;
  };
  picker: {
    title: string;
    subtitle: string;
    choices: PenguinChoice[];
  };
  noteNext: string;
  birthday: {
    title: string;
    wish: string;
    next: string;
    mood: PenguinMood;
  };
  life: {
    title: string;
    intro: string;
    notes: LifeNote[];
    next: string;
  };
  letter: {
    image: string;
    imageAlt: string;
    label: string;
    lines: string[];
    next: string;
  };
  gallery: {
    title: string;
    words: string[];
    shots: PhotoSlot[];
    next: string;
  };
  family: {
    title: string;
    words: string[];
    shots: PhotoSlot[];
    next: string;
  };
  question: {
    title: string;
    date: string;
    shots: PhotoSlot[];
    next: string;
  };
  hug: {
    title: string;
    line: string;
    next: string;
    image: string;
    clip: string;
  };
  finale: {
    lines: string[];
  };
};

export const gift: GiftContent = {
  pageTitle: "Happy birthday",
  missingPhoto: "Add a photo",
  backLabel: "Back",
  menuLabel: "Menu",
  portraits: {
    blush: "/images/penguin-blush.jpg",
    shy: "/images/penguin-shy.jpg",
    annoyed: "/images/penguin-no.jpg",
    gift: "/images/penguin-gift-a.jpg",
    party: "/images/penguin-party.jpg",
  },
  clips: {
    blush: "/images/penguin-blush.mp4?v=2",
    annoyed: "/images/penguin-cry-hard.mp4",
  },
  theme: {
    page: "#2a1822",
    glow: "#c47b8a",
    card: "#fff8f4",
    gold: "#e6c9a2",
    ink: "#2b241f",
    muted: "#8d4d5e",
    accent: "#d4534a",
    accentDeep: "#a33b34",
    accentInk: "#fffaf8",
    pink: "#a84868",
    pinkSoft: "#f8e7ec",
    fallback: "#f6e4ea",
    finaleInk: "#e7b5a4",
    finaleBar: "#c47b8a",
    fontDisplay: '"Caveat", "Segoe Script", cursive',
    fontBody: '"Nunito", "Segoe UI", sans-serif',
    cardRadiusPx: 28,
  },
  gate: {
    title: "Pls accept the gift",
    yes: "Yes",
    no: "No",
    moods: ["blush", "shy"],
  },
  reject: {
    title: "Why did you click no!",
    retry: "Try again",
    mood: "annoyed",
  },
  picker: {
    title: "Choose a penguin",
    subtitle: "Each one has something special to say",
    choices: [
      {
        id: "one",
        image: "/images/penguin-gift-a.jpg",
        alt: "First penguin",
        mood: "gift",
        clip: "/images/penguin-gift-a.mp4",
        title: "Happy birthday",
        photo: {
          image: "/images/her.jpg",
          alt: "Her photo",
          label: "",
        },
        lines: [
          "You are special to me.",
          "I love you.",
        ],
        verse: "",
        reference: "",
        closing: "",
      },
      {
        id: "two",
        image: "/images/penguin-gift-b.jpg",
        alt: "Second penguin",
        mood: "gift",
        clip: "/images/penguin-gift-b.mp4",
        title: "My wish",
        photo: null,
        lines: [
          "I want your heart to be happy this year.",
          "You are not alone. I am with you.",
        ],
        verse: "",
        reference: "",
        closing: "",
      },
      {
        id: "three",
        image: "/images/penguin-gift-c.jpg",
        alt: "Third penguin",
        mood: "gift",
        clip: "/images/penguin-gift-c.mp4",
        title: "Children of God",
        photo: null,
        lines: [
          "Your life is precious to God.",
        ],
        verse: "See what great love the Father has given us. We are called children of God.",
        reference: "1 John 3:1",
        closing: "You can trust Him.",
      },
    ],
  },
  noteNext: "Click me",
  birthday: {
    title: "Happy birthday",
    wish: "Make a wish",
    next: "Click me",
    mood: "party",
  },
  life: {
    title: "For your life",
    intro: "A few words from me.",
    notes: [
      {
        title: "Faith",
        lines: [
          "Keep your eyes on the Lord.",
          "He is faithful on quiet days and on hard days.",
        ],
        verse: "",
        reference: "",
      },
      {
        title: "Wisdom",
        lines: [
          "When you do not know the way, ask God.",
          "He gives wisdom with love.",
        ],
        verse: "Trust the Lord with all your heart.",
        reference: "Proverbs 3:5",
      },
      {
        title: "Your best",
        lines: [
          "I pray the best for you this year.",
          "May your days be kind and your heart be glad.",
        ],
        verse: "",
        reference: "",
      },
      {
        title: "Hard days",
        lines: [
          "Challenges will come. That is part of life.",
          "You can stand. The Lord is your strength, and I am here.",
        ],
        verse: "",
        reference: "",
      },
      {
        title: "How to live",
        lines: [
          "Live one day at a time.",
          "Choose hope, be kind, and walk with God.",
        ],
        verse: "",
        reference: "",
      },
    ],
    next: "Click me",
  },
  letter: {
    image: "",
    imageAlt: "Her photo",
    label: "REPLACE_WITH_A_LABEL",
    lines: [
      "REPLACE_WITH_A_LINE",
      "REPLACE_WITH_A_LINE",
      "REPLACE_WITH_A_LINE",
    ],
    next: "Click me",
  },
  gallery: {
    title: "Us",
    words: ["You and me."],
    shots: [
      { image: "/images/us-night.jpg", alt: "The two of us at night", label: "" },
      { image: "/images/us-day.jpg", alt: "The two of us", label: "" },
    ],
    next: "Click me",
  },
  family: {
    title: "Family",
    words: ["The people who love you."],
    shots: [
      { image: "/images/family-couch.jpg", alt: "Her family on the couch", label: "" },
      { image: "/images/family-table.jpg", alt: "Her family together", label: "" },
      { image: "/images/family-three.jpg", alt: "Her family at home", label: "" },
    ],
    next: "Click me",
  },
  question: {
    title: "Will you be mine?",
    date: "REPLACE_WITH_A_DATE",
    shots: [
      { image: "", alt: "Photo one", label: "" },
      { image: "", alt: "Photo two", label: "" },
      { image: "", alt: "Photo three", label: "" },
      { image: "", alt: "Photo four", label: "" },
      { image: "", alt: "Photo five", label: "" },
    ],
    next: "Click me",
  },
  hug: {
    title: "A hug for you",
    line: "From me.",
    next: "Click me",
    image: "/images/penguin-party.jpg",
    clip: "/images/penguin-hug-two.mp4",
  },
  finale: {
    lines: ["I love", "you"],
  },
};
