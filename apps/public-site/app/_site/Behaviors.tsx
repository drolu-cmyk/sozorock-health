"use client";
import { useEffect } from "react";

/** Every page is complete as plain HTML. These small scripts bring its tools to life, and a page fetches only what it uses. */
const behaviors: [needs: string, load: () => Promise<{ default: () => void }>][] = [
  ["#menu", () => import("./behaviors/menu.js")],
  ["#form", () => import("./behaviors/register.js")],
  [".pause", () => import("./behaviors/films.js")],
  ["#room, .truth, #three, #ready", () => import("./behaviors/tools.js")],
  ["#fit, .ring svg, #who", () => import("./behaviors/choices.js")],
  ["#map", () => import("./behaviors/maps.js")],
  ["#x-l", () => import("./behaviors/explore.js")],
];
let started = false;

export function Behaviors() {
  useEffect(() => {
    if (started) return;
    started = true;
    for (const [needs, load] of behaviors) if (document.querySelector(needs)) void load().then((module) => module.default());
  }, []);
  return null;
}
