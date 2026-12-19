import { useEffect, useState } from "react";
import "./Preloader.css";

export const GREETINGS = ["ආයුබෝවන්.", "Hello.", "Bonjour.", "Ciao.", "Hola.", "Olá.", "Hallo.", "こんにちは."];
const STEP_MS = 250;
const SHOW_MS = 250;

export default function Preloader({ onComplete }) {
  const [index, setIndex] = useState(0);
  const [exiting, setExiting] = useState(false);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const id = window.setTimeout(onComplete, 350);
      return () => window.clearTimeout(id);
    }
    const timers = [];
    GREETINGS.forEach((_, i) => timers.push(window.setTimeout(() => setIndex(i), SHOW_MS + i * STEP_MS)));
    timers.push(window.setTimeout(() => setExiting(true), SHOW_MS + GREETINGS.length * STEP_MS));
    timers.push(window.setTimeout(onComplete, SHOW_MS + GREETINGS.length * STEP_MS + 300));
    return () => timers.forEach(window.clearTimeout);
  }, [onComplete]);

  return <div className={`portfolio-preloader${exiting ? " is-exiting" : ""}`} role="status" aria-live="polite" aria-label="Loading portfolio">
    <span className="preloader-greeting" key={index} lang={index === 0 ? "si" : index === 7 ? "ja" : "en"}>{GREETINGS[index]}</span>
  </div>;
}
