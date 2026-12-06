import { useEffect, useState, useSyncExternalStore } from "react";
import { gameSound } from "../../../shared/audio/sound-engine.js";
import MummyGuardian from "./MummyGuardian.jsx";
import "../styles/mummy-intro.css";

export default function MummyIntro() {
  const [awakened, setAwakened] = useState(false);
  const settings = useSyncExternalStore(
    gameSound.subscribe,
    gameSound.getSnapshot,
  );
  const audible = awakened && settings.enabled && settings.volume > 0;

  useEffect(() => {
    if (!audible) return;
    const opening = setTimeout(() => gameSound.play("mummy-awaken"), 120);
    const ambience = setInterval(() => gameSound.play("mummy-ambience"), 6000);
    return () => {
      clearTimeout(opening);
      clearInterval(ambience);
      gameSound.stopAll();
    };
  }, [audible]);

  function toggleSound() {
    if (audible) {
      gameSound.configure({ enabled: false });
      return;
    }
    gameSound.unlock();
    gameSound.configure({ enabled: true, volume: settings.volume || 0.3 });
    setAwakened(true);
  }

  return (
    <div className={`mummy-intro ${awakened ? "is-awakened" : ""}`}>
      <div
        className="mummy-intro__scene"
        role="img"
        aria-label="Animated mummy awakening inside a glowing Egyptian sarcophagus"
      >
        <div className="mummy-intro__halo" />
        <div className="mummy-intro__tomb" />
        <div className="mummy-intro__figure">
          <MummyGuardian />
        </div>
        <div className="mummy-intro__door" />
        <div className="mummy-intro__dust" aria-hidden="true">
          {Array.from({ length: 14 }, (_, i) => (
            <i key={i} style={{ "--particle": i }} />
          ))}
        </div>
        <div className="mummy-intro__mist" />
        <div className="mummy-intro__floor" />
      </div>
      <button
        type="button"
        className="mummy-intro__sound"
        aria-pressed={audible}
        onClick={toggleSound}
      >
        {audible ? "♫ Intro sound on" : "♫ Enable intro sound"}
      </button>
      <span className="mummy-intro__hint">
        {audible ? "The temple awakens" : "Tap for the temple soundscape"}
      </span>
    </div>
  );
}
