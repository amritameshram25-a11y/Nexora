import { gameSound } from "../../../shared/audio/sound-engine.js";
import { useRef, useState } from "react";
import { useDemoRound } from "../../../shared/hooks/useDemoRound.js";
import { mineMultiplier, minePositions } from "../../../shared/game-rules.js";
export function useMines(gameId = "mines") {
  const engine = useDemoRound(gameId);
  const board = useRef(null);
  const [round, setRound] = useState({
    phase: "ready",
    picked: [],
    bombs: [],
    multiplier: 1,
    payout: 0,
  });
  function start(stake, count) {
    if (engine.active.current) return;
    let bombs;
    try {
      bombs = minePositions(count);
    } catch (failure) {
      engine.setError(failure.message);
      return;
    }
    if (!engine.begin(stake)) return;
    board.current = { bombs, picked: [], count };
    setRound({
      phase: "playing",
      picked: [],
      bombs: [],
      multiplier: 1,
      payout: 0,
    });
  }
  function reveal(index) {
    const field = board.current;
    if (
      !engine.active.current ||
      !field ||
      field.picked.includes(index) ||
      !Number.isInteger(index) ||
      index < 0 ||
      index >= 25
    )
      return;
    const picked = [...field.picked, index];
    field.picked = picked;
    if (field.bombs.includes(index)) {
      engine.complete(0, `Mine hit after ${picked.length - 1} safe tiles`);
      setRound({
        phase: "lost",
        picked,
        bombs: field.bombs,
        multiplier: 0,
        payout: 0,
      });
    } else {
      gameSound.play("reveal");
      const multiplier = mineMultiplier(picked.length, field.count);
      if (picked.length === 25 - field.count) {
        const payout = engine.complete(
          multiplier,
          `All ${picked.length} safe tiles · ${multiplier.toFixed(2)}×`,
        );
        setRound({
          phase: "won",
          picked,
          bombs: field.bombs,
          multiplier,
          payout,
        });
      } else
        setRound({
          phase: "playing",
          picked,
          bombs: [],
          multiplier,
          payout: 0,
        });
    }
  }
  function cashOut() {
    const field = board.current;
    if (!engine.active.current || !field || !field.picked.length) return;
    const multiplier = mineMultiplier(field.picked.length, field.count);
    const payout = engine.complete(
      multiplier,
      `${field.picked.length} safe tiles · ${multiplier.toFixed(2)}×`,
    );
    setRound({
      phase: "won",
      picked: field.picked,
      bombs: field.bombs,
      multiplier,
      payout,
    });
  }
  return { ...engine, round, start, reveal, cashOut };
}
