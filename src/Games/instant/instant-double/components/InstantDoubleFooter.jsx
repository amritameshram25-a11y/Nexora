function InstantDoubleFooter({ onBack }) {
  const year = new Date().getFullYear();

  return (
    <footer
      className="instant-double-footer"
      aria-label="Nexora Games information"
    >
      <section
        className="instant-double-footer__features"
        aria-label="Instant Double demo"
      >
        <article className="instant-double-footer__feature">
          <span
            className="instant-double-footer__feature-icon"
            aria-hidden="true"
          >
            ↗
          </span>
          <h2>Play in your browser</h2>
          <p>Preview Instant Double here. No app installation is configured.</p>
          <a href="#instant-double-stage">Open preview</a>
        </article>
        <article className="instant-double-footer__feature">
          <span
            className="instant-double-footer__feature-icon"
            aria-hidden="true"
          >
            ▦
          </span>
          <h2>Desktop and mobile</h2>
          <p>Use this entry screen in a desktop or mobile browser.</p>
          <a href="#instant-double-currency">View options</a>
        </article>
        <article className="instant-double-footer__feature">
          <span
            className="instant-double-footer__feature-icon"
            aria-hidden="true"
          >
            i
          </span>
          <h2>Demo information</h2>
          <p>Preview only; no real-money play or live support is connected.</p>
          <a href="#instant-double-demo-notice">Demo details</a>
        </article>
      </section>

      <div className="instant-double-footer__details">
        <nav className="instant-double-footer__column" aria-label="Information">
          <h2>Information</h2>
          <a href="#instant-double-stage">Game options</a>
          <a href="#instant-double-currency">Currency</a>
          <a href="#instant-double-demo-notice">Demo notice</a>
        </nav>
        <nav
          className="instant-double-footer__column"
          aria-label="Game sections"
        >
          <h2>Game sections</h2>
          <div className="instant-double-footer__game-links">
            <a href="#instant-double-stage">Instant Double</a>
            <a href="#instant-double-currency">Currency</a>
            <a href="#instant-double-stage">Demo mode</a>
            <a href="#instant-double-demo-notice">More screens</a>
          </div>
        </nav>
        <div className="instant-double-footer__notes">
          <div className="instant-double-footer__note-row">
            <div>
              <span>How to continue</span>
              <p>The next game screen will follow your next reference.</p>
            </div>
            <span aria-hidden="true">↗</span>
          </div>
          <div
            className="instant-double-footer__note-row"
            id="instant-double-demo-notice"
          >
            <div>
              <span>Demo notice</span>
              <p>
                Virtual preview only; no live player count or real-money play.
              </p>
            </div>
            <span aria-hidden="true">i</span>
          </div>
        </div>
      </div>

      <div className="instant-double-footer__bottom">
        <nav
          className="instant-double-footer__shortcuts"
          aria-label="Quick links"
        >
          <a
            href="#instant-double-stage"
            aria-label="Game options"
            title="Game options"
          >
            ◇
          </a>
          <a
            href="#instant-double-currency"
            aria-label="Currency"
            title="Currency"
          >
            $
          </a>
          <a
            href="#instant-double-demo-notice"
            aria-label="Demo information"
            title="Demo information"
          >
            i
          </a>
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to game library"
            title="Game library"
          >
            ⌂
          </button>
        </nav>
        <div className="instant-double-footer__demo-badge" role="note">
          <span aria-hidden="true">✓</span>
          <div>
            <strong>NEXORA DEMO</strong>
            <small>Preview only</small>
          </div>
        </div>
      </div>

      <div className="instant-double-footer__legal">
        <span>© {year} Nexora Games.</span>
        <strong aria-label="18 and over">18+</strong>
      </div>
    </footer>
  );
}

export default InstantDoubleFooter;
