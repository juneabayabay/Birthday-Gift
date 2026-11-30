import { gift } from "./content/gift";
import "./gift/gift.css";
import { mountGift } from "./gift/mount";

const app = document.querySelector<HTMLElement>("#app");
if (!app) {
  throw new Error("Missing #app");
}

mountGift(app, gift);
