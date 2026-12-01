import ReferenceGameShell from "./game-shell/ReferenceGameShell.jsx";
import "../styles/extra-games.css";
export default function GameFrame({
  name,
  gameId,
  stage,
  children,
  history,
  error,
  status,
}) {
  const controls = (
    <section
      className="rg-single-bet-panel yg-controls"
      aria-label={`${name} controls`}
    >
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
  );
  return (
    <ReferenceGameShell
      name={name}
      gameId={gameId}
      stage={stage}
      controls={controls}
      history={history}
    />
  );
}
