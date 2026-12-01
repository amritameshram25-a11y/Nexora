import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useDemoWallet } from "../../DemoWalletContext.js";
import { playableGames } from "../../game-catalog.js";
import { gameHelp } from "../../game-help.js";
import GameHistory from "../GameHistory.jsx";
import GameHeader from "./GameHeader.jsx";
import BetsSidebar from "./BetsSidebar.jsx";
import RoundStrip from "./RoundStrip.jsx";
import GameChat from "./GameChat.jsx";
import "../../styles/reference-game.css";
export default function ReferenceGameShell({
  name,
  gameId,
  stage,
  controls,
  history,
  rounds,
  activeBets,
  flight = false,
}) {
  const { balance, reset, pendingCount } = useDemoWallet();
  const [chatOpen, setChatOpen] = useState(() => window.innerWidth > 1050);
  const [mobilePanel, setMobilePanel] = useState("game");
  const historyDialog = useRef(null),
    helpDialog = useRef(null),
    gamesDialog = useRef(null);
  const recent =
    rounds ||
    history.map((record) => ({
      id: record.id,
      multiplier: record.payout / record.stake,
    }));
  const openHistory = () => historyDialog.current?.showModal();
  return (
    <>
      <div
        className={`rg-room yg-extra rg-room--${gameId} ${chatOpen ? "" : "rg-room--no-chat"} rg-mobile-${mobilePanel}`}
      >
        <GameHeader
          name={name}
          balance={balance}
          onHelp={() => helpDialog.current?.showModal()}
          onGames={() => gamesDialog.current?.showModal()}
          chatOpen={chatOpen}
          onChat={() => {
            if (window.matchMedia("(max-width: 760px)").matches) {
              setChatOpen(mobilePanel !== "chat");
              setMobilePanel(mobilePanel === "chat" ? "game" : "chat");
            } else setChatOpen(!chatOpen);
          }}
        />
        <div className="rg-mobile-tabs" role="group" aria-label="Game panels">
          {["game", "bets", "chat"].map((panel) => (
            <button
              key={panel}
              aria-pressed={mobilePanel === panel}
              onClick={() => {
                setMobilePanel(panel);
                if (panel === "chat") setChatOpen(true);
              }}
            >
              {panel === "game"
                ? "Game"
                : panel === "bets"
                  ? "All / My bets"
                  : "Chat · demo"}
            </button>
          ))}
        </div>
        <BetsSidebar
          history={history}
          activeBets={activeBets}
          onHistory={openHistory}
        />
        <div className="rg-center">
          <RoundStrip rounds={recent} flight={flight} onHistory={openHistory} />
          <div className="rg-round-caption">
            {recent.length
              ? "Completed local demo rounds"
              : "Example multipliers · Not live rounds"}
          </div>
          <div className="rg-stage">{stage}</div>
          <div
            className={`rg-controls ${flight ? "rg-controls--dual" : "rg-controls--single"}`}
          >
            {controls}
          </div>
        </div>
        {chatOpen && (
          <GameChat
            history={history}
            onClose={() => {
              setChatOpen(false);
              setMobilePanel("game");
            }}
          />
        )}
      </div>
      <div className="rg-room-foot">
        <span>
          Demo credits only · Activity marked “Sample” is simulated, not real
          players.
        </span>
        <button onClick={openHistory}>Previous bets / round details</button>
        <button disabled={pendingCount > 0} onClick={reset}>
          Reset demo credits
        </button>
      </div>
      <dialog className="rg-dialog" ref={historyDialog}>
        <header>
          <strong>{name} · Previous bets</strong>
          <button
            aria-label="Close bet history"
            onClick={() => historyDialog.current.close()}
          >
            ×
          </button>
        </header>
        <GameHistory rounds={history} gameId={gameId} />
      </dialog>
      <dialog className="rg-dialog rg-dialog--small" ref={helpDialog}>
        <header>
          <strong>{name} · How to play</strong>
          <button
            aria-label="Close game rules"
            onClick={() => helpDialog.current.close()}
          >
            ×
          </button>
        </header>
        <ol>
          {(gameHelp[gameId] || []).map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
          {flight && (
            <>
              <li>
                Both bet panels use the same flight and crash point. Each stake
                is reserved and settled independently.
              </li>
              <li>
                Enable Autowithdrawal to collect at your target before the
                crash. Autobet runs only after pressing BET, for at most 10
                rounds. Stop auto to cancel future rounds.
              </li>
            </>
          )}
        </ol>
        <p>
          Local single-player demo. No money is deposited, withdrawn or sent.
        </p>
      </dialog>
      <dialog className="rg-dialog rg-dialog--small" ref={gamesDialog}>
        <header>
          <strong>Yatharth Games</strong>
          <button
            aria-label="Close game chooser"
            onClick={() => gamesDialog.current.close()}
          >
            ×
          </button>
        </header>
        <nav className="rg-game-chooser">
          {playableGames.map((game) => (
            <Link
              key={game.slug}
              to={`/games/${game.slug}`}
              onClick={() => gamesDialog.current.close()}
            >
              {game.name}
            </Link>
          ))}
        </nav>
      </dialog>
    </>
  );
}
