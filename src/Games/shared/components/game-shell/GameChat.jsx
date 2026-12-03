import { useRef, useState } from "react";
import { money } from "../../demo-engine.js";
export default function GameChat({ history, onClose }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const next = useRef(0);
  function send(event) {
    event.preventDefault();
    if (!text.trim()) return;
    setMessages((old) =>
      [...old, { id: ++next.current, text: text.trim() }].slice(-40),
    );
    setText("");
  }
  function share() {
    if (!history[0]) return;
    setMessages((old) =>
      [...old, { id: ++next.current, bet: { ...history[0] } }].slice(-40),
    );
  }
  return (
    <aside className="rg-chat" aria-label="Demo chat">
      <header>
        <div>
          <span className="rg-session-dot" /> <strong>1</strong>
          <small>Local demo session</small>
        </div>
        <button onClick={onClose} aria-label="Hide demo chat">
          ›
        </button>
      </header>
      <div className="rg-chat-scroll" aria-live="polite">
        <div className="rg-chat-welcome">
          <span className="rg-chat-icon">✦</span>
          <h3>Game room</h3>
          <p>
            This chat stays on your device. Real players and online counts need
            the backend.
          </p>
        </div>
        <div className="rg-shared-card">
          <span className="rg-message-author">SYSTEM · DEMO</span>
          <p>Welcome! Try a round, then share your demo bet here.</p>
        </div>
        <article
          className="rg-shared-card rg-example-share"
          aria-label="Example shared bet, sample only"
        >
          <span className="rg-message-author">EXAMPLE CARD · SAMPLE</span>
          <p>Shared-bet preview</p>
          <div className="rg-shared-numbers">
            <span>
              Multiplier<strong>2.00×</strong>
            </span>
            <span>
              Round<strong>Demo</strong>
            </span>
            <span>
              Bet<strong>25.00</strong>
            </span>
            <span>
              Return<strong className="rg-gold">50.00</strong>
            </span>
          </div>
        </article>
        {messages.map((message) => (
          <article
            className={message.bet ? "rg-shared-card" : "rg-text-message"}
            key={message.id}
          >
            <span className="rg-message-author">YOU · LOCAL</span>
            {message.bet ? (
              <>
                <p>Shared a demo bet</p>
                <div className="rg-shared-numbers">
                  <span>
                    Multiplier
                    <strong>
                      {(message.bet.payout / message.bet.stake).toFixed(2)}×
                    </strong>
                  </span>
                  <span>
                    Round<strong>#{message.bet.number}</strong>
                  </span>
                  <span>
                    Bet<strong>{money(message.bet.stake)}</strong>
                  </span>
                  <span>
                    Return
                    <strong className="rg-gold">
                      {money(message.bet.payout)}
                    </strong>
                  </span>
                </div>
              </>
            ) : (
              <p>{message.text}</p>
            )}
          </article>
        ))}
      </div>
      <div className="rg-chat-compose">
        <button
          className="rg-share-button"
          disabled={!history.length}
          onClick={share}
        >
          Share last bet
        </button>
        <form onSubmit={send}>
          <label className="sr-only" htmlFor="rg-chat-input">
            Local chat message
          </label>
          <input
            id="rg-chat-input"
            placeholder="Enter a message"
            maxLength={160}
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
          <button disabled={!text.trim()} aria-label="Send local message">
            ➤
          </button>
        </form>
        <div className="rg-compose-foot">
          <button
            aria-label="Add smile emoji"
            onClick={() => setText((old) => (old + " 🙂").slice(0, 160))}
          >
            ☺
          </button>
          <button
            className="rg-gif-button"
            disabled
            title="GIF search needs a connected media service"
          >
            GIF
          </button>
          <span>{text.length}/160 · Local only</span>
        </div>
      </div>
    </aside>
  );
}
