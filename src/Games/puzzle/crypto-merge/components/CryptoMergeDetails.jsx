import { useState } from "react";
import { CryptoArtwork } from "../../../shared/components/GameArtwork.jsx";
import "../../../instant/dice/styles/game-info.css";

const descriptionId = "crypto-merge-details-description";

function CryptoMergeDetails({ onPlayDemo }) {
  const [showMore, setShowMore] = useState(false);

  function showGameInfo() {
    setShowMore(true);
    document.getElementById(descriptionId)?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <section className="game-details game-details--catalog game-details--embedded">
      <div className="game-details__catalog-content">
        <section
          className="game-details__overview"
          aria-labelledby="crypto-merge-details-title"
        >
          <div className="game-details__cover">
            <span className="game-details__cover-tag">MERGE PUZZLE</span>
            <span className="game-details__cover-title" aria-hidden="true">
              CRYPTO
              <br />
              MERGE
            </span>
            <CryptoArtwork className="game-details__artwork" />
          </div>
          <div className="game-details__overview-copy">
            <h1 id="crypto-merge-details-title">Crypto Merge</h1>
            <p className="game-details__publisher">
              <span className="game-details__publisher-mark" aria-hidden="true">
                N
              </span>
              Nexora
            </p>
            <section className="game-details__description" id={descriptionId}>
              <h2>Crypto Merge — Risk Puzzle</h2>
              <p>
                Reveal tiles on a 3×3 board. Safe steps increase your
                multiplier; collecting ends the round and adds demo points only.
              </p>
              {showMore && (
                <p className="game-details__more">
                  Choose low, medium, or high risk before taking a step. Points
                  are fictional, have no cash value, and cannot be withdrawn.
                </p>
              )}
              <div className="game-details__description-actions">
                <button
                  className="game-details__read-more"
                  type="button"
                  onClick={() => setShowMore((current) => !current)}
                  aria-expanded={showMore}
                >
                  {showMore ? "Read less" : "Read more"}
                  <span aria-hidden="true">{showMore ? "⌃" : "⌄"}</span>
                </button>
              </div>
            </section>
          </div>
        </section>

        <div className="game-details__footer-topbar">
          <div className="game-details__footer-wordmark">
            <span className="game-details__publisher-mark" aria-hidden="true">
              N
            </span>
            <strong>NEXORA</strong>
          </div>
          <span className="game-details__footer-rule" />
          <span className="game-details__language">
            EN <span aria-hidden="true">⌄</span>
          </span>
          <button
            className="game-details__back-to-top"
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
          >
            ↑
          </button>
        </div>

        <section
          className="game-details__feature-grid"
          aria-label="About Crypto Merge"
        >
          <article className="game-details__feature-card">
            <span className="game-details__feature-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M5 18V6h14v12H5Zm3-3 3-3 2 2 4-5" />
              </svg>
            </span>
            <h3>Play the puzzle</h3>
            <p>Open the merge board and play in your browser.</p>
            <button type="button" onClick={onPlayDemo}>
              Open demo
            </button>
          </article>
          <article className="game-details__feature-card">
            <span className="game-details__feature-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />
              </svg>
            </span>
            <h3>Game guide</h3>
            <p>Learn how risk, safe tiles, and multipliers work.</p>
            <button type="button" onClick={showGameInfo}>
              Read the guide
            </button>
          </article>
          <article className="game-details__feature-card">
            <span className="game-details__feature-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M4 5h16v12H9l-5 3V5Z" />
                <path d="M8 10h.01M12 10h.01M16 10h.01" />
              </svg>
            </span>
            <h3>Demo information</h3>
            <p>Points only. No account, wallet, or real crypto needed.</p>
            <button type="button" onClick={showGameInfo}>
              Demo details
            </button>
          </article>
        </section>

        <footer className="game-details__catalog-footer">
          <div
            className="game-details__footer-column"
            id="crypto-merge-categories"
          >
            <h3>Information</h3>
            <a href={`#${descriptionId}`}>Rules</a>
            <a href={`#${descriptionId}`}>How to play</a>
            <a href={`#${descriptionId}`}>Demo guide</a>
          </div>
          <div className="game-details__footer-column">
            <h3>Categories</h3>
            <div className="game-details__category-links">
              <a href="#crypto-merge-details-title">Puzzle</a>
              <a href="#crypto-merge-details-title">Risk puzzle</a>
              <a href="#crypto-merge-details-title">Casual</a>
              <a href="#crypto-merge-details-title">Demo games</a>
            </div>
          </div>
          <div className="game-details__footer-note">
            <div className="game-details__footer-note-row">
              <div>
                <span>How to play</span>
                <p>Reveal tiles and avoid hazards</p>
              </div>
              <span className="game-details__note-icon" aria-hidden="true">
                ↗
              </span>
            </div>
            <div className="game-details__footer-note-row">
              <div>
                <span>Demo information</span>
                <p>Fictional points · no real crypto</p>
              </div>
              <span className="game-details__note-icon" aria-hidden="true">
                i
              </span>
            </div>
          </div>
        </footer>

        <div className="game-details__bottomline">
          <div
            className="game-details__footer-actions"
            aria-label="Crypto Merge links"
          >
            <a
              href="#crypto-merge-details-title"
              aria-label="Crypto Merge"
              title="Crypto Merge"
            >
              C
            </a>
            <a
              href={`#${descriptionId}`}
              aria-label="Game information"
              title="Game information"
            >
              i
            </a>
            <a href={`#${descriptionId}`} aria-label="Rules" title="Rules">
              ≡
            </a>
            <a
              href="#crypto-merge-categories"
              aria-label="Categories"
              title="Categories"
            >
              #
            </a>
            <button
              type="button"
              onClick={onPlayDemo}
              aria-label="Open demo"
              title="Open demo"
            >
              ▶
            </button>
            <button
              type="button"
              onClick={showGameInfo}
              aria-label="Read the guide"
              title="Read the guide"
            >
              ?
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
            >
              ↑
            </button>
          </div>
          <span className="game-details__bottomline-note">
            Demo puzzle · no account needed
          </span>
        </div>
      </div>
    </section>
  );
}

export default CryptoMergeDetails;
