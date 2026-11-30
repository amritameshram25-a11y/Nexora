import GameHistory from "./GameHistory.jsx";
import "../styles/extra-games.css";
export default function GameFrame({
  name,
  accent,
  eyebrow,
  stage,
  children,
  history,
  error,
  status,
}) {
  return (
    <div className={`yg-game yg-extra ${accent}`}>
      <div className="yg-title">
        <div>
          <p className="yg-eyebrow">{eyebrow}</p>
          <h1>{name}</h1>
        </div>
        <span className="yg-mode">Single-player demo</span>
      </div>
      <div className="yg-play-layout">
        {stage}
        <section className="yg-controls" aria-label={`${name} controls`}>
          {children}
          {error && (
            <p className="yg-error" role="alert">
              {error}
            </p>
          )}
          <div className="yg-result" role="status">
            {status}
          </div>
        </section>
      </div>
      <GameHistory rounds={history} type="other" />
    </div>
  );
}
