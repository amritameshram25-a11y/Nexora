import { useEffect, useRef, useState } from "react";
import { money } from "../../demo-engine.js";
export default function GameHeader({
  name,
  balance,
  onHelp,
  onGames,
  onChat,
  chatOpen,
}) {
  const [sound, setSound] = useState(false);
  const [music, setMusic] = useState(false);
  const audio = useRef(null);
  const oscillator = useRef(null);
  function context() {
    if (!audio.current) {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return null;
      audio.current = new Audio();
    }
    audio.current.resume().catch(() => {});
    return audio.current;
  }
  function toggleSound() {
    const enabled = !sound;
    setSound(enabled);
    if (enabled) {
      const ctx = context();
      if (!ctx) return;
      const tone = ctx.createOscillator(),
        gain = ctx.createGain();
      tone.frequency.value = 660;
      gain.gain.setValueAtTime(0.03, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
      tone.connect(gain);
      gain.connect(ctx.destination);
      tone.start();
      tone.stop(ctx.currentTime + 0.13);
    }
  }
  function toggleMusic() {
    if (music) {
      oscillator.current?.stop();
      oscillator.current = null;
      setMusic(false);
      return;
    }
    const ctx = context();
    if (!ctx) return;
    const tone = ctx.createOscillator(),
      gain = ctx.createGain();
    tone.type = "sine";
    tone.frequency.value = 130.81;
    gain.gain.value = 0.012;
    tone.connect(gain);
    gain.connect(ctx.destination);
    tone.start();
    oscillator.current = tone;
    setMusic(true);
  }
  useEffect(
    () => () => {
      oscillator.current?.stop();
      audio.current?.close();
    },
    [],
  );
  return (
    <header className="rg-game-header">
      <h1>
        {name.toUpperCase().replaceAll(" ", "")}
        <span>DEMO</span>
      </h1>
      <div className="rg-toolbar">
        <button
          className="rg-icon-button rg-audio"
          aria-label="Ambient tone"
          aria-pressed={music}
          onClick={toggleMusic}
          title="Toggle soft demo ambient tone"
        >
          ♪
        </button>
        <button
          className="rg-icon-button rg-audio"
          aria-label="Sound preview"
          aria-pressed={sound}
          onClick={toggleSound}
          title="Play a short sound preview"
        >
          ◖))
        </button>
        <button className="rg-help-button" onClick={onHelp}>
          <span>?</span> How to play?
        </button>
        <div className="rg-toolbar-balance" aria-label="Demo credit balance">
          <span>▣</span>
          {money(balance)}
        </div>
        <button
          className="rg-icon-button"
          aria-label="Choose another game"
          onClick={onGames}
        >
          ▦
        </button>
        <button
          className="rg-icon-button rg-chat-toggle"
          aria-label={chatOpen ? "Hide demo chat" : "Show demo chat"}
          onClick={onChat}
        >
          ☏
        </button>
      </div>
    </header>
  );
}
