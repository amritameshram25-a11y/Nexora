import "../styles/towers-climb-footer.css";

const informationLinks = [
  { label: "Game rules", href: "#tower-board" },
  { label: "Betting controls", href: "#tower-controls" },
  { label: "Bet history", href: "#tower-bet-history-title" },
];

const gameLinks = [
  { label: "Towers Climb", href: "#tower-board" },
  { label: "Safe tile picks", href: "#tower-board" },
  { label: "Multipliers", href: "#tower-multipliers" },
  { label: "Demo play", href: "#tower-demo-disclaimer" },
];

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function TowersClimbFooter({ onBack, onPlayDemo, isIntro = false }) {
  const boardTarget = isIntro ? "#tower-intro-stage" : "#tower-board";
  const controlsTarget = isIntro ? "#tower-currency" : "#tower-controls";
  const historyTarget = isIntro
    ? "#tower-intro-stage"
    : "#tower-bet-history-title";
  const multipliersTarget = isIntro
    ? "#tower-intro-stage"
    : "#tower-multipliers";
  const introInformationLinks = [
    { label: "Demo options", href: "#tower-intro-stage" },
    { label: "Game currency", href: "#tower-currency" },
    { label: "Demo notice", href: "#tower-demo-disclaimer" },
  ];
  const introGameLinks = [
    { label: "Towers Climb", href: "#tower-intro-stage" },
    { label: "Currency", href: "#tower-currency" },
    { label: "Demo mode", href: "#tower-intro-stage" },
    { label: "Demo information", href: "#tower-demo-disclaimer" },
  ];
  const introShortcuts = [
    { label: "Demo options", href: "#tower-intro-stage", icon: "◇" },
    { label: "Game currency", href: "#tower-currency", icon: "$" },
    { label: "Demo notice", href: "#tower-demo-disclaimer", icon: "i" },
  ];
  const currentShortcuts = [
    { label: "Game board", href: boardTarget, icon: "◇" },
    { label: "Bet controls", href: controlsTarget, icon: "$" },
    { label: "Bet history", href: historyTarget, icon: "≡" },
    { label: "Multipliers", href: multipliersTarget, icon: "×" },
  ];
  const links = isIntro ? introGameLinks : gameLinks;
  const infoLinks = isIntro ? introInformationLinks : informationLinks;
  const shortcuts = isIntro ? introShortcuts : currentShortcuts;

  return (
    <footer className="tower-footer" aria-label="Nexora Games information">
      <div className="tower-footer__topbar">
        <a
          className="tower-footer__wordmark"
          href={boardTarget}
          aria-label="Nexora Games"
        >
          <span aria-hidden="true">N</span>
          <strong>NEXORA</strong>
        </a>
        <span className="tower-footer__rule" aria-hidden="true" />
        <span className="tower-footer__language" aria-label="Language: English">
          EN <span aria-hidden="true">⌄</span>
        </span>
        <button
          className="tower-footer__top-button"
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
        >
          ↑
        </button>
      </div>

      <section
        className="tower-footer__features"
        aria-label="Towers Climb demo"
      >
        <article className="tower-footer__feature">
          <span className="tower-footer__feature-icon" aria-hidden="true">
            ↗
          </span>
          <h2>Play in your browser</h2>
          <p>
            This demo runs in your browser. No app installation is available.
          </p>
          {isIntro ? (
            <button type="button" onClick={onPlayDemo}>
              Play demo
            </button>
          ) : (
            <a href="#tower-board">Open game</a>
          )}
        </article>
        <article className="tower-footer__feature">
          <span className="tower-footer__feature-icon" aria-hidden="true">
            ▦
          </span>
          <h2>Desktop and mobile</h2>
          <p>Use the same demo on a desktop or mobile browser.</p>
          <a href={controlsTarget}>
            {isIntro ? "Choose currency" : "View controls"}
          </a>
        </article>
        <article className="tower-footer__feature">
          <span className="tower-footer__feature-icon" aria-hidden="true">
            i
          </span>
          <h2>Demo information</h2>
          <p>Virtual balance only; no real-money play or live support.</p>
          <a href="#tower-demo-disclaimer">Demo details</a>
        </article>
      </section>

      <div className="tower-footer__details">
        <nav className="tower-footer__column" aria-label="Information">
          <h2>Information</h2>
          {infoLinks.map(({ label, href }) => (
            <a href={href} key={label}>
              {label}
            </a>
          ))}
        </nav>
        <nav className="tower-footer__column" aria-label="Game sections">
          <h2>Game sections</h2>
          <div className="tower-footer__game-links">
            {links.map(({ label, href }) => (
              <a href={href} key={label}>
                {label}
              </a>
            ))}
          </div>
        </nav>
        <div className="tower-footer__notes">
          <div className="tower-footer__note-row">
            <div>
              <span>How to play</span>
              <p>Choose safe tiles and cash out when you are ready.</p>
            </div>
            <span aria-hidden="true">↗</span>
          </div>
          <div className="tower-footer__note-row" id="tower-demo-disclaimer">
            <div>
              <span>Demo notice</span>
              <p>All balance and results are virtual and have no cash value.</p>
            </div>
            <span aria-hidden="true">i</span>
          </div>
        </div>
      </div>

      <div className="tower-footer__bottom">
        <nav className="tower-footer__shortcuts" aria-label="Quick links">
          {shortcuts.map(({ label, href, icon }) => (
            <a href={href} aria-label={label} title={label} key={label}>
              {icon}
            </a>
          ))}
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to game library"
            title="Game library"
          >
            ⌂
          </button>
        </nav>
        <div className="tower-footer__demo-badge" role="note">
          <span aria-hidden="true">✓</span>
          <div>
            <strong>NEXORA DEMO</strong>
            <small>Virtual play only</small>
          </div>
        </div>
      </div>

      <div className="tower-footer__legal">
        <span>© {new Date().getFullYear()} Nexora Games.</span>
        <strong aria-label="18 and over">18+</strong>
      </div>
    </footer>
  );
}

export default TowersClimbFooter;
