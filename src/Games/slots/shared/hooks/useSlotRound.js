import { useCallback, useEffect, useRef, useState } from "react";
import { useDemoRound } from "../../../shared/hooks/useDemoRound.js";
import { randomUnit } from "../../../shared/demo-engine.js";
import { gameSound } from "../../../shared/audio/sound-engine.js";
import { coinPlan, egyptPlan } from "../engine/slot-engine.js";
export function useSlotRound(config) {
  const engine = useDemoRound(config.id);
  const { active, begin, complete, setError } = engine;
  const planner = config.plan;
  const theme = config.kind;
  const run = useRef(null),
    timer = useRef(null),
    mounted = useRef(true);
  const [view, setView] = useState({
      phase: "idle",
      frame: null,
      total: 0,
      lastWin: 0,
    }),
    [autoLeft, setAutoLeft] = useState(0);
  const auto = useRef(0),
    options = useRef(null);
  const finish = useCallback(() => {
    const current = run.current;
    if (!current || !active.current) return;
    clearTimeout(timer.current);
    run.current = null;
    const payout = complete(
      current.factor / current.costFactor,
      `${current.feature} · ${current.factor.toFixed(2)}× base bet${current.capped ? " · demo cap" : ""}`,
    );
    if (!mounted.current) return;
    setView({
      phase: "result",
      frame: current.frames.at(-1),
      total: current.factor,
      lastWin: payout || 0,
    });
    gameSound.play(
      current.factor > 0
        ? theme === "candy"
          ? "candy-win"
          : theme === "money"
            ? "money-win"
            : "slot-win"
        : "lose",
    );
  }, [complete, active, theme]);
  const showFrame = useCallback(
    function advance() {
      const current = run.current;
      if (!current || !mounted.current) return;
      const frame = current.frames[current.index++];
      if (!frame) {
        finish();
        return;
      }
      setView((old) => ({
        ...old,
        phase: frame.kind,
        frame,
        total: old.total + (frame.win || 0),
      }));
      gameSound.play(
        frame.kind === "bonus"
          ? "slot-bonus"
          : frame.kind === "collect"
            ? theme === "money"
              ? "money-collect"
              : "slot-coin"
            : frame.highlight.length
              ? theme === "candy"
                ? "candy-pop"
                : "slot-cascade"
              : "slot-stop",
      );
      timer.current = setTimeout(
        advance,
        current.turbo
          ? 240
          : frame.kind === "bonus"
            ? 1400
            : frame.kind === "hold"
              ? 750
              : 800,
      );
    },
    [finish, theme],
  );
  const play = useCallback(
    (stake, { bonus = false, boost = false, turbo = false } = {}) => {
      if (run.current || active.current) return false;
      const base = Number(stake),
        costFactor = bonus ? 50 : boost ? 1.25 : 1;
      if (
        !Number.isFinite(base) ||
        base < 1 ||
        base > 100 ||
        Math.abs(base * 100 - Math.round(base * 100)) > 0.00001
      ) {
        setError("Base bet must be 1–100 credits, up to 2 decimals.");
        return false;
      }
      const ticket = begin(Math.round(base * costFactor * 100) / 100);
      if (!ticket) return false;
      const plan = planner
        ? planner(randomUnit, { bonus, boost })
        : config.kind === "egypt"
          ? egyptPlan(randomUnit, { bonus, boost })
          : coinPlan(randomUnit);
      run.current = {
        ...plan,
        index: 0,
        costFactor: ticket.stake / base,
        turbo,
      };
      setView((old) => ({ ...old, phase: "spinning", total: 0 }));
      gameSound.play(
        theme === "candy"
          ? "candy-spin"
          : theme === "money"
            ? "money-spin"
            : "slot-spin",
      );
      timer.current = setTimeout(showFrame, turbo ? 350 : 1000);
      return true;
    },
    [config.kind, planner, theme, active, begin, setError, showFrame],
  );
  useEffect(() => {
    if (view.phase !== "result" || auto.current <= 0) return;
    const id = setTimeout(() => {
      if (auto.current <= 0) return;
      auto.current--;
      setAutoLeft(auto.current);
      if (!play(options.current.stake, options.current)) {
        auto.current = 0;
        setAutoLeft(0);
      }
    }, 600);
    return () => clearTimeout(id);
  }, [view.phase, play]);
  function startAuto(count, stake, settings) {
    if (run.current) return;
    options.current = { ...settings, stake, bonus: false };
    auto.current = count - 1;
    setAutoLeft(auto.current);
    if (!play(stake, settings)) {
      auto.current = 0;
      setAutoLeft(0);
    }
  }
  function stopAuto() {
    auto.current = 0;
    setAutoLeft(0);
  }
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      clearTimeout(timer.current);
      run.current = null;
      auto.current = 0;
    };
  }, []);
  return {
    ...engine,
    ...view,
    play,
    reveal: finish,
    autoLeft,
    startAuto,
    stopAuto,
  };
}
