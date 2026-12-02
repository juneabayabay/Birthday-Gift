import type { GiftContent, GiftPage, PenguinChoice, PenguinMood, PhotoSlot } from "../content/gift";
import { penguinMarkup } from "./art";

type Screen =
  | { name: "gate" }
  | { name: "reject" }
  | { name: "picker" }
  | { name: "note"; choice: PenguinChoice }
  | { name: "birthday" }
  | { name: "life" }
  | { name: "letter" }
  | { name: "gallery" }
  | { name: "her" }
  | { name: "childhood" }
  | { name: "family" }
  | { name: "question" }
  | { name: "hug" }
  | { name: "finale" };

function applyGiftTheme(theme: GiftContent["theme"]): void {
  const root = document.documentElement;
  const set = (name: string, value: string) => {
    root.style.setProperty(name, value);
  };
  set("--page", theme.page);
  set("--glow", theme.glow);
  set("--card", theme.card);
  set("--gold", theme.gold);
  set("--ink", theme.ink);
  set("--muted", theme.muted);
  set("--accent", theme.accent);
  set("--accent-deep", theme.accentDeep);
  set("--accent-ink", theme.accentInk);
  set("--pink", theme.pink);
  set("--pink-soft", theme.pinkSoft);
  set("--fallback", theme.fallback);
  set("--finale-ink", theme.finaleInk);
  set("--finale-bar", theme.finaleBar);
  set("--font-display", theme.fontDisplay);
  set("--font-body", theme.fontBody);
  set("--card-radius", `${theme.cardRadiusPx}px`);
}

function clipDefs(): SVGSVGElement {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "clip-defs");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = `
    <clipPath id="heart-clip" clipPathUnits="objectBoundingBox">
      <path d="M0.5 0.93 C0.18 0.68 0.02 0.5 0.02 0.32 C0.02 0.16 0.16 0.04 0.32 0.04 C0.42 0.04 0.48 0.1 0.5 0.2 C0.52 0.1 0.58 0.04 0.68 0.04 C0.84 0.04 0.98 0.16 0.98 0.32 C0.98 0.5 0.82 0.68 0.5 0.93 Z"/>
    </clipPath>
    <clipPath id="heart-portrait" clipPathUnits="objectBoundingBox">
      <path d="M0.5 0.9 C0.22 0.7 0.05 0.54 0.05 0.36 C0.05 0.18 0.2 0.07 0.35 0.07 C0.44 0.07 0.48 0.13 0.5 0.21 C0.52 0.13 0.56 0.07 0.65 0.07 C0.8 0.07 0.95 0.18 0.95 0.36 C0.95 0.54 0.78 0.7 0.5 0.9 Z"/>
    </clipPath>
  `;
  return svg;
}

function heading(text: string, className = ""): HTMLHeadingElement {
  const h1 = document.createElement("h1");
  h1.className = className;
  h1.textContent = text;
  h1.tabIndex = -1;
  return h1;
}

function pill(label: string, onClick: () => void, quiet = false): HTMLButtonElement {
  const button = document.createElement("button");
  button.type = "button";
  button.className = quiet ? "pill pill-quiet" : "pill";
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}

