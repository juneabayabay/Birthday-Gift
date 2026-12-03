import { mountMusic } from "./audio/music";
import { gift } from "./content/gift";
import "./gift/gift.css";
import "./lock/lock.css";
import { mountGift } from "./gift/mount";
import { mountLock } from "./lock/mount";

const unlockKey = "gift-unlocked";

const app = document.querySelector<HTMLElement>("#app");
if (!app) {
  throw new Error("Missing #app");
}

function openGift(): void {
  document.documentElement.classList.remove("is-locked");
  sessionStorage.setItem(unlockKey, "1");
  mountGift(app!, gift);
}

mountMusic();

if (sessionStorage.getItem(unlockKey) === "1") {
  openGift();
} else {
  document.documentElement.classList.add("is-locked");
  mountLock(app, openGift);
}
