export type PenguinMood = "blush" | "shy" | "annoyed" | "gift" | "party";

export type PhotoSlot = {
  image: string;
  alt: string;
  label: string;
};

export type GiftPage = "birthday" | "life" | "gallery" | "her" | "childhood" | "family" | "letter" | "hug" | "finale";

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
  pages: GiftPage[];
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
  penguinsLabel: string;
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
    letterLabel: string;
    ending: GiftPage[];
    choices: PenguinChoice[];
  };
  noteNext: string;
  birthday: {
    title: string;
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
    title: string;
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
  her: {
    title: string;
    words: string[];
    shots: PhotoSlot[];
    next: string;
  };
  childhood: {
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
  missingPhoto: "No photo here.",
  backLabel: "Back",
  menuLabel: "Menu",
  penguinsLabel: "Penguins",
  portraits: {
    blush: "/images/penguin-blush.jpg?v=3",
    shy: "/images/penguin-shy.jpg",
    annoyed: "/images/penguin-no.jpg",
    gift: "/images/penguin-gift-a.jpg",
    party: "/images/penguin-party.jpg",
  },
  clips: {
    blush: "/images/penguin-blush.mp4?v=3",
    annoyed: "/images/penguin-cry-hard.mp4?v=4",
  },
  theme: {
    page: "#090909",
    glow: "#2c2418",
    card: "#17120F",
    gold: "#806744",
    ink: "#F2EBDD",
    muted: "#A58D68",
    accent: "#C6A56B",
    accentDeep: "#A58D68",
    accentInk: "#17120F",
    pink: "#C6A56B",
    pinkSoft: "#24201C",
    fallback: "#24201C",
    finaleInk: "#F2EBDD",
    finaleBar: "#806744",
    fontDisplay: '"Caveat", "Segoe Script", cursive',
    fontBody: '"Nunito", "Segoe UI", sans-serif',
    cardRadiusPx: 28,
  },
  gate: {
    title: "This gift is for you.",
    yes: "Yes",
    no: "No",
    moods: ["blush", "shy"],
  },
  reject: {
    title: "Please don't say no.",
    retry: "Try again",
    mood: "annoyed",
  },
  picker: {
    title: "Choose a penguin",
    subtitle: "",
    letterLabel: "The letter",
    ending: ["letter", "hug", "finale"],
    choices: [
      {
        id: "one",
        image: "/images/penguin-gift-a.jpg",
        alt: "For you",
        mood: "gift",
        clip: "/images/penguin-gift-a.mp4",
        title: "For you",
        photo: {
          image: "/images/her.jpg",
          alt: "Photo of her",
          label: "",
        },
        lines: [
          "I will listen when you are tired.",
          "You do not have to pretend that you are okay.",
        ],
        verse: "",
        reference: "",
        closing: "",
        pages: ["gallery", "her"],
      },
      {
        id: "two",
        image: "/images/penguin-gift-b.jpg",
        alt: "My prayer",
        mood: "gift",
        clip: "/images/penguin-gift-b.mp4",
        title: "My prayer",
        photo: null,
        lines: [
          "I am praying for your year.",
          "For peace on the quiet days, and strength on the heavy ones.",
        ],
        verse: "",
        reference: "",
        closing: "",
        pages: ["birthday", "life"],
      },
      {
        id: "three",
        image: "/images/penguin-gift-c.jpg",
        alt: "Children of God",
        mood: "gift",
        clip: "/images/penguin-gift-c.mp4",
        title: "Children of God",
        photo: null,
        lines: [
          "God loved you first.",
        ],
        verse: "See what great love the Father has given us. We are called children of God.",
        reference: "1 John 3:1",
        closing: "You can rest in that.",
        pages: ["childhood", "family"],
      },
    ],
  },
  noteNext: "Continue",
  birthday: {
    title: "Happy birthday",
    next: "Continue",
    mood: "party",
  },
  life: {
    title: "My wish for you",
    intro: "",
    notes: [
      {
        title: "",
        lines: [
          "Sana magkaroon ka ng umaga na sa iyo lang, walang kailangang magmadali at walang kailangang puntahan. Sana may lugar kang mapadaan na magpapahinto sa iyo: isang langit, isang kalye, isang mesa, isang lugar na bago. Sana may magandang balita na dumating sa isang ordinaryong linggo, yung tipong gagaan ang buong araw. At sana may lakas ka ng loob para sa isang oo na matagal mo nang hinahawakan, at masaya kang makita kung saan ka nito dadalhin.",
        ],
        verse: "",
        reference: "",
      },
    ],
    next: "Continue",
  },
  letter: {
    title: "Happy 28th Birthday, my love",
    image: "",
    imageAlt: "Photo of her",
    label: "",
    lines: [
      "Thank You, Lord, for another year of her life. For the blessings, the lessons, the answered prayers, and the challenges that shaped her. And for letting our paths cross.",
      "Dumating tayo sa relationship na halos hindi rin natin alam kung bakit tayo nagkatagpo.",
      "It started with something I believe God placed in my heart. I followed that, and it led me to you. I still do not understand the whole reason. I am thankful I took the step.",
      "I am thankful for the ordinary days. The random conversations, the nonsense jokes, the kulitan, the little tampuhan, and the times we had nothing planned and still enjoyed each other. I hope we never lose those, even when life gets busier.",
      "It has not always been easy. We misunderstood each other, argued, and both wanted to be heard. I am thankful for what those days taught us. We are not perfect, and I hope we keep learning how to be patient with each other.",
      "Thank you for your patience when I was hard to understand. Thank you for supporting me, believing in me, listening, and reminding me I do not have to face everything alone.",
      "Most of all, thank you for praying for me. It matters that you bring my struggles and my dreams to God.",
      "I pray for you too. For your happiness, your health, your peace of mind, and the things you have been asking Him for.",
      "Patawad sa lahat ng mga nagawa ko, sa mga pagkakataong nasaktan kita, sa mga pagkukulang ko, at sa mga salitang hindi ko dapat nasabi.",
      "I am sorry for the times I did not listen well enough, and for the times I was too busy to give you the time you deserve. Being busy does not mean I love you less.",
      "Kahit maraming ginagawa, naiisip pa rin kita.",
      "I want you to feel that in the time I give, not only when I say I love you.",
      "Ang dami pa nating gustong gawin at puntahan.",
      "There is still more we want to do and see. More memories, more food to try, more pictures, more conversations, and more reasons to laugh. There will be harder days too. I hope we meet them with understanding and faith.",
      "I want us to keep God at the center, not only when things are hard, but on the good days too. I want us to remind each other to pray and to trust His timing.",
      "Yung mga dreams na pinag-uusapan pa lang natin, gusto kong maranasan natin ang mga iyon nang magkasama.",
      "When things do not go as planned, you do not have to figure them out immediately. It is okay to be tired, to rest, and to start again. You can tell me when the day is heavy. I may not always have the right words. I still want to listen.",
      "Thank you for being part of my life, and for the love you give even in ways you may not notice. I am grateful God let our paths meet. I love you. I will keep praying for you and for us, one day at a time, one prayer at a time.",
    ],
    next: "Continue",
  },
  gallery: {
    title: "Us",
    words: ["I promise to choose you on the quiet days, not only on the big ones."],
    shots: [
      { image: "/images/us-night.jpg", alt: "Photo of us at night", label: "At night." },
      { image: "/images/us-day.jpg", alt: "Photo of us", label: "" },
    ],
    next: "Continue",
  },
  her: {
    title: "You",
    words: ["Your history."],
    shots: [
      { image: "/images/her-01.jpg", alt: "Her at the overlook", label: "At the overlook." },
      { image: "/images/her-02.jpg", alt: "Her by the railing", label: "By the railing." },
      { image: "/images/her-03.jpg", alt: "A close photo of her", label: "" },
      { image: "/images/her-04.jpg", alt: "Her in a red cap", label: "The red cap." },
      { image: "/images/her-05.jpg", alt: "A portrait of her", label: "" },
      { image: "/images/her-06.jpg", alt: "Her outside", label: "" },
      { image: "/images/her-07.jpg", alt: "Her in a grey hoodie", label: "The grey hoodie." },
    ],
    next: "Continue",
  },
  childhood: {
    title: "When you were small",
    words: ["Before I knew you."],
    shots: [
      { image: "/images/childhood-01.jpg", alt: "Her as a little girl in a studio portrait", label: "A studio portrait." },
      { image: "/images/childhood-02.jpg", alt: "Her smiling as a child", label: "" },
      { image: "/images/childhood-03.jpg", alt: "Her as a baby", label: "When you were a baby." },
      { image: "/images/childhood-04.jpg", alt: "Her standing in sunglasses", label: "In sunglasses." },
      { image: "/images/childhood-05.jpg", alt: "Her as a young girl", label: "" },
      { image: "/images/childhood-06.jpg", alt: "Her as a baby on a red blanket", label: "On the red blanket." },
    ],
    next: "Continue",
  },
  family: {
    title: "Family",
    words: ["The people who love you."],
    shots: [
      { image: "/images/family-01.jpg", alt: "The family together at dinner", label: "Dinner together." },
      { image: "/images/family-02.jpg", alt: "The family at home", label: "At home." },
      { image: "/images/family-03.jpg", alt: "The family at a small celebration", label: "A small celebration." },
      { image: "/images/family-three.jpg", alt: "The family sitting together on the couch", label: "On the couch." },
      { image: "/images/family-couch.jpg", alt: "Her with the children on the couch", label: "With the children." },
      { image: "/images/family-table.jpg", alt: "The family around a birthday table", label: "Around the table." },
    ],
    next: "Continue",
  },
  hug: {
    title: "Come here.",
    line: "This hug is for you.",
    next: "Continue",
    image: "/images/penguin-party.jpg",
    clip: "/images/penguin-hug-two.mp4?v=3",
  },
  finale: {
    lines: ["I love", "you"],
  },
};
