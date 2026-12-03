const wrongMessage = "Incorrect.";
const dateMessage = "Incorrect.";
const quietMessage = "This needs a moment. Try again.";

function waitMessage(retryAt: number): string {
  const remaining = Math.max(0, retryAt - Date.now());
  const hours = Math.ceil(remaining / (60 * 60 * 1000));
  if (hours >= 2) {
    return `Locked for ${hours} hours.`;
  }
  if (remaining >= 60 * 60 * 1000) {
    return "Locked for 1 hour.";
  }
  const minutes = Math.max(1, Math.ceil(remaining / 60000));
  const unit = minutes === 1 ? "minute" : "minutes";
  return `Locked for ${minutes} ${unit}.`;
}

const eyeSvg = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M2.2 12s3.6-6.2 9.8-6.2 9.8 6.2 9.8 6.2-3.6 6.2-9.8 6.2S2.2 12 2.2 12z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="12" cy="12" r="2.4" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path class="slash" d="M5 19 L19 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
  </svg>
`;

const penguinClips = {
  watch: "/images/penguin-watch.mp4?v=2",
  mad: "/images/penguin-cry-hard.mp4?v=4",
  glad: "/images/penguin-hug-two.mp4?v=3",
} as const;

type PenguinMood = keyof typeof penguinClips;

function reducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function mountLock(root: HTMLElement, onUnlocked: () => void): void {
  const screen = document.createElement("section");
  screen.className = "lock";
  screen.setAttribute("aria-label", "A private note");

  const sky = document.createElement("div");
  sky.className = "lock-sky";
  sky.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 7; i += 1) {
    const mote = document.createElement("span");
    mote.className = "lock-mote";
    sky.append(mote);
  }

  const room = document.createElement("div");
  room.className = "lock-room";

  const lamp = document.createElement("button");
  lamp.type = "button";
  lamp.className = "lamp";
  lamp.setAttribute("aria-pressed", "false");
  lamp.setAttribute("aria-label", "Pull the cord");
  lamp.innerHTML = `
    <span class="lamp-beam" aria-hidden="true"></span>
    <span class="lamp-shade" aria-hidden="true"></span>
    <span class="lamp-stem" aria-hidden="true"></span>
    <span class="lamp-foot" aria-hidden="true"></span>
    <span class="lamp-cord" aria-hidden="true"><span class="lamp-pull"></span></span>
  `;

  const stage = document.createElement("div");
  stage.className = "lamp-stage";

  const lights = document.createElement("div");
  lights.className = "lamp-lights";
  lights.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 12; i += 1) {
    const spark = document.createElement("span");
    spark.className = "lamp-spark";
    lights.append(spark);
  }
  stage.append(lamp, lights);

  const panel = document.createElement("div");
  panel.className = "lock-panel";
  panel.inert = true;

  const watch = document.createElement("div");
  watch.className = "lock-watch is-watch";
  const penguin = document.createElement("video");
  penguin.className = "lock-penguin";
  penguin.muted = true;
  penguin.loop = true;
  penguin.autoplay = true;
  penguin.playsInline = true;
  penguin.setAttribute("aria-hidden", "true");
  penguin.src = penguinClips.watch;
  watch.append(penguin);

  const showMood = (mood: PenguinMood) => {
    watch.classList.remove("is-watch", "is-mad", "is-glad");
    watch.classList.add(`is-${mood}`);
    if (penguin.dataset.mood === mood) {
      if (mood !== "watch") {
        penguin.currentTime = 0;
      }
      void penguin.play().catch(() => undefined);
      return;
    }
    penguin.dataset.mood = mood;
    penguin.src = penguinClips[mood];
    void penguin.play().catch(() => undefined);
  };

  const title = document.createElement("h1");
  title.textContent = "Whisper the word";

  const form = document.createElement("form");
  form.className = "lock-form";
  form.noValidate = true;

  const field = document.createElement("div");
  field.className = "lock-field";

  const label = document.createElement("label");
  label.className = "lock-label";
  label.htmlFor = "gift-password";
  label.textContent = "Private word";

  const input = document.createElement("input");
  input.id = "gift-password";
  input.type = "password";
  input.name = "password";
  input.placeholder = "";
  input.autocomplete = "off";
  input.spellcheck = false;
  input.enterKeyHint = "go";
  input.required = true;

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "lock-reveal";
  toggle.setAttribute("aria-label", "Show password");
  toggle.setAttribute("aria-pressed", "false");
  toggle.innerHTML = eyeSvg;

  const error = document.createElement("p");
  error.className = "lock-error";
  error.setAttribute("role", "status");
  error.setAttribute("aria-live", "polite");

  const button = document.createElement("button");
  button.type = "submit";
  button.className = "lock-open";
  button.setAttribute("aria-label", "Enter");

  const dayForm = document.createElement("form");
  dayForm.className = "lock-form";
  dayForm.hidden = true;
  dayForm.noValidate = true;

  const dayField = document.createElement("div");
  dayField.className = "lock-field";

  const dayLabel = document.createElement("label");
  dayLabel.className = "lock-label";
  dayLabel.htmlFor = "gift-birthday";
  dayLabel.textContent = "Your birthday";

  const dayInput = document.createElement("input");
  dayInput.id = "gift-birthday";
  dayInput.type = "date";
  dayInput.name = "birthday";
  dayInput.required = true;
  dayInput.autocomplete = "bday";

  const dayError = document.createElement("p");
  dayError.className = "lock-error";
  dayError.setAttribute("role", "status");
  dayError.setAttribute("aria-live", "polite");

  const dayButton = document.createElement("button");
  dayButton.type = "submit";
  dayButton.className = "lock-open";
  dayButton.setAttribute("aria-label", "Enter");

  field.append(label, input, toggle);
  form.append(field, error, button);
  dayField.append(dayLabel, dayInput);
  dayForm.append(dayField, dayError, dayButton);
  panel.append(title, form, dayForm);
  room.append(stage, panel);
  screen.append(room);
  root.replaceChildren(screen);

  let pending = false;
  let leaving = false;
  let lit = false;
  const setLit = (next: boolean) => {
    lit = next;
    screen.classList.toggle("is-lit", lit);
    lamp.setAttribute("aria-pressed", lit ? "true" : "false");
    panel.inert = !lit;
    lamp.classList.add("is-pulling");
    window.setTimeout(() => lamp.classList.remove("is-pulling"), reducedMotion() ? 0 : 220);
    if (!lit) {
      input.blur();
      dayInput.blur();
      return;
    }
    window.setTimeout(() => {
      if (lit) {
        (dayForm.hidden ? input : dayInput).focus();
      }
    }, reducedMotion() ? 0 : 420);
  };

  lamp.addEventListener("click", () => {
    if (leaving) {
      return;
    }
    setLit(!lit);
  });

  const fail = (message: string) => {
    showMood("mad");
    error.textContent = message;
    input.focus();
  };

  const openGift = () => {
    leaving = true;
    screen.classList.add("is-open");
    dayButton.setAttribute("aria-label", "Opening");
    const finish = () => {
      if (!leaving) {
        return;
      }
      leaving = false;
      onUnlocked();
    };
    screen.addEventListener("animationend", (animation) => {
      if (animation.target === screen && animation.animationName === "lock-leave") {
        finish();
      }
    });
    window.setTimeout(finish, reducedMotion() ? 280 : 1400);
  };

  toggle.addEventListener("click", () => {
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    toggle.setAttribute("aria-pressed", show ? "true" : "false");
    toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
    toggle.classList.toggle("is-visible", show);
    input.focus();
  });

  input.addEventListener("input", () => {
    error.textContent = "";
    if (penguin.dataset.mood === "mad") {
      showMood("watch");
    }
  });

  dayInput.addEventListener("input", () => {
    dayError.textContent = "";
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (pending || leaving) {
      return;
    }
    const password = input.value.trim();
    if (!password) {
      fail(wrongMessage);
      return;
    }

    pending = true;
    button.disabled = true;
    form.setAttribute("aria-busy", "true");

    try {
      const response = await fetch("/api/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await response.json().catch(() => null)) as { ok?: boolean; retryAt?: number } | null;
      if (response.ok && data?.ok === true) {
        showMood("glad");
        error.textContent = "";
        title.textContent = "Whisper the word";
        form.hidden = true;
        dayForm.hidden = false;
        dayInput.focus();
        return;
      }
      if (response.status === 429 && typeof data?.retryAt === "number") {
        fail(waitMessage(data.retryAt));
        return;
      }
      fail(response.status === 401 || response.status === 400 ? wrongMessage : quietMessage);
    } catch {
      fail(quietMessage);
    } finally {
      if (!leaving && !dayForm.hidden) {
        pending = false;
        form.removeAttribute("aria-busy");
      } else if (!leaving) {
        pending = false;
        button.disabled = false;
        form.removeAttribute("aria-busy");
      }
    }
  });

  dayForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (pending || leaving) {
      return;
    }
    if (!dayInput.value) {
      dayError.textContent = dateMessage;
      dayInput.focus();
      return;
    }

    pending = true;
    dayButton.disabled = true;
    dayForm.setAttribute("aria-busy", "true");

    try {
      const response = await fetch("/api/birthday", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ birthday: dayInput.value }),
      });
      const data = (await response.json().catch(() => null)) as { ok?: boolean; retryAt?: number } | null;
      if (response.ok && data?.ok === true) {
        dayError.textContent = "";
        openGift();
        return;
      }
      if (response.status === 429 && typeof data?.retryAt === "number") {
        dayError.textContent = waitMessage(data.retryAt);
        dayInput.focus();
        return;
      }
      dayError.textContent = response.status === 401 || response.status === 400 ? dateMessage : quietMessage;
      dayInput.focus();
    } catch {
      dayError.textContent = quietMessage;
    } finally {
      if (!leaving) {
        pending = false;
        dayButton.disabled = false;
        dayForm.removeAttribute("aria-busy");
      }
    }
  });

}
