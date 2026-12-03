import { money } from "../../demo-engine.js";
export default function GameHeader({
  name,
  balance,
  onHelp,
  onGames,
  onChat,
  chatOpen,
}) {
  return (
    <header className="rg-game-header">
      <h1>
        {name.toUpperCase().replaceAll(" ", "")}
        <span>DEMO</span>
      </h1>
      <div className="rg-toolbar">
        <button className="rg-help-button" onClick={onHelp}>
          <span>?</span> How to play?
        </button>
        <div className="rg-toolbar-balance" aria-label="Demo credit balance">
          <span>▣</span>
          {money(balance)}
        </div>
        <button
          className="rg-icon-button"
          aria-label="Choose another game"
          onClick={onGames}
        >
          ▦
        </button>
        <button
          className="rg-icon-button rg-chat-toggle"
          aria-label={chatOpen ? "Hide demo chat" : "Show demo chat"}
          onClick={onChat}
        >
          ☏
        </button>
      </div>
    </header>
  );
}
