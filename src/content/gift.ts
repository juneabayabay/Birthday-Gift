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
    hugLabel: string;
    ending: GiftPage[];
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
    hugLabel: "A hug",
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
    wish: "Make a wish",
    next: "Continue",
    mood: "party",
  },
  life: {
    title: "For your life",
    intro: "",
    notes: [
      {
        title: "Wisdom",
        lines: [
          "You do not have to know every step.",
          "Ask Him. He leads you with love.",
        ],
        verse: "Trust the Lord with all your heart.",
        reference: "Proverbs 3:5",
      },
      {
        title: "Your best",
        lines: [
          "Do what you can today.",
          "That is enough.",
        ],
        verse: "",
        reference: "",
      },
      {
        title: "Hard days",
        lines: [
          "Some days will be heavy.",
          "You can stop and breathe.",
          "You do not have to solve them all today.",
        ],
        verse: "",
        reference: "",
      },
      {
        title: "Ordinary days",
        lines: [
          "Most days will be ordinary.",
          "Live them with kindness, and keep God close.",
        ],
        verse: "",
        reference: "",
      },
    ],
    next: "Continue",
  },
  letter: {
    image: "",
    imageAlt: "Photo of her",
    label: "",
    lines: [
      "Happy 28th Birthday, my love! ❤️",
      "First of all, I want to thank God for your life. Thank You, Lord, for giving her another year to live, grow, and experience more of what life has to offer. Thank You for all the blessings, lessons, answered prayers, and even the challenges that helped shape her into the person she is today. And most especially, thank You for allowing our paths to cross.",
      "You know, sometimes I still wonder how we ended up in each other's lives. Dumating tayo sa relationship na halos hindi rin natin alam kung bakit tayo nagkatagpo. We didn't really know what was waiting for us or where this journey would take us. We were just two people who somehow found their way into each other's lives.",
      "But one thing I'll always remember is that it started with something I believe God placed in my heart. I followed what I believed was His direction, and somehow, it led me to you. I may not fully understand His purpose, but I'm thankful that I took that step and that we got to know each other.",
      "As time goes by, I realize that not everything meaningful in life happens according to our plans. Sometimes, God brings people into our lives in unexpected ways, and we only understand their importance as time passes.",
      "And look at us now. We've come this far, creating memories, learning about each other, and experiencing things that we probably never imagined when we first met.",
      "Looking back, I'm thankful for all the memories we've shared. Not just the big moments, but even the simple ones. Our random conversations, nonsense jokes, kulitan, little tampuhans, and those times when we laughed at things that probably weren't even that funny. I appreciate even the moments when we didn't have anything special planned but still enjoyed each other's company.",
      "I hope we never lose those little things. I hope that even when life gets busier and we have more responsibilities, we still find time to laugh, talk about our day, and enjoy each other's presence.",
      "Of course, our relationship hasn't always been easy. We've had misunderstandings, arguments, and moments when we struggled to understand each other. There were times when emotions got in the way, when we both wanted to be heard, and when things became more difficult than they should have been.",
      "I'm sure we've both had moments when we felt hurt, disappointed, or tired. But despite those moments, I'm thankful for the lessons we've learned along the way.",
      "I don't want to remember our relationship only because of the happy memories. I also want to remember how we handled the difficult times and how those experiences taught us to become more patient and understanding. I know we're not perfect, and we still have a lot to learn about each other. But I hope we never stop making an effort to understand and love each other better.",
      "And I want you to know how thankful I am for you.",
      "Thank you for your patience, especially during the times when I wasn't easy to understand. Thank you for supporting me, believing in me, and being there even when things weren't going well. Thank you for listening to me, encouraging me, and reminding me that I don't have to face everything alone.",
      "Most especially, thank you for always praying for me. I may not always say it, but knowing that you include me in your prayers means a lot. It's comforting to know that someone remembers my struggles, my dreams, and the things I'm going through when talking to God.",
      "I hope you know that I also pray for you. I pray for your happiness, your health, your peace of mind, and everything you've been working and praying for. I may not always know what's going on in your mind or what you're dealing with, but I genuinely want the best for you.",
      "Maybe I don't express my appreciation as much as I should. Sometimes I get caught up in my own thoughts and responsibilities, and I forget to tell you how much I value everything you do. But please know that I see your efforts, your patience, and all the little things you do for me. I don't take them for granted.",
      "I also want to take this opportunity to say I'm sorry.",
      "Patawad sa lahat ng mga nagawa ko, sa mga pagkakataong nasaktan kita, sa mga pagkukulang ko, at sa mga salitang hindi ko dapat nasabi. I'm sorry for the times when I failed to understand your feelings and when my actions didn't show the love and respect you deserve.",
      "I'm sorry for the moments when you needed reassurance but I wasn't able to give it properly. For the times when you just wanted to be understood but I didn't listen enough. And for the times when I could have handled things better but allowed my emotions to get in the way.",
      "I also want to say sorry kasi madalas akong busy and hindi ko nabibigay yung oras na deserve mo. There are times when I can't chat with you as much as I want, when I reply late, or when I can't visit you even though I really want to see you.",
      "I'm sorry if there are moments when you feel like I don't have enough time for you. I hope you understand that just because I'm busy doesn't mean I love you any less or that I don't think about you. Kahit maraming ginagawa, naiisip pa rin kita. There are days when I wish I had more time so I could talk to you longer or spend more time with you.",
      "But I also understand that being busy doesn't change the fact that you need my time and attention, too. I don't want you to always be the one adjusting or understanding my situation. I know that I also need to make an effort to balance my responsibilities and our relationship.",
      "I know love isn't just about saying I love you. It's also about making time, showing effort, and making sure the other person feels remembered and valued. I may not always be available, but I don't want you to ever feel that you're not important to me. I want to do better and make sure that you feel my love through my actions, not just through my words.",
      "I know that saying sorry doesn't change what has already happened. But I hope that through my actions, I can show you that I'm learning from my mistakes. I don't want to keep making the same promises without doing anything about them. I want to become better, not just through words but through the way I treat you every day.",
      "I know I still have a lot to improve, and I hope we can continue helping each other grow. I want us to learn how to communicate better, understand each other's feelings, and handle difficult situations with more patience.",
      "As we celebrate your birthday, I also look forward to everything we haven't experienced yet. Ang dami pa nating gustong gawin at puntahan. More memories to create, more food to try, more pictures to take, more random conversations, and more reasons to laugh together. Of course, there will probably be more challenges and misunderstandings along the way, but I hope we continue to face them with understanding and faith.",
      "I know life won't always go according to our plans. We still have personal goals, responsibilities, financial matters, family concerns, and dreams that we want to achieve. There will be times when things get difficult and when we don't know what to do next.",
      "But I hope that during those times, we don't forget to pray and trust God. I want us to keep Him at the center of our relationship, not only when we're facing problems but also when we're happy and everything is going well.",
      "I hope we continue to remind each other to pray, to trust His timing, and to keep our faith even when we don't understand what's happening. I want us to grow individually and together, not just as partners but also as two people who want to become better through God's guidance.",
      "Someday, I hope we'll look back at this chapter of our lives and remember the things we're praying for today. Yung mga dreams na pinag-uusapan pa lang natin, yung mga goals na gusto pa nating ma-achieve, and even the challenges that we're trying to overcome right now.",
      "I want to experience those moments with you. I want to see you achieve your dreams and celebrate even your smallest victories. I want to see you become the person you've always wanted to be, and I hope I can be there to support you along the way.",
      "And when things don't go according to plan, I hope you remember that you don't have to figure everything out immediately. It's okay to feel tired, to take a break, and to start again. I hope you never become too hard on yourself just because things aren't happening as quickly as you want them to.",
      "I also hope you know that you can always talk to me about the things that bother you. You don't always have to pretend that everything is okay. If you're tired, sad, worried, or simply having a bad day, I hope you feel comfortable sharing those things with me. I may not always have the right words, but I want to listen and understand.",
      "I don't know exactly what the future holds for us, and I know we still have a long way to go. But I want to keep learning, growing, and building something meaningful with you. I want a relationship where we can be ourselves, talk about anything, laugh at the simplest things, and support each other when life gets difficult.",
      "I want us to enjoy the happy moments without forgetting to appreciate them, and to face the difficult moments without forgetting why we started.",
      "And before this year ends, there's something I really want you to know.",
      "I sincerely hope that I was able to make you happy this year. I hope our memories, conversations, and little moments together gave you reasons to smile and laugh. Hindi man naging perfect ang lahat, I hope you still felt loved and appreciated.",
      "There may have been times when I could have done better or when I failed to make you feel special, but I hope you never doubt how thankful I am to have you in my life.",
      "If I could go back and experience some of our memories again, I would. Even the silly moments, the random conversations, and the times when we were just figuring things out. Those little things may seem simple, but they're part of the memories I will always treasure.",
      "And today, on your 28th birthday, I want you to remember how special your life is. I hope you continue to appreciate yourself and everything you've accomplished. Don't be too hard on yourself, especially when things don't go as planned. You still have so much ahead of you, and I know there are many beautiful things waiting for you.",
      "I pray that God gives you good health, peace of mind, wisdom, and genuine happiness. May He guide your decisions, protect you wherever you go, and give you strength whenever life becomes difficult.",
      "I also pray that the things you've been quietly asking Him for will come at the right time. And while waiting, I hope He gives you the patience to trust His plans and the strength to keep going.",
      "Never stop dreaming, never stop growing, and never lose the things that make you who you are. Always take care of yourself, too. You don't have to be strong all the time, and you don't have to have everything figured out. Enjoy life, appreciate the little things, and give yourself time to rest.",
      "And for us, I hope we continue to build a relationship that is genuine and centered on God. I hope we never stop communicating, understanding, forgiving, and supporting each other. I hope we can still be playful like two kids laughing at nonsense, while also being mature enough to face life's responsibilities together.",
      "I look forward to the day when we can look back at everything we've experienced and realize how much we've grown. I hope we'll laugh about the things that used to make us worry, remember the prayers that were answered, and be thankful for the things God allowed us to experience.",
      "Thank you for being part of my life. Thank you for your patience, support, understanding, and prayers. Thank you for all the love you've given me, even in ways you probably don't realize.",
      "I'm grateful for you, and I'm grateful that God allowed our paths to meet.",
      "Happy 28th Birthday, my love! ❤️",
      "I hope this new chapter brings you more happiness, blessings, answered prayers, and opportunities to achieve the things you've been working for.",
      "Here's to more memories, more laughter, more lessons, and more experiences together. We still have a lot ahead of us, and I hope we continue to face whatever comes our way with faith and understanding.",
      "I love you, and I hope you enjoy your special day. Always remember that I'm thankful for you and that I'll continue praying for you and for us.",
      "One day at a time, one prayer at a time, with God guiding us along the way.",
      "Happy birthday, my love. I'm grateful for you, today and always. ❤️",
    ],
    next: "Continue",
  },
  gallery: {
    title: "Us",
    words: ["I promise to choose you on the quiet days, not only on the big ones."],
    shots: [
      { image: "/images/us-night.jpg", alt: "Photo of us at night", label: "" },
      { image: "/images/us-day.jpg", alt: "Photo of us", label: "" },
    ],
    next: "Continue",
  },
  her: {
    title: "You",
    words: ["Your history."],
    shots: [
      { image: "/images/her-01.jpg", alt: "Her at the overlook", label: "" },
      { image: "/images/her-02.jpg", alt: "Her by the railing", label: "" },
      { image: "/images/her-03.jpg", alt: "A close photo of her", label: "" },
      { image: "/images/her-04.jpg", alt: "Her in a red cap", label: "" },
      { image: "/images/her-05.jpg", alt: "A portrait of her", label: "" },
      { image: "/images/her-06.jpg", alt: "Her outside", label: "" },
      { image: "/images/her-07.jpg", alt: "Her in a grey hoodie", label: "" },
    ],
    next: "Continue",
  },
  childhood: {
    title: "When you were small",
    words: ["Before I knew you."],
    shots: [
      { image: "/images/childhood-01.jpg", alt: "Her as a little girl in a studio portrait", label: "" },
      { image: "/images/childhood-02.jpg", alt: "Her smiling as a child", label: "" },
      { image: "/images/childhood-03.jpg", alt: "Her as a baby", label: "" },
      { image: "/images/childhood-04.jpg", alt: "Her standing in sunglasses", label: "" },
      { image: "/images/childhood-05.jpg", alt: "Her as a young girl", label: "" },
      { image: "/images/childhood-06.jpg", alt: "Her as a baby on a red blanket", label: "" },
    ],
    next: "Continue",
  },
  family: {
    title: "Family",
    words: ["The people who love you."],
    shots: [
      { image: "/images/family-01.jpg", alt: "The family together at dinner", label: "" },
      { image: "/images/family-02.jpg", alt: "The family at home", label: "" },
      { image: "/images/family-03.jpg", alt: "The family at a small celebration", label: "" },
      { image: "/images/family-three.jpg", alt: "The family sitting together on the couch", label: "" },
      { image: "/images/family-couch.jpg", alt: "Her with the children on the couch", label: "" },
      { image: "/images/family-table.jpg", alt: "The family around a birthday table", label: "" },
    ],
    next: "Continue",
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
