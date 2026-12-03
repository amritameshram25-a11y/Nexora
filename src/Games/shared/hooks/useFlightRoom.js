import { gameSound } from "../audio/sound-engine.js";
import { useCallback, useEffect, useRef, useState } from "react";
import { useDemoWallet } from "../DemoWalletContext.js";
import { sampleCrash } from "../demo-engine.js";
import { useBetHistory } from "./useBetHistory.js";

const emptySlot = () => ({
  status: "idle",
  ticket: null,
  forRound: 0,
  stake: 0,
  payout: 0,
  target: null,
  plan: null,
});
const configuration = () => ({
  stake: "100",
  auto: false,
  autoCashout: false,
  target: "2.00",
  rounds: 5,
  error: "",
});
export function useFlightRoom(gameId) {
  const { reserve, settle } = useDemoWallet();
  const [history, setHistory] = useBetHistory(gameId);
  const counter = useRef(history[0]?.number || 0);
  const runtime = useRef(null);
  const configs = useRef([configuration(), configuration()]);
  const [config, setConfig] = useState(configs.current);
  const [rounds, setRounds] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(`nexora.demo.rounds.v1.${gameId}`) || "[]",
      );
      return Array.isArray(saved)
        ? saved
            .filter(
              (item) =>
                item &&
                typeof item.id === "string" &&
                Number.isFinite(item.multiplier) &&
                item.multiplier >= 1 &&
                item.multiplier <= 12,
            )
            .slice(0, 30)
        : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(
        `nexora.demo.rounds.v1.${gameId}`,
        JSON.stringify(rounds),
      );
    } catch {
      /* Local storage is optional for this demo. */
    }
  }, [gameId, rounds]);
  const [view, setView] = useState({
    phase: "waiting",
    multiplier: 1,
    countdown: 4,
    number: 1,
    slots: [
      { status: "idle", stake: 0, payout: 0, autoLeft: 0 },
      { status: "idle", stake: 0, payout: 0, autoLeft: 0 },
    ],
  });
  const publish = useCallback(() => {
    const room = runtime.current;
    if (!room) return;
    setView({
      phase: room.phase,
      multiplier: room.multiplier,
      countdown: Math.max(
        0,
        Math.ceil((room.deadline - performance.now()) / 1000),
      ),
      number: room.number,
      slots: room.slots.map((slot) => ({
        status: slot.status,
        stake: slot.stake,
        payout: slot.payout,
        autoLeft: slot.plan?.remaining || 0,
      })),
    });
  }, []);
  const updateConfig = useCallback((index, patch) => {
    configs.current = configs.current.map((item, position) =>
      position === index ? { ...item, ...patch } : item,
    );
    setConfig(configs.current);
  }, []);
  const complete = useCallback(
    (index, factor, detail) => {
      const room = runtime.current,
        slot = room?.slots[index];
      if (!slot?.ticket) return;
      const ticket = slot.ticket;
      slot.ticket = null;
      slot.payout = settle(ticket.id, factor);
      slot.status = factor > 0 ? "won" : "lost";
      const record = {
        ...ticket,
        number: ++counter.current,
        payout: slot.payout,
        detail: `Panel ${index + 1} · ${detail}`,
        panel: index + 1,
      };
      setHistory((previous) => [record, ...previous].slice(0, 50));
    },
    [settle, setHistory],
  );
  function targetFor(item) {
    if (!item.autoCashout) return null;
    const value = Number(item.target);
    if (
      !Number.isFinite(value) ||
      value < 1.01 ||
      value > 12 ||
      Math.abs(value * 100 - Math.round(value * 100)) > 0.00001
    )
      throw new Error("Auto cash-out target: 1.01–12.00, up to 2 decimals.");
    return value;
  }
  const place = useCallback(
    (index) => {
      const room = runtime.current,
        slot = room?.slots[index];
      if (!room || slot.ticket) return;
      try {
        const item = configs.current[index],
          target = targetFor(item);
        const ticket = reserve(item.stake);
        gameSound.play("bet");
        const future = room.phase === "waiting" ? room.number : room.number + 1;
        Object.assign(slot, {
          ticket,
          forRound: future,
          status: "queued",
          stake: ticket.stake,
          payout: 0,
          target,
          plan: item.auto
            ? {
                stake: ticket.stake,
                target,
                remaining: Math.min(10, Math.max(2, item.rounds)) - 1,
              }
            : null,
        });
        updateConfig(index, { error: "" });
        publish();
      } catch (error) {
        updateConfig(index, { error: error.message });
      }
    },
    [reserve, publish, updateConfig],
  );
  const cancel = useCallback(
    (index) => {
      const slot = runtime.current?.slots[index];
      if (!slot || slot.status !== "queued" || !slot.ticket) return;
      settle(slot.ticket.id, 1);
      Object.assign(slot, emptySlot());
      publish();
    },
    [settle, publish],
  );
  const stopAuto = useCallback(
    (index) => {
      const slot = runtime.current?.slots[index];
      if (!slot) return;
      slot.plan = null;
      updateConfig(index, { auto: false });
      if (slot.status === "queued" && slot.ticket) {
        settle(slot.ticket.id, 1);
        Object.assign(slot, emptySlot());
      }
      publish();
    },
    [settle, publish, updateConfig],
  );
  const cashout = useCallback(
    (index) => {
      const room = runtime.current,
        slot = room?.slots[index];
      if (room?.phase !== "flying" || slot?.status !== "active" || !slot.ticket)
        return;
      const factor =
        Math.floor(
          Math.exp(((performance.now() - room.started) / 1000) * 0.23) * 100,
        ) / 100;
      if (factor >= room.crash)
        complete(index, 0, `${room.crash.toFixed(2)}× crashed`);
      else complete(index, factor, `${factor.toFixed(2)}× cash-out`);
      publish();
    },
    [complete, publish],
  );
  useEffect(() => {
    const room = {
      phase: "waiting",
      number: 1,
      multiplier: 1,
      deadline: performance.now() + 4000,
      started: 0,
      crash: 1,
      slots: [emptySlot(), emptySlot()],
    };
    runtime.current = room;
    const tick = () => {
      const now = performance.now();
      if (room.phase === "waiting" && now >= room.deadline) {
        room.phase = "flying";
        room.started = now;
        room.crash = sampleCrash();
        room.multiplier = 1;
        room.slots.forEach((slot) => {
          if (slot.ticket && slot.forRound === room.number)
            slot.status = "active";
        });
      }
      if (room.phase === "flying") {
        const multiplier =
          Math.floor(Math.exp(((now - room.started) / 1000) * 0.23) * 100) /
          100;
        room.multiplier = Math.min(multiplier, room.crash);
        room.slots.forEach((slot, index) => {
          if (
            slot.status === "active" &&
            slot.ticket &&
            slot.target &&
            slot.target < room.crash &&
            multiplier >= slot.target
          )
            complete(
              index,
              slot.target,
              `${slot.target.toFixed(2)}× auto cash-out`,
            );
        });
        if (multiplier >= room.crash) {
          room.slots.forEach((slot, index) => {
            if (slot.status === "active" && slot.ticket)
              complete(index, 0, `${room.crash.toFixed(2)}× crashed`);
          });
          room.phase = "crashed";
          room.deadline = now + 1800;
          const record = { id: crypto.randomUUID(), multiplier: room.crash };
          setRounds((previous) => [record, ...previous].slice(0, 30));
        }
      } else if (room.phase === "crashed" && now >= room.deadline) {
        room.phase = "waiting";
        room.multiplier = 1;
        room.number++;
        room.deadline = now + 4000;
        room.slots.forEach((slot, index) => {
          if (slot.ticket) return;
          if (slot.plan?.remaining > 0) {
            try {
              const ticket = reserve(slot.plan.stake);
              gameSound.play("bet");
              slot.plan.remaining--;
              Object.assign(slot, {
                ticket,
                stake: ticket.stake,
                target: slot.plan.target,
                forRound: room.number,
                status: "queued",
                payout: 0,
              });
            } catch (error) {
              slot.plan = null;
              slot.status = "idle";
              updateConfig(index, {
                error: `Autobet stopped: ${error.message}`,
              });
            }
          } else {
            slot.plan = null;
            if (slot.status !== "queued") slot.status = "idle";
          }
        });
      }
      publish();
    };
    const timer = setInterval(tick, 100);
    publish();
    return () => {
      clearInterval(timer);
      room.slots.forEach((slot) => {
        if (slot.ticket) {
          settle(slot.ticket.id, 1);
          slot.ticket = null;
        }
        slot.plan = null;
      });
      runtime.current = null;
    };
  }, [complete, publish, reserve, settle, updateConfig]);
  const activeBets = view.slots.flatMap((slot, index) =>
    ["active", "queued"].includes(slot.status)
      ? [
          {
            id: `active-${index}`,
            player: "You",
            stake: slot.stake,
            payout: 0,
            status: slot.status,
            number: view.number,
          },
        ]
      : [],
  );
  return {
    ...view,
    config,
    history,
    rounds,
    activeBets,
    updateConfig,
    place,
    cancel,
    cashout,
    stopAuto,
  };
}
