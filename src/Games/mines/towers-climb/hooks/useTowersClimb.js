import { useSoundFeedback } from "../../../shared/audio/useSoundFeedback.js";
import { useCallback, useReducer } from "react";

const FLOOR_COUNT = 10;
const DIFFICULTIES = {
  easy: { safeTiles: 3, mines: 1, stepMultiplier: 1.25 },
  medium: { safeTiles: 2, mines: 1, stepMultiplier: 1.5 },
  hard: { safeTiles: 1, mines: 1, stepMultiplier: 2.4 },
  expert: { safeTiles: 1, mines: 2, stepMultiplier: 3.5 },
  master: { safeTiles: 1, mines: 3, stepMultiplier: 5 },
};

function createInitialState() {
  return {
    balance: 10000,
    bet: 0.5,
    difficulty: "medium",
    roundDifficulty: "medium",
    roundBet: 0,
    roundActive: false,
    mineRows: [],
    safeRows: [],
    hitTile: null,
    outcome: "",
    history: [],
  };
}

function addHistory(history, id, result, payout, bet, difficulty, floors) {
  return [
    {
      id,
      result,
      payout,
      bet,
      difficulty,
      floors,
    },
    ...history,
  ].slice(0, 8);
}

function gameReducer(state, action) {
  if (action.type === "set-bet") {
    if (state.roundActive) return state;
    return { ...state, bet: action.bet };
  }

  if (action.type === "set-difficulty") {
    if (state.roundActive) return state;
    return { ...state, difficulty: action.difficulty };
  }

  if (action.type === "start") {
    if (state.roundActive || action.bet < 0.1 || action.bet > state.balance)
      return state;
    return {
      ...state,
      balance: Math.round((state.balance - action.bet) * 100) / 100,
      roundBet: action.bet,
      roundDifficulty: state.difficulty,
      roundActive: true,
      mineRows: action.mineRows,
      safeRows: [],
      hitTile: null,
      outcome: "",
    };
  }

  if (action.type === "select-tile") {
    const tileCount =
      DIFFICULTIES[state.roundDifficulty].safeTiles +
      DIFFICULTIES[state.roundDifficulty].mines;
    if (
      !state.roundActive ||
      action.floor !== state.safeRows.length ||
      action.tile < 0 ||
      action.tile >= tileCount
    )
      return state;

    if (state.mineRows[action.floor]?.includes(action.tile)) {
      return {
        ...state,
        roundActive: false,
        hitTile: action.tile,
        outcome: "lost",
        history: addHistory(
          state.history,
          action.id,
          "Lost",
          0,
          state.roundBet,
          state.roundDifficulty,
          state.safeRows.length,
        ),
      };
    }

    const safeRows = [...state.safeRows, action.tile];
    if (safeRows.length === FLOOR_COUNT) {
      const payout =
        Math.round(
          state.roundBet *
            DIFFICULTIES[state.roundDifficulty].stepMultiplier ** FLOOR_COUNT *
            100,
        ) / 100;
      return {
        ...state,
        balance: Math.round((state.balance + payout) * 100) / 100,
        safeRows,
        roundActive: false,
        outcome: "climbed",
        history: addHistory(
          state.history,
          action.id,
          "Climbed",
          payout,
          state.roundBet,
          state.roundDifficulty,
          safeRows.length,
        ),
      };
    }

    return { ...state, safeRows };
  }

  if (action.type === "cashout") {
    if (!state.roundActive || state.safeRows.length === 0) return state;
    const payout =
      Math.round(
        state.roundBet *
          DIFFICULTIES[state.roundDifficulty].stepMultiplier **
            state.safeRows.length *
          100,
      ) / 100;
    return {
      ...state,
      balance: Math.round((state.balance + payout) * 100) / 100,
      roundActive: false,
      outcome: "cashed-out",
      history: addHistory(
        state.history,
        action.id,
        "Cashed out",
        payout,
        state.roundBet,
        state.roundDifficulty,
        state.safeRows.length,
      ),
    };
  }

  return state;
}

function createMineRows(difficulty) {
  const { mines, safeTiles } = DIFFICULTIES[difficulty];
  const tileCount = mines + safeTiles;
  return Array.from({ length: FLOOR_COUNT }, () => {
    const positions = Array.from({ length: tileCount }, (_, index) => index);
    for (let index = positions.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      const current = positions[index];
      positions[index] = positions[swapIndex];
      positions[swapIndex] = current;
    }
    return positions.slice(0, mines);
  });
}

function useTowersClimb() {
  const [game, dispatch] = useReducer(
    gameReducer,
    undefined,
    createInitialState,
  );

  useSoundFeedback(
    `${game.roundActive}:${game.safeRows.length}:${game.outcome}`,
    game.outcome === "lost"
      ? "crash"
      : game.outcome
        ? "cashout"
        : game.safeRows.length
          ? "reveal"
          : game.roundActive
            ? "bet"
            : null,
  );
  const setBet = useCallback((bet) => dispatch({ type: "set-bet", bet }), []);
  const setDifficulty = useCallback(
    (difficulty) => dispatch({ type: "set-difficulty", difficulty }),
    [],
  );
  const startRound = useCallback(() => {
    dispatch({
      type: "start",
      bet: game.bet,
      mineRows: createMineRows(game.difficulty),
    });
  }, [game.bet, game.difficulty]);
  const selectTile = useCallback(
    (floor, tile) =>
      dispatch({
        type: "select-tile",
        floor,
        tile,
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      }),
    [],
  );
  const cashout = useCallback(
    () =>
      dispatch({
        type: "cashout",
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      }),
    [],
  );

  const roundMultiplier =
    DIFFICULTIES[game.roundDifficulty].stepMultiplier ** game.safeRows.length;
  const potentialPayout = game.roundBet * roundMultiplier;
  const canStart =
    !game.roundActive && game.bet >= 0.1 && game.bet <= game.balance;
  const activeDifficulty =
    game.roundActive || game.outcome ? game.roundDifficulty : game.difficulty;
  const roundTileCount =
    DIFFICULTIES[activeDifficulty].safeTiles +
    DIFFICULTIES[activeDifficulty].mines;
  const multiplierSteps = Array.from(
    { length: FLOOR_COUNT },
    (_, index) => DIFFICULTIES[activeDifficulty].stepMultiplier ** (index + 1),
  );

  return {
    ...game,
    multiplierSteps,
    potentialPayout,
    roundTileCount,
    canStart,
    setBet,
    setDifficulty,
    startRound,
    selectTile,
    cashout,
  };
}

export { DIFFICULTIES, FLOOR_COUNT };
export default useTowersClimb;
