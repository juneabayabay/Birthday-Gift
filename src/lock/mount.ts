const wrongMessage = "Hmm, not quite, my love. Try again. ❤️";
const quietMessage = "The lock needs a moment. Try again. ❤️";

function waitMessage(retryAt: number): string {
  const remaining = Math.max(0, retryAt - Date.now());
  const hours = Math.ceil(remaining / (60 * 60 * 1000));
  if (hours >= 2) {
    return `Rest a while, my love. Try again in about ${hours} hours.`;
  }
  if (remaining >= 60 * 60 * 1000) {
    return "Rest a while, my love. Try again in about 1 hour.";
  }
  const minutes = Math.max(1, Math.ceil(remaining / 60000));
  return `Rest a while, my love. Try again in about ${minutes} minutes.`;
}

const lockSvg = `
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <path class="shackle" d="M16 22 V16.5 a8 8 0 0 1 16 0 V22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
    <rect x="12" y="21.5" width="24" height="16.5" rx="4" fill="none" stroke="currentColor" stroke-width="1.7"/>
    <circle cx="24" cy="29.5" r="1.5" fill="currentColor"/>
  </svg>
`;

const eyeSvg = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M2.2 12s3.6-6.2 9.8-6.2 9.8 6.2 9.8 6.2-3.6 6.2-9.8 6.2S2.2 12 2.2 12z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="12" cy="12" r="2.4" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path class="slash" d="M5 19 L19 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
  </svg>
`;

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

  const panel = document.createElement("div");
  panel.className = "lock-panel";

  const mark = document.createElement("div");
  mark.className = "lock-mark";
  mark.setAttribute("aria-hidden", "true");
  mark.innerHTML = lockSvg;

  const title = document.createElement("h1");
  title.append("Hey, ");
  const name = document.createElement("span");
  name.className = "lock-name";
  name.textContent = "My Love ❤️";
  title.append(name);

  const lead = document.createElement("p");
  lead.className = "lock-lead";
  lead.textContent =
    "I have something special waiting for you. But first, there's a little secret you need to unlock.";

  const form = document.createElement("form");
  form.className = "lock-form";
  form.noValidate = true;

  const field = document.createElement("div");
  field.className = "lock-field";

  const label = document.createElement("label");
  label.className = "lock-label";
  label.htmlFor = "gift-password";
  label.textContent = "Secret password";

  const input = document.createElement("input");
  input.id = "gift-password";
  input.type = "password";
  input.name = "password";
  input.placeholder = "Enter our secret password...";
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
  button.textContent = "Unlock My Surprise";

  field.append(label, input, toggle);
  form.append(field, error, button);
  panel.append(mark, title, lead, form);
  screen.append(sky, panel);
  root.replaceChildren(screen);

  let pending = false;
  let leaving = false;

  const fail = (message: string) => {
    error.textContent = message;
    input.focus();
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
        leaving = true;
        error.textContent = "";
        screen.classList.add("is-open");
        button.textContent = "Opening";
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
      if (!leaving) {
        pending = false;
        button.disabled = false;
        form.removeAttribute("aria-busy");
      }
    }
  });

  window.setTimeout(() => input.focus(), 40);
}
