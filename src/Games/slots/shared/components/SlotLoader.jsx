import { Link } from "react-router-dom";
import MummyIntro from "../../mummyland/components/MummyIntro.jsx";
import SlotSymbol from "./SlotSymbol.jsx";
export default function SlotLoader({ config, assets, onEnter }) {
  const Symbol = config.renderSymbol || SlotSymbol;
  return (
    <section
      className={`slot-loader slot-theme--${config.kind} ${config.kind === "egypt" ? "mummy-cinematic" : ""}`}
      style={{ backgroundImage: `url("${config.backdrop}")` }}
      aria-label={`${config.name} loading screen`}
    >
      {config.kind === "egypt" && (
        <Link className="mummy-cinematic__back" to="/casino">
          ‹ Back to Casino
        </Link>
      )}
      <div className="slot-loader__light" />
      <span className="slot-studio">NEXORA ORIGINAL DEMOS</span>
      {config.kind === "egypt" ? (
        <MummyIntro />
      ) : (
        <div className="slot-loader__emblem">
          <Symbol
            cell={{
              symbol:
                config.emblem || (config.kind === "egypt" ? "scarab" : "coin"),
              ...(config.renderSymbol ? {} : { value: 777 }),
            }}
          />
        </div>
      )}
      <h1 className="slot-loader__title">{config.name}</h1>
      <p>
        {config.kind === "egypt"
          ? "Unseal the temple. Awaken the treasures."
          : config.tagline || "Classic reels. Golden coins. One more spin."}
      </p>
      <div
        className="slot-load-track"
        role="progressbar"
        aria-label="Game assets loaded"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={assets.progress}
      >
        <span style={{ width: `${assets.progress}%` }} />
      </div>
      <small>
        {assets.ready
          ? assets.failed
            ? "Some artwork unavailable · CSS fallback ready"
            : "Symbols and scene ready"
          : `Preparing game assets · ${assets.progress}%`}
      </small>
      <button
        className="slot-enter"
        disabled={!assets.ready}
        type="button"
        onClick={onEnter}
      >
        {assets.ready ? "PLAY DEMO" : "LOADING…"}
      </button>
      {assets.failed && (
        <button
          className="slot-text-button"
          type="button"
          onClick={assets.retry}
        >
          Retry artwork
        </button>
      )}
      <footer>
        Virtual credits only · Original graphics and sounds · Local demo rules
      </footer>
    </section>
  );
}
