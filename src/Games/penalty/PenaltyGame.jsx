import { gameSound } from "../shared/audio/sound-engine.js";
import SoundControls from "../shared/audio/SoundControls.jsx";
import { useEffect, useState } from "react";
import "./styles/penalty.css";

function PenaltyGame({ onBack }) {
  const [balance, setBalance] = useState(10000);
  const [bet, setBet] = useState(0.2);
  const [betInput, setBetInput] = useState("0.20");
  const [series, setSeries] = useState(false);
  const [selectedFlag, setSelectedFlag] = useState("1win");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [message, setMessage] = useState("Select a target to shoot");
  const [ballPosition, setBallPosition] = useState("");

  useEffect(() => {
    function syncFullscreenState() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }
    document.addEventListener("fullscreenchange", syncFullscreenState);
    return () =>
      document.removeEventListener("fullscreenchange", syncFullscreenState);
  }, []);

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      setMessage("Could not change fullscreen mode.");
    }
  }

  function updateBet(value) {
    setBet(value);
    setBetInput(value.toFixed(2));
  }

  function placeBet() {
    const amount = Number(betInput);
    if (!Number.isFinite(amount) || amount <= 0) {
      setMessage("Enter a valid bet.");
      return;
    }
    gameSound.play("bet");
    setBet(amount);
    setMessage(`Bet $${amount.toFixed(2)} ready`);
  }

  function takeShot(target) {
    if (bet <= 0) {
      setMessage("Set a bet first.");
      return;
    }
    setBallPosition(`penalty-play-ball--${target}`);
    const goals = target === "left" || target === "right";
    gameSound.play(goals ? "goal" : "save");
    setMessage(goals ? "GOAL!" : "SAVED");
    setBalance((value) => Number((value + (goals ? bet : -bet)).toFixed(2)));
  }

  function changeBet(direction) {
    updateBet(
      Math.max(
        0.01,
        Number((bet + (direction === "half" ? -bet / 2 : bet)).toFixed(2)),
      ),
    );
  }

  return (
    <main className="penalty-game">
      <header className="penalty-game__header">
        <button className="penalty-game__back" type="button" onClick={onBack}>
          ‹ <span>Back</span>
        </button>
        <button
          className="penalty-game__demo-toggle"
          type="button"
          onClick={() => setSeries(false)}
        >
          Demo mode <span className="is-on" aria-hidden="true" />
        </button>
        <div className="penalty-game__header-tools">
          <button
            type="button"
            onClick={() => setMessage("Demo preview only")}
            aria-label="Share"
          >
            ↥
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label="Toggle fullscreen"
          >
            {isFullscreen ? "↙" : "⛶"}
          </button>
        </div>
      </header>

      <section className="penalty-game__board">
        <aside className="penalty-game__controls">
          <div className="penalty-game__balance">
            <span aria-hidden="true">$</span>$
            {balance.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </div>

          <div className="penalty-game__bet-panel">
            <input
              aria-label="Bet amount"
              value={betInput}
              onChange={(event) => setBetInput(event.target.value)}
            />
            <div className="penalty-game__bet-options">
              <button type="button" onClick={() => changeBet("half")}>
                /2
              </button>
              <button type="button" onClick={() => changeBet("double")}>
                x2
              </button>
            </div>
            <button
              className="penalty-game__bet-button"
              type="button"
              onClick={placeBet}
            >
              Bet <span aria-hidden="true">⚽</span>
            </button>
          </div>

          <div className="penalty-game__multipliers">
            {[
              ["1.81x", "cold"],
              ["3.41x", "warm"],
              ["7.30x", "hot"],
            ].map(([label, state]) => (
              <button type="button" key={label}>
                <span
                  className={`penalty-game__multiplier-icon penalty-game__multiplier-icon--${state}`}
                />
                {label}
              </button>
            ))}
            <button
              className="penalty-game__series"
              type="button"
              onClick={() => setSeries((value) => !value)}
            >
              <span>›</span> Series
              <i className={series ? "is-on" : ""} />
            </button>
          </div>

          <div className="penalty-game__flags">
            <span>Flag</span>
            <div>
              {["1win", "UK", "FR", "PL", "DE"].map((flag) => (
                <button
                  type="button"
                  key={flag}
                  className={selectedFlag === flag ? "is-active" : ""}
                  onClick={() => setSelectedFlag(flag)}
                  aria-label={flag}
                >
                  {flag === "1win"
                    ? "1w"
                    : flag === "UK"
                      ? "🇬🇧"
                      : flag === "FR"
                        ? "🇫🇷"
                        : flag === "PL"
                          ? "🇵🇱"
                          : "🇩🇪"}
                </button>
              ))}
              <button type="button" aria-label="More flags">
                ›
              </button>
            </div>
          </div>
        </aside>

        <div className="penalty-game__arena">
          <div className="penalty-game__brand-row">
            <strong>NEXORA</strong>
            <span>×</span>
            <b>
              PENALT<span>Y</span>
            </b>
            <i>DEMO</i>
          </div>
          <SoundControls />
          <button
            type="button"
            className="penalty-game__gear"
            aria-label="Settings"
          >
            ⚙
          </button>

          <div className="penalty-game__versus">
            <span className="penalty-game__badge penalty-game__badge--blue">
              1W
            </span>
            <b>VS</b>
            <span className="penalty-game__badge penalty-game__badge--white">
              🇦🇷
            </span>
          </div>

          <div className="penalty-game__goal">
            <div className="penalty-game__goal-frame">
              <span className="penalty-game__post penalty-game__post--left" />
              <span className="penalty-game__post penalty-game__post--right" />
              <span className="penalty-game__crossbar" />
              <div className="penalty-game__targets-grid">
                {["left", "left-center", "right-center", "right"].map(
                  (column) =>
                    [0, 1, 2].map((row) => (
                      <button
                        type="button"
                        key={`${column}-${row}`}
                        onClick={() => takeShot(column)}
                        aria-label={`Shoot ${column} target`}
                      />
                    )),
                )}
              </div>
              <div className="penalty-game__keeper">
                <span className="penalty-game__keeper-head" />
                <span className="penalty-game__keeper-hands" />
              </div>
            </div>
          </div>

          <p className="penalty-game__message" role="status">
            {message}
          </p>
          <div
            className={`penalty-play-ball ${ballPosition}`}
            aria-hidden="true"
          >
            <span>1W</span>
          </div>
        </div>
      </section>
    </main>
  );
}

export default PenaltyGame;