function clickMe(label: string, onClick: () => void): HTMLButtonElement {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "click-me";
  const mark = document.createElement("span");
  mark.className = "click-mark";
  mark.setAttribute("aria-hidden", "true");
  mark.textContent = "♥";
  const text = document.createElement("span");
  text.textContent = label;
  button.append(mark, text);
  button.addEventListener("click", onClick);
  return button;
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function artSlot(markup: string): HTMLDivElement {
  const slot = document.createElement("div");
  slot.className = "art-slot";
  slot.innerHTML = markup;
  return slot;
}

function picture(slot: PhotoSlot, missing: string, className: string): HTMLElement {
  const frame = document.createElement("figure");
  frame.className = `photo-frame ${className}`;
  const visual = document.createElement("div");
  visual.className = "photo-visual";

  const showMissing = () => {
    visual.replaceChildren();
    visual.classList.add("is-missing");
    const label = document.createElement("span");
    label.textContent = missing;
    visual.append(label);
  };

  if (!slot.image) {
    showMissing();
  } else {
    const img = document.createElement("img");
    img.alt = slot.alt;
    img.addEventListener("error", showMissing);
    img.src = slot.image;
    visual.style.setProperty("--photo", `url("${slot.image}")`);
    visual.append(img);
  }

  frame.append(visual);
  if (slot.label) {
    const caption = document.createElement("figcaption");
    caption.textContent = slot.label;
    frame.append(caption);
  }
  return frame;
}

function penguinView(
  src: string,
  alt: string,
  mood: PenguinMood,
  clip?: string,
): HTMLElement {
  const slot = document.createElement("div");
  slot.className = "art-slot";
  const reduceMotion = prefersReducedMotion();

  const still = () => {
    const img = document.createElement("img");
    img.className = "penguin";
    img.alt = alt;
    img.addEventListener("error", () => {
      img.remove();
      slot.insertAdjacentHTML("beforeend", penguinMarkup(mood));
    });
    img.src = src;
    slot.append(img);
  };

  if (clip && !reduceMotion) {
    const video = document.createElement("video");
    video.className = "penguin";
    video.poster = src;
    video.muted = true;
    video.loop = true;
    video.autoplay = true;
    video.playsInline = true;
    video.setAttribute("aria-label", alt);
    video.addEventListener("error", () => {
      video.remove();
      still();
    });
    video.src = clip;
    slot.append(video);
    const start = () => {
      video.muted = true;
      void video.play().catch(() => undefined);
    };
    video.addEventListener("canplay", start, { once: true });
    start();
  } else {
    still();
  }

  if (mood === "blush" || mood === "party") {
    const spots = [
      { left: "10%", top: "18%", delay: "0s" },
      { left: "78%", top: "24%", delay: "1.1s" },
      { left: "84%", top: "48%", delay: "2s" },
    ];
    for (const spot of spots) {
      const heart = document.createElement("span");
      heart.className = "mood-heart";
      heart.setAttribute("aria-hidden", "true");
      heart.textContent = "♥";
      heart.style.left = spot.left;
      heart.style.top = spot.top;
      heart.style.animationDelay = spot.delay;
      slot.append(heart);
    }
  }

  return slot;
}

function penguinFigure(
  choice: { image: string; alt: string; mood: PenguinMood; clip?: string },
  portraits: Record<PenguinMood, string>,
): HTMLElement {
  const src = choice.image || portraits[choice.mood];
  return penguinView(src, choice.alt, choice.mood, choice.clip);
}

export function mountGift(root: HTMLElement, content: GiftContent): void {
  applyGiftTheme(content.theme);
  document.title = content.pageTitle;

  let pose = 0;
  let screen: Screen = { name: "gate" };
  let trail: GiftPage[] = [];
  const history: Screen[] = [];

  const go = (next: Screen) => {
    history.push(screen);
    screen = next;
    draw();
  };

  const back = () => {
    const previous = history.pop();
    if (!previous) {
      return;
    }
    screen = previous;
    draw();
  };

  const toMenu = () => {
    history.length = 0;
    history.push({ name: "gate" });
    screen = { name: "picker" };
    draw();
  };

  const openTrail = (pages: GiftPage[]) => {
    trail = pages;
    const first = pages[0];
    if (first) {
      go({ name: first });
      return;
    }
    toMenu();
  };

  const step = (name: GiftPage) => {
    const index = trail.indexOf(name);
    const next = index >= 0 ? trail[index + 1] : undefined;
    if (next) {
      go({ name: next });
      return;
    }
    toMenu();
  };

  const stepLabel = (name: GiftPage) => {
    const index = trail.indexOf(name);
    const next = index >= 0 ? trail[index + 1] : undefined;
    return next ? content.noteNext : content.penguinsLabel;
  };

  const draw = () => {
    const card = document.createElement("article");
    card.className = `gift-card screen-${screen.name} is-entering`;

    if (screen.name !== "gate" && history.length > 0) {
      const backButton = document.createElement("button");
      backButton.type = "button";
      backButton.className = "back";
      const atEnd = screen.name === "finale";
      backButton.textContent = atEnd ? content.menuLabel : content.backLabel;
      backButton.addEventListener("click", atEnd ? toMenu : back);
      card.append(backButton);
    }

    if (screen.name === "gate") {
      const mood = content.gate.moods[pose % content.gate.moods.length] ?? "blush";
      card.append(
        heading(content.gate.title),
        penguinView(content.portraits[mood], "Penguin", mood, content.clips[mood]),
      );
      const row = document.createElement("div");
      row.className = "button-row";
      row.append(
        pill(content.gate.yes, () => go({ name: "picker" })),
        pill(content.gate.no, () => go({ name: "reject" }), true),
      );
      card.append(row);
    }

    if (screen.name === "reject") {
      card.append(
        heading(content.reject.title),
        penguinView(content.portraits[content.reject.mood], "Penguin", content.reject.mood, content.clips[content.reject.mood]),
      );
      const row = document.createElement("div");
      row.className = "button-row";
      row.append(
        pill(content.reject.retry, () => {
          pose += 1;
          go({ name: "gate" });
        }),
      );
      card.append(row);
    }

    if (screen.name === "picker") {
      card.append(heading(content.picker.title, "pink"));
      if (content.picker.subtitle) {
        const sub = document.createElement("p");
        sub.className = "subtitle";
        sub.textContent = content.picker.subtitle;
        card.append(sub);
      }
      const row = document.createElement("div");
      row.className = "choice-row";
      for (const choice of content.picker.choices) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "choice";
        button.setAttribute("aria-label", choice.title || choice.alt);
        button.append(penguinFigure(choice, content.portraits));
        const name = document.createElement("span");
        name.className = "choice-name";
        name.textContent = choice.title;
        button.append(name);
        button.addEventListener("click", () => go({ name: "note", choice }));
        row.append(button);
      }
      card.append(row);
      const hug = document.createElement("button");
      hug.type = "button";
      hug.className = "ending";
      hug.textContent = content.picker.hugLabel;
      hug.addEventListener("click", () => openTrail(content.picker.ending));
      card.append(hug);
    }

    if (screen.name === "note") {
      const note = document.createElement("div");
      note.className = "penguin-note";
      if (screen.choice.photo) {
        note.append(picture(screen.choice.photo, content.missingPhoto, "heart"));
      } else {
        note.append(penguinFigure(screen.choice, content.portraits));
      }
      if (screen.choice.title) {
        note.append(heading(screen.choice.title, "pink"));
      }
      for (const text of screen.choice.lines) {
        const line = document.createElement("p");
        line.textContent = text;
        note.append(line);
      }
      if (screen.choice.verse) {
        const verse = document.createElement("p");
        verse.className = "verse";
        verse.textContent = screen.choice.verse;
        note.append(verse);
      }
      if (screen.choice.reference) {
        const reference = document.createElement("p");
        reference.className = "reference";
        reference.textContent = screen.choice.reference;
        note.append(reference);
      }
      if (screen.choice.closing) {
        const closing = document.createElement("p");
        closing.textContent = screen.choice.closing;
        note.append(closing);
      }
      const choice = screen.choice;
      card.append(note, clickMe(content.noteNext, () => openTrail(choice.pages)));
    }

    if (screen.name === "birthday") {
      card.append(heading(content.birthday.title, "pink"));
      const stage = document.createElement("div");
      stage.className = "party-stage";
      stage.append(penguinView(content.portraits[content.birthday.mood], "Penguin", content.birthday.mood));
      card.append(stage);
      const wish = document.createElement("button");
      wish.type = "button";
      wish.className = "wish";
      wish.textContent = content.birthday.wish;
      wish.addEventListener("click", () => {
        stage.classList.remove("is-wishing");
        void stage.offsetWidth;
        stage.classList.add("is-wishing");
        if (!prefersReducedMotion()) {
          for (let i = 0; i < 5; i += 1) {
            const heart = document.createElement("span");
            heart.className = "wish-heart";
            heart.setAttribute("aria-hidden", "true");
            heart.textContent = "♥";
            heart.style.left = `${18 + i * 15}%`;
            heart.style.animationDelay = `${i * 70}ms`;
            stage.append(heart);
            heart.addEventListener("animationend", () => heart.remove());
          }
        }
        window.setTimeout(() => stage.classList.remove("is-wishing"), 720);
      });
      card.append(wish, clickMe(stepLabel("birthday"), () => step("birthday")));
    }

    if (screen.name === "life") {
      card.append(heading(content.life.title, "pink"));
      const list = document.createElement("div");
      list.className = "life";
      for (const note of content.life.notes) {
        const block = document.createElement("section");
        block.className = "life-note";
        const title = document.createElement("h2");
        title.textContent = note.title;
        block.append(title);
        for (const text of note.lines) {
          const line = document.createElement("p");
          line.textContent = text;
          block.append(line);
        }
        if (note.verse) {
          const verse = document.createElement("p");
          verse.className = "verse";
          verse.textContent = note.verse;
          block.append(verse);
        }
        if (note.reference) {
          const reference = document.createElement("p");
          reference.className = "reference";
          reference.textContent = note.reference;
          block.append(reference);
        }
        list.append(block);
      }
      if (content.life.intro) {
        const intro = document.createElement("p");
        intro.className = "life-intro";
        intro.textContent = content.life.intro;
        card.append(intro);
      }
      card.append(list, clickMe(stepLabel("life"), () => step("life")));
    }

    if (screen.name === "letter") {
      const layout = document.createElement("div");
      layout.className = "letter-layout";
      if (content.letter.image) {
        layout.append(
          picture(
            {
              image: content.letter.image,
              alt: content.letter.imageAlt,
              label: content.letter.label,
            },
            content.missingPhoto,
            "heart",
          ),
        );
      }
      const letter = document.createElement("div");
      letter.className = "letter-copy";
      const title = heading(content.pageTitle, "pink");
      letter.append(title);
      for (const line of content.letter.lines) {
        const p = document.createElement("p");
        p.textContent = line;
        letter.append(p);
      }
      layout.append(letter);
      card.append(layout, clickMe(stepLabel("letter"), () => step("letter")));
    }

    if (screen.name === "gallery") {
      card.append(heading(content.gallery.title, "script"));
      const words = document.createElement("p");
      words.className = "gallery-words";
      words.textContent = content.gallery.words.join("  ");
      const grid = document.createElement("div");
      grid.className = "pair";
      content.gallery.shots.forEach((shot, index) => {
        if (index > 0) {
          const mark = document.createElement("span");
          mark.className = "pair-mark";
          mark.setAttribute("aria-hidden", "true");
          mark.textContent = "♥";
          grid.append(mark);
        }
        grid.append(picture(shot, content.missingPhoto, "heart"));
      });
      card.append(words, grid, clickMe(stepLabel("gallery"), () => step("gallery")));
    }

    if (screen.name === "her") {
      card.append(heading(content.her.title, "script"));
      const words = document.createElement("p");
      words.className = "gallery-words";
      words.textContent = content.her.words.join("  ");
      const grid = document.createElement("div");
      grid.className = "her";
      for (const shot of content.her.shots) {
        grid.append(picture(shot, content.missingPhoto, "heart"));
      }
      card.append(words, grid, clickMe(stepLabel("her"), () => step("her")));
    }

    if (screen.name === "childhood") {
      card.append(heading(content.childhood.title, "script"));
      const words = document.createElement("p");
      words.className = "gallery-words";
      words.textContent = content.childhood.words.join("  ");
      const grid = document.createElement("div");
      grid.className = "childhood";
      for (const shot of content.childhood.shots) {
        grid.append(picture(shot, content.missingPhoto, "heart"));
      }
      card.append(words, grid, clickMe(stepLabel("childhood"), () => step("childhood")));
    }

    if (screen.name === "family") {
      card.append(heading(content.family.title, "script"));
      const words = document.createElement("p");
      words.className = "gallery-words";
      words.textContent = content.family.words.join("  ");
      const grid = document.createElement("div");
      grid.className = "family";
      for (const shot of content.family.shots) {
        grid.append(picture(shot, content.missingPhoto, "heart"));
      }
      card.append(words, grid, clickMe(stepLabel("family"), () => step("family")));
    }

    if (screen.name === "question") {
      card.append(heading(content.question.title, "pink"));
      const cluster = document.createElement("div");
      cluster.className = "question-cluster";
      content.question.shots.forEach((shot, index) => {
        cluster.append(picture(shot, content.missingPhoto, index === 0 ? "heart main" : "heart"));
      });
      const date = document.createElement("p");
      date.className = "date";
      date.textContent = content.question.date;
      card.append(cluster, date, clickMe(content.question.next, toMenu));
    }

    if (screen.name === "hug") {
      card.append(heading(content.hug.title, "pink"));
      const line = document.createElement("p");
      line.className = "hug-line";
      line.textContent = content.hug.line;
      card.append(
        penguinView(content.hug.image, "Penguin giving a hug", "party", content.hug.clip),
        line,
        clickMe(stepLabel("hug"), () => step("hug")),
      );
    }

    if (screen.name === "finale") {
      const title = heading(content.finale.lines.join("\n"), "finale-title");
      card.append(title);
    }

    root.replaceChildren(clipDefs(), card);
    armPenguins(card);
    const title = card.querySelector("h1");
    if (title instanceof HTMLElement) {
      title.focus({ preventScroll: true });
    }
  };

function armPenguins(card: HTMLElement): void {
  const reduceMotion = prefersReducedMotion();
  card.querySelectorAll<HTMLElement>(".art-slot").forEach((slot) => {
    const penguin = slot.querySelector(".penguin");
    if (!penguin) {
      return;
    }
    penguin.addEventListener("animationend", (event) => {
      if (event.animationName === "penguin-hop") {
        slot.classList.remove("is-happy");
      }
    });
    slot.addEventListener("pointerdown", () => {
      if (reduceMotion) {
        return;
      }
      slot.classList.remove("is-happy");
      void slot.offsetWidth;
      slot.classList.add("is-happy");
      const heart = document.createElement("span");
      heart.className = "tap-heart";
      heart.setAttribute("aria-hidden", "true");
      heart.textContent = "♥";
      slot.append(heart);
      heart.addEventListener("animationend", () => heart.remove());
    });
  });
}

  draw();
}
