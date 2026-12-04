import { useCallback, useEffect, useRef, useState } from "react";
import { useDemoWallet } from "../../../shared/DemoWalletContext.js";
import { sampleCrash } from "../../../shared/demo-engine.js";
import { useBetHistory } from "../../../shared/hooks/useBetHistory.js";
import { gameSound } from "../../../shared/audio/sound-engine.js";
import { raceSnapshot, RACE_RATE } from "./race-engine.js";
const readyCars = () => [
  { multiplier: 1, busted: false },
  { multiplier: 1, busted: false },
];
export function useSpeedCash() {
  const { reserve, settle } = useDemoWallet();
  const [history, setHistory] = useBetHistory("speed-cash");
  const counter = useRef(history[0]?.number || 0);
  const [view, setView] = useState({
    phase: "waiting",
    cars: readyCars(),
    countdown: 4,
    number: 1,
    slots: [null, null, null],
    winner: null,
  });
  const [errors, setErrors] = useState(["", "", ""]);
  const [rounds, setRounds] = useState([]);
  const runtime = useRef(null);
  const finishTicket = useCallback(
    (room, index, factor, detail) => {
      const ticket = room.tickets[index];
      if (!ticket) return;
      room.tickets[index] = null;
      const payout = settle(ticket.id, factor);
      if (payout === null) return;
      gameSound.play(factor > 0 ? "cashout" : "lose");
      const record = {
        id: ticket.id,
        stake: ticket.stake,
        payout,
        number: ++counter.current,
        detail: `${index === 2 ? "Winner bet" : index === 0 ? "Blue car" : "Orange car"} · ${detail}`,
      };
      setHistory((old) => [record, ...old].slice(0, 50));
    },
    [settle, setHistory],
  );
  const publish = useCallback(() => {
    const room = runtime.current;
    if (!room) return;
    setView({
      phase: room.phase,
      cars: room.cars,
      countdown: Math.max(
        0,
        Math.ceil((room.deadline - performance.now()) / 1000),
      ),
      number: room.number,
      slots: room.tickets.map((t) =>
        t ? { stake: t.stake, target: t.target, choice: t.choice } : null,
      ),
      winner: room.winner,
    });
  }, []);
  useEffect(() => {
    const room = {
      phase: "waiting",
      deadline: performance.now() + 4000,
      number: 1,
      tickets: [null, null, null],
      cars: readyCars(),
      crashes: [1, 1],
      started: 0,
      winner: null,
    };
    runtime.current = room;
    const tick = () => {
      const now = performance.now();
      if (room.phase === "waiting" && now >= room.deadline) {
        room.phase = "racing";
        room.started = now;
        room.crashes = [sampleCrash(), sampleCrash()];
        gameSound.play("launch");
      }
      if (room.phase === "racing") {
        const elapsed = (now - room.started) / 1000;
        const snapshot = raceSnapshot(elapsed, room.crashes);
        for (let i = 0; i < 2; i++) {
          const ticket = room.tickets[i];
          const car = snapshot.cars[i];
          if (
            ticket?.target &&
            ticket.target < room.crashes[i] &&
            elapsed >= Math.log(ticket.target) / RACE_RATE
          )
            finishTicket(
              room,
              i,
              ticket.target,
              `Auto cashout ${ticket.target.toFixed(2)}×`,
            );
          if (car.busted && !room.cars[i].busted) {
            gameSound.play("crash");
            finishTicket(
              room,
              i,
              0,
              `Busted at ${room.crashes[i].toFixed(2)}×`,
            );
          }
        }
        room.cars = snapshot.cars;
        if (snapshot.finished) {
          room.phase = "ended";
          room.deadline = now + 2200;
          room.winner = snapshot.winner;
          const ticket = room.tickets[2];
          if (ticket)
            finishTicket(
              room,
              2,
              snapshot.winner === "draw"
                ? 1
                : ticket.choice === snapshot.winner
                  ? 1.94
                  : 0,
              `${snapshot.winner === "draw" ? "Draw · stake returned" : snapshot.winner + " wins"}`,
            );
          setRounds((old) =>
            [
              {
                id: crypto.randomUUID(),
                multiplier: Math.max(...room.crashes),
              },
              ...old,
            ].slice(0, 30),
          );
        }
      } else if (room.phase === "ended" && now >= room.deadline) {
        room.phase = "waiting";
        room.deadline = now + 4000;
        room.number++;
        room.cars = readyCars();
        room.winner = null;
      }
      publish();
    };
    const timer = setInterval(tick, 100);
    publish();
    return () => {
      clearInterval(timer);
      room.tickets.forEach((t) => {
        if (t) settle(t.id, 1);
      });
      room.tickets = [null, null, null];
      runtime.current = null;
    };
  }, [reserve, settle, finishTicket, publish]);
  function place(index, stake, target, choice) {
    const room = runtime.current;
    if (!room || room.tickets[index]) return;
    try {
      if (room.phase !== "waiting")
        throw new Error("Place the next bet during the countdown.");
      let value = null;
      if (index < 2 && target !== "") {
        value = Number(target);
        if (
          !Number.isFinite(value) ||
          value < 1.01 ||
          value > 12 ||
          Math.abs(value * 100 - Math.round(value * 100)) > 0.00001
        )
          throw new Error("Auto cashout must be 1.01–12.00.");
      }
      if (index === 2 && !["blue", "orange"].includes(choice))
        throw new Error("Choose Blue or Orange.");
      room.tickets[index] = { ...reserve(stake), target: value, choice };
      gameSound.play("bet");
      setErrors((old) => old.map((e, i) => (i === index ? "" : e)));
      publish();
    } catch (e) {
      setErrors((old) =>
        old.map((item, i) => (i === index ? e.message : item)),
      );
    }
  }
  function cancel(index) {
    const room = runtime.current;
    if (room?.phase !== "waiting" || !room.tickets[index]) return;
    settle(room.tickets[index].id, 1);
    room.tickets[index] = null;
    publish();
  }
  function cashout(index) {
    const room = runtime.current;
    if (!room || room.phase !== "racing" || index > 1 || !room.tickets[index])
      return;
    const frame = raceSnapshot(
      (performance.now() - room.started) / 1000,
      room.crashes,
    );
    if (frame.cars[index].busted) return;
    finishTicket(
      room,
      index,
      Math.floor(frame.cars[index].multiplier * 100) / 100,
      `Manual cashout ${frame.cars[index].multiplier.toFixed(2)}×`,
    );
    publish();
  }
  const activeBets = view.slots.flatMap((slot, index) =>
    slot
      ? [
          {
            id: `race-${view.number}-${index}`,
            player: "You",
            number: view.number,
            stake: slot.stake,
            payout: 0,
          },
        ]
      : [],
  );
  return {
    ...view,
    history,
    rounds,
    errors,
    place,
    cancel,
    cashout,
    activeBets,
  };
}
