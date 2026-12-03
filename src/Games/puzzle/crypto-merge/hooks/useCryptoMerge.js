import { useSoundFeedback } from "../../../shared/audio/useSoundFeedback.js";
import { useCallback, useReducer } from "react";

const BOARD_SIZE = 9;
const MAX_STEPS = 9;
const RISK = {
  low: { safeChance: 0.84, stepMultiplier: 1.02 },
  medium: { safeChance: 0.68, stepMultiplier: 1.15 },
  high: { safeChance: 0.5, stepMultiplier: 1.35 },
};

function createGame() {
  return {
    board: Array(BOARD_SIZE).fill(null),
    score: 9999.5,
    roundPoints: 0.5,
    multiplier: 1,
    moves: 0,
    risk: "low",
    over: false,
    endedReason: "",
    history: [],
    collected: 0,
  };
}

function gameReducer(state, action) {
  if (action.type === "restart") {
    return {
      ...state,
      board: Array(BOARD_SIZE).fill(null),
      multiplier: 1,
      moves: 0,
      over: false,
      endedReason: "",
      history: [],
      collected: 0,
    };
  }

  if (action.type === "set-risk") return { ...state, risk: action.risk };
  if (action.type === "set-round-points") {
    return {
      ...state,
      roundPoints: Math.min(100, Math.max(0.25, action.points)),
    };
  }

  if (action.type === "collect") {
    if (state.over || state.moves === 0) return state;
    const collected =
      Math.round(state.roundPoints * state.multiplier * 100) / 100;
    return {
      ...state,
      score: Math.round((state.score + collected) * 100) / 100,
      collected,
      over: true,
      endedReason: "collected",
    };
  }

  if (action.type !== "next-step" || state.over || state.moves >= MAX_STEPS)
    return state;

  const hiddenTiles = state.board
    .map((tile, index) => (tile === null ? index : -1))
    .filter((index) => index >= 0);
  const index = hiddenTiles[Math.floor(Math.random() * hiddenTiles.length)];
  const isSafe = Math.random() < RISK[state.risk].safeChance;
  const step = state.moves + 1;
  const multiplier = isSafe
    ? Math.round(state.multiplier * RISK[state.risk].stepMultiplier * 100) / 100
    : state.multiplier;
  const board = state.board.slice();
  board[index] = { type: isSafe ? "safe" : "hazard", level: step };
  const over = !isSafe || step === MAX_STEPS;

  return {
    ...state,
    board,
    multiplier,
    moves: step,
    over,
    endedReason: isSafe ? (over ? "complete" : "") : "hazard",
    history: [...state.history, { step, multiplier, safe: isSafe }].slice(-5),
  };
}

function useCryptoMerge() {
  const [game, dispatch] = useReducer(gameReducer, undefined, createGame);

  useSoundFeedback(
    `${game.moves}:${game.endedReason}`,
    game.endedReason === "hazard"
      ? "lose"
      : game.endedReason
        ? "cashout"
        : game.moves
          ? "reveal"
          : null,
  );
  const nextStep = useCallback(() => dispatch({ type: "next-step" }), []);
  const collect = useCallback(() => dispatch({ type: "collect" }), []);
  const restart = useCallback(() => dispatch({ type: "restart" }), []);
  const setRisk = useCallback(
    (risk) => dispatch({ type: "set-risk", risk }),
    [],
  );
  const setRoundPoints = useCallback(
    (points) => dispatch({ type: "set-round-points", points }),
    [],
  );

  return { ...game, nextStep, collect, restart, setRisk, setRoundPoints };
}

export default useCryptoMerge;
