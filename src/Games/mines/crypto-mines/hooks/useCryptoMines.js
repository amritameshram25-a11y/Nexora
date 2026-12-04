import { useRef, useState } from "react";
import { useDemoRound } from "../../../shared/hooks/useDemoRound.js";
import { randomUnit } from "../../../shared/demo-engine.js";
import { gameSound } from "../../../shared/audio/sound-engine.js";
import { createCryptoField, revealCryptoTile } from "./crypto-mines-engine.js";
export function useCryptoMines() {
  const engine = useDemoRound("crypto-mines");
  const field = useRef(null);
  const [round, setRound] = useState({
    phase: "ready",
    picked: [],
    tiles: Array(25).fill(null),
    multiplier: 1,
    last: null,
  });
  function start(stake, risk) {
    if (engine.active.current) return;
    let next;
    try {
      next = createCryptoField(risk, randomUnit);
    } catch (e) {
      engine.setError(e.message);
      return;
    }
    if (!engine.begin(stake)) return;
    field.current = next;
    setRound(next);
  }
  function reveal(index) {
    if (!engine.active.current || !field.current) return;
    const next = revealCryptoTile(field.current, index);
    if (next === field.current) return;
    field.current = next;
    if (next.phase === "lost" || next.phase === "won")
      engine.complete(
        next.multiplier,
        `${next.picked.length} cells · ${next.risk} risk · ${next.multiplier.toFixed(2)}×`,
      );
    else gameSound.play(next.last.type.startsWith("up") ? "reveal" : "step");
    setRound(next);
  }
  function cashout() {
    if (!engine.active.current || !field.current?.picked.length) return;
    const next = { ...field.current, phase: "won" };
    engine.complete(
      next.multiplier,
      `Collected after ${next.picked.length} cells · ${next.multiplier.toFixed(2)}×`,
    );
    field.current = next;
    setRound(next);
  }
  return { ...engine, round, start, reveal, cashout };
}
