import "../styles/penalty.css";

function PenaltyFooter({ onBack }) {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="penalty-footer" aria-label="Penalty game information">
      <section className="penalty-footer__game-info">
        <div className="penalty-footer__cover">
          <span>1WIN GAMES</span>
          <strong>PENALTY</strong>
        </div>
        <div className="penalty-footer__description">
          <h1>Penalty</h1>
          <div className="penalty-footer__brand">1WIN GAMES</div>
          <h2>Penalty by 1win Games: play this instant game online at 1win</h2>
          <p>
            Penalty by 1win Games is an instant game with individual football
            shots and series. In series mode, each goal increases the
            multiplier, while a miss resets the streak and attempts return to
            the 1win start multiplier.
          </p>
          <button type="button" onClick={scrollToTop}>
            Read more <span aria-hidden="true">⌄</span>
          </button>
        </div>
      </section>

      <div className="penalty-footer__topbar">
        <a
          className="penalty-footer__wordmark"
          href="#top"
          aria-label="1win home"
        >
          <strong>NEXORA</strong>
        </a>
        <span className="penalty-footer__rule" aria-hidden="true" />
        <button className="penalty-footer__language" type="button">
          🇬🇧 <span>EN</span> <span aria-hidden="true">⌄</span>
        </button>
        <button
          className="penalty-footer__top-button"
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
        >
          ↑
        </button>
      </div>

      <section
        className="penalty-footer__features"
        aria-label="Penalty game features"
      >
        <article className="penalty-footer__feature">
          <span className="penalty-footer__feature-icon" aria-hidden="true">
            ↗
          </span>
          <h2>200 Points for installing the app</h2>
          <p>Available for Android and iOS</p>
          <button type="button">Install</button>
        </article>
        <article className="penalty-footer__feature">
          <span className="penalty-footer__feature-icon" aria-hidden="true">
            ▦
          </span>
          <h2>Application for Windows</h2>
          <p>Play Penalty on a desktop browser</p>
          <button type="button">Install</button>
        </article>
        <article className="penalty-footer__feature">
          <span className="penalty-footer__feature-icon" aria-hidden="true">
            ◎
          </span>
          <h2>
            Support <b>24/7</b>
          </h2>
          <p>Contact us if you still have questions</p>
          <button type="button">Contact support</button>
        </article>
      </section>

      <div className="penalty-footer__details">
        <nav className="penalty-footer__column" aria-label="Information">
          <h2>Information</h2>
          <a href="#top">Rules</a>
          <a href="#top">Promotions</a>
          <a href="#top">Partner program</a>
        </nav>
        <nav className="penalty-footer__column" aria-label="Categories">
          <h2>Categories</h2>
          <div className="penalty-footer__categories">
            <a href="#top">Live</a>
            <a href="#top">Live Casino</a>
            <a href="#top">Upcoming</a>
            <a href="#top">Poker</a>
            <a href="#top">Esports</a>
            <a href="#top">Casino</a>
            <a href="#top">Bonuses</a>
            <a href="#top">Forum</a>
          </div>
        </nav>
        <div className="penalty-footer__commercial">
          <div>
            <span>Partner program</span>
            <a href="#top">1w-aff.run ↗</a>
          </div>
          <div>
            <span>Commercial offers</span>
            <a href="#top">business@1win.social</a>
          </div>
        </div>
      </div>

      <div className="penalty-footer__bottom">
        <nav className="penalty-footer__socials" aria-label="Social links">
          <a href="#top" aria-label="WhatsApp">
            ◉
          </a>
          <a href="#top" aria-label="Telegram">
            ◆
          </a>
          <a href="#top" aria-label="Instagram">
            ◎
          </a>
          <a href="#top" aria-label="Facebook">
            f
          </a>
          <a href="#top" aria-label="X">
            X
          </a>
          <a href="#top" aria-label="Pinterest">
            p
          </a>
          <a href="#top" aria-label="Threads">
            ◌
          </a>
          <a href="#top" aria-label="Discord">
            •••
          </a>
        </nav>
        <button
          type="button"
          onClick={onBack}
          className="penalty-footer__gamecheck"
          aria-label="Back to game library"
        >
          <svg
            className="penalty-footer__qr"
            viewBox="0 0 56 56"
            aria-hidden="true"
          >
            <rect width="56" height="56" fill="#ffffff" />
            <g fill="#071910">
              <path d="M4 4h18v18H4Zm4 4v10h10V8Z" fillRule="evenodd" />
              <path d="M34 4h18v18H34Zm4 4v10h10V8Z" fillRule="evenodd" />
              <path d="M4 34h18v18H4Zm4 4v10h10V38Z" fillRule="evenodd" />
              <path d="M10 10h6v6h-6Zm30 0h6v6h-6Zm-30 30h6v6h-6Z" />
              <path d="M26 5h4v4h-4zm-2 8h5v5h-5zm4 7h5v5h-5zm-3 8h4v4h-4zm8-10h4v4h-4zm6 7h4v4h-4zm7 5h5v5h-5zm-10 3h5v5h-5zm12 7h4v4h-4zm-13 1h4v5h-4zm-11-7h5v5h-5z" />
              <path d="M26 32h5v3h-5zm7-5h3v8h-3zm11-2h3v5h-3zm-18 12h3v8h-3z" />
            </g>
          </svg>
          <span className="penalty-footer__gamecheck-copy">
            <strong>
              <b>GAME</b>CHECK
            </strong>
            <small>CLICK OR SCAN</small>
            <em>Member ID: GCS00178</em>
          </span>
        </button>
      </div>
    </footer>
  );
}

export default PenaltyFooter;
