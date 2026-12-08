import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gameSound } from "../../../shared/audio/sound-engine.js";
import GameHistory from "../../../shared/components/GameHistory.jsx";
import { money } from "../../../shared/demo-engine.js";
import { useSlotRound } from "../hooks/useSlotRound.js";
import { useSlotAssets } from "../hooks/useSlotAssets.js";
import SlotLoader from "./SlotLoader.jsx";
import SlotBoard from "./SlotBoard.jsx";
import SlotRules from "./SlotRules.jsx";
import "../../../shared/styles/bet-history.css";
import "../styles/slots.css";
import "../styles/premium-slots.css";
function SpinIcon() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path
        d="M37 19A14 14 0 1 0 35 35"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="m27 17 13 7 1-15Z" fill="currentColor" />
    </svg>
  );
}
export default function SlotGame({ config, Guardian }) {
  const game = useSlotRound(config),
    assets = useSlotAssets(config.assets);
  const [entered, setEntered] = useState(false),
    [stake, setStake] = useState("10"),
    [turbo, setTurbo] = useState(false),
    [boost, setBoost] = useState(false),
    [music, setMusic] = useState(false),
    [autoCount, setAutoCount] = useState(5),
    [message, setMessage] = useState("");
  const dialog = useRef(null),
    historyDialog = useRef(null),
    autoDialog = useRef(null),
    screen = useRef(null),
    bonusDialog = useRef(null);
  useEffect(() => {
    if (!entered || !music) return;
    const cue =
      config.kind === "candy"
        ? "candy-music"
        : config.kind === "money"
          ? "money-music"
          : "slot-music";
    gameSound.play(cue);
    const id = setInterval(() => gameSound.play(cue), 2600);
    return () => {
      clearInterval(id);
      gameSound.stopAll();
    };
  }, [entered, music, config.kind]);
  const locked = game.isActive || game.autoLeft > 0;
  const egypt = config.kind === "egypt";
  const hasBonus = egypt || Boolean(config.plan);
  function enter() {
    gameSound.unlock();
    gameSound.play("click");
    setEntered(true);
  }
  function open(ref) {
    game.stopAuto();
    ref.current?.showModal();
  }
  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (screen.current?.requestFullscreen)
        await screen.current.requestFullscreen();
      else setMessage("Fullscreen is unavailable in this browser.");
    } catch {
      setMessage("Could not enter fullscreen.");
    }
  }
  function changeBet(factor) {
    setStake(
      String(
        Math.round(
          Math.min(100, Math.max(1, (Number(stake) || 1) * factor)) * 100,
        ) / 100,
      ),
    );
  }
  if (!entered)
    return <SlotLoader config={config} assets={assets} onEnter={enter} />;
  const base = Number(stake) || 0,
    win = game.isActive ? Math.min(2500, game.total) * base : game.lastWin;
  return (
    <section
      ref={screen}
      className={`slot-game slot-theme--${config.kind}`}
      style={{ backgroundImage: `url("${config.backdrop}")` }}
      aria-label={`${config.name} demo game`}
    >
      <header className="slot-topbar">
        <Link to="/casino" aria-label="Back to casino">
          ‹ Casino
        </Link>
        <span>
          NEXORA <b>DEMO</b>
        </span>
        <div>
          <button
            type="button"
            onClick={() => open(dialog)}
            aria-label="Open slot paytable"
          >
            i
          </button>
          <button
            type="button"
            onClick={() => open(historyDialog)}
            aria-label="Open slot bet history"
          >
            ◷
          </button>
          <button
            type="button"
            onClick={fullscreen}
            aria-label="Toggle slot fullscreen"
          >
            ⛶
          </button>
        </div>
      </header>
      <div className="slot-masthead">
        <h1 className="slot-game-title">{config.name}</h1>
        <span>
          {config.tagline ||
            (egypt
              ? "EXPANDING REELS · CASCADING WINS"
              : "CLASSIC REELS · HOLD & COLLECT")}
        </span>
      </div>
      {config.kind === "coins" && (
        <div className="slot-jackpots">
          {[
            ["GRAND", 2000],
            ["MAJOR", 150],
            ["MINOR", 50],
            ["MINI", 25],
          ].map(([name, value]) => (
            <div key={name}>
              <small>{name}</small>
              <strong>{money(base * value)}</strong>
            </div>
          ))}
        </div>
      )}
      {config.kind === "money" && (
        <div className="slot-jackpots slot-feature-meters">
          {[
            ["PAYLINES", "10"],
            ["VAULT", "3 symbols"],
            ["FREE SPINS", "5"],
            ["DEMO CAP", "2,500×"],
          ].map(([label, value]) => (
            <div key={label}>
              <small>{label}</small>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      )}
      <div className="slot-playfield">
        {Guardian && <Guardian />}
        {hasBonus && (
          <div className="slot-side-bonus">
            <span>{egypt ? "AWAKEN THE TEMPLE" : "UNLOCK THE FEATURE"}</span>
            <button
              type="button"
              disabled={
                locked || base * 50 > Math.min(1000, game.balance) || base < 1
              }
              onClick={() => open(bonusDialog)}
            >
              {config.bonusLabel || "BONUS DEMO"}
              <strong>{money(base * 50)}</strong>
              <small>50× base bet</small>
            </button>
            <span className="slot-feature-seal">
              {config.columns ? `${config.columns}×${config.rows}` : "7×7"}
              <small>{egypt ? "EXPANDING GRID" : "ORIGINAL DEMO"}</small>
            </span>
          </div>
        )}
        <div className="slot-reels-area">
          <SlotBoard
            config={config}
            frame={game.frame}
            spinning={game.phase === "spinning"}
            turbo={turbo}
          />
          <div className="slot-round-message" role="status">
            {game.phase === "spinning"
              ? "SPINNING…"
              : game.phase === "result"
                ? game.lastWin > 0
                  ? `WIN ${money(game.lastWin)} CREDITS`
                  : "Try another spin · independent demo result"
                : game.frame?.message || "Set your bet and spin to begin"}
          </div>
        </div>
        {egypt && (
          <div className="slot-side-feature">
            <span>
              SCARAB
              <br />
              CHANCE
            </span>
            <label className={boost ? "is-on" : ""}>
              <input
                type="checkbox"
                checked={boost}
                disabled={locked}
                onChange={(e) => setBoost(e.target.checked)}
              />
              <strong>BET +25%</strong>
              <small>Higher scarab draw weight</small>
            </label>
            <span className="slot-feature-seal">
              ×2<small>FREE-SPIN WINS</small>
            </span>
          </div>
        )}
      </div>
      <div className="slot-control-deck">
        <div className="slot-meter">
          <span>BALANCE</span>
          <strong>{money(game.balance)}</strong>
          <small>DEMO CREDITS</small>
        </div>
        <div className="slot-meter slot-meter--win">
          <span>WIN</span>
          <strong>{money(win)}</strong>
          <small>
            {game.isActive ? "ROUND IN PROGRESS" : "LAST COMPLETED ROUND"}
          </small>
        </div>
        <div className="slot-bet-control">
          <label htmlFor={`slot-bet-${config.id}`}>BASE BET</label>
          <div>
            <button
              type="button"
              disabled={locked}
              onClick={() => changeBet(0.5)}
              aria-label="Halve slot bet"
            >
              −
            </button>
            <input
              id={`slot-bet-${config.id}`}
              aria-label="Slot base bet"
              inputMode="decimal"
              type="number"
              min="1"
              max="100"
              step=".01"
              value={stake}
              disabled={locked}
              onChange={(e) => setStake(e.target.value)}
            />
            <button
              type="button"
              disabled={locked}
              onClick={() => changeBet(2)}
              aria-label="Double slot bet"
            >
              +
            </button>
          </div>
          <small>Spin cost {money(base * (boost ? 1.25 : 1))}</small>
        </div>
        <div className="slot-spin-tools">
          <button
            type="button"
            className={turbo ? "is-selected" : ""}
            disabled={locked}
            onClick={() => setTurbo(!turbo)}
            aria-pressed={turbo}
          >
            Turbo
          </button>
          <button
            type="button"
            onClick={() => (game.autoLeft ? game.stopAuto() : open(autoDialog))}
            disabled={game.isActive && !game.autoLeft}
          >
            {game.autoLeft ? `Stop auto · ${game.autoLeft}` : "Auto"}
          </button>
        </div>
        <button
          type="button"
          className={`slot-spin ${game.isActive ? "is-spinning" : ""}`}
          aria-label={
            game.isActive
              ? "Reveal spin result"
              : game.autoLeft
                ? "Stop autoplay"
                : "Spin reels"
          }
          onClick={() =>
            game.isActive
              ? game.reveal()
              : game.autoLeft
                ? game.stopAuto()
                : game.play(stake, { boost, turbo })
          }
        >
          <SpinIcon />
          <span>{game.isActive ? "REVEAL" : "SPIN"}</span>
        </button>
      </div>
      <footer className="slot-bottom-tools">
        <button
          type="button"
          aria-pressed={music}
          onClick={() => {
            gameSound.unlock();
            setMusic(!music);
          }}
        >
          {music ? "♫ Music on" : "♫ Music off"}
        </button>
        <button type="button" onClick={() => open(dialog)}>
          Paytable & rules
        </button>
        <span>
          {game.autoLeft
            ? `${game.autoLeft} paid spins remaining · Stop auto cancels future spins`
            : "1–100 credits base bet · Original demo paytable"}
        </span>
      </footer>
      {(game.error || message) && (
        <p className="slot-error" role="alert">
          {game.error || message}
        </p>
      )}
      <dialog ref={dialog} className="slot-dialog">
        <header>
          <strong>{config.name} · Paytable</strong>
          <button
            type="button"
            aria-label="Close slot paytable"
            onClick={() => dialog.current.close()}
          >
            ×
          </button>
        </header>
        <SlotRules config={config} />
      </dialog>
      <dialog ref={historyDialog} className="slot-dialog slot-dialog--history">
        <header>
          <strong>{config.name} · Previous bets</strong>
          <button
            type="button"
            aria-label="Close slot history"
            onClick={() => historyDialog.current.close()}
          >
            ×
          </button>
        </header>
        <GameHistory rounds={game.history} gameId={config.id} />
      </dialog>
      <dialog ref={autoDialog} className="slot-dialog slot-dialog--small">
        <header>
          <strong>Autoplay</strong>
          <button
            type="button"
            aria-label="Close autoplay"
            onClick={() => autoDialog.current.close()}
          >
            ×
          </button>
        </header>
        <p>
          Run a limited number of paid demo spins. Each spin uses the current
          base bet and settings. Stop auto cancels future spins.
        </p>
        <label>
          Number of spins
          <select
            aria-label="Autoplay spin count"
            value={autoCount}
            onChange={(e) => setAutoCount(Number(e.target.value))}
          >
            {[5, 10].map((n) => (
              <option value={n} key={n}>
                {n} spins
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="slot-enter"
          onClick={() => {
            autoDialog.current.close();
            game.startAuto(autoCount, stake, { boost, turbo });
          }}
        >
          Start {autoCount} spins
        </button>
      </dialog>
      <dialog
        ref={bonusDialog}
        className="slot-dialog slot-dialog--small slot-bonus-dialog"
        aria-labelledby="slot-bonus-title"
      >
        <h2 id="slot-bonus-title">Bonus demo</h2>
        <p>
          Spend {money(base * 50)} virtual credits for{" "}
          {config.bonusText || "five free spins on the open board"}. Demo
          feature wins use your {money(base)} base bet.
        </p>
        <button
          type="button"
          className="slot-enter"
          onClick={() => {
            bonusDialog.current.close();
            game.play(stake, { bonus: true, turbo });
          }}
        >
          Start bonus demo
        </button>
        <button
          type="button"
          className="slot-text-button"
          onClick={() => bonusDialog.current.close()}
        >
          Cancel
        </button>
      </dialog>
    </section>
  );
}
