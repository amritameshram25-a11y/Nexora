import { useState } from "react";
import { DiceArtwork } from "../../../shared/components/GameArtwork.jsx";
import "../styles/game-info.css";

function GameDetails({ onPlayDemo }) {
  const [showMore, setShowMore] = useState(false);

  function showGameInfo() {
    setShowMore(true);
    document.getElementById("game-details-description")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <section className="game-details game-details--catalog game-details--embedded">
      <div className="game-details__catalog-content">
        <section
          className="game-details__overview"
          aria-labelledby="game-details-title"
        >
          <div className="game-details__cover">
            <span className="game-details__cover-tag">NUMBER GAME</span>
            <span className="game-details__cover-title" aria-hidden="true">
              DICE
            </span>
            <DiceArtwork className="game-details__artwork" />
          </div>
          <div className="game-details__overview-copy">
            <h1 id="game-details-title">Dice</h1>
            <p className="game-details__publisher">
              <span className="game-details__publisher-mark" aria-hidden="true">
                N
              </span>
              Nexora
            </p>
            <section
              className="game-details__description"
              id="game-details-description"
            >
              <h2>Dice Game — Number Lab</h2>
              <p>
                Explore a simple random-number demo. Choose a target and
                generate a number from 1 to 100 to see how probability changes.
              </p>
              {showMore && (
                <p className="game-details__more">
                  Every number from 1 to 100 is equally likely. The marker
                  follows each result and the guide explains how many outcomes
                  meet your target.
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
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            title="Back to top"
          >
            ↑
          </button>
        </div>

        <section
          className="game-details__feature-grid"
          aria-label="About the demo"
        >
          <article className="game-details__feature-card">
            <span className="game-details__feature-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M5 18V6h14v12H5Zm3-3 3-3 2 2 4-5" />
              </svg>
            </span>
            <h3>Play the dice demo</h3>
            <p>Open the number game in your browser. No download is needed.</p>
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
            <p>Learn how the 1–100 scale and probability work.</p>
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
            <h3>Demo help</h3>
            <p>Find out how results are generated in this educational demo.</p>
            <button type="button" onClick={showGameInfo}>
              Demo information
            </button>
          </article>
        </section>

        <footer className="game-details__catalog-footer">
          <div
            className="game-details__footer-column"
            id="game-details-categories"
          >
            <h3>Information</h3>
            <a href="#game-details-description">Rules</a>
            <a href="#game-details-description">How to play</a>
            <a href="#game-details-description">Probability guide</a>
          </div>
          <div className="game-details__footer-column">
            <h3>Categories</h3>
            <div className="game-details__category-links">
              <a href="#game-details-title">Dice</a>
              <a href="#game-details-title">Number range</a>
              <a href="#game-details-description">Probability</a>
              <a href="#game-details-description">Demo modes</a>
            </div>
          </div>
          <div className="game-details__footer-note">
            <div className="game-details__footer-note-row">
              <div>
                <span>How to play</span>
                <p>Choose a target and generate a number</p>
              </div>
              <span className="game-details__note-icon" aria-hidden="true">
                ↗
              </span>
            </div>
            <div className="game-details__footer-note-row">
              <div>
                <span>Demo information</span>
                <p>Free to explore · no account required</p>
              </div>
              <span className="game-details__note-icon" aria-hidden="true">
                i
              </span>
            </div>
          </div>
        </footer>
        <div className="game-details__bottomline">
          <div className="game-details__footer-actions" aria-label="Demo links">
            <a
              href="#game-details-title"
              aria-label="Dice game"
              title="Dice game"
            >
              D
            </a>
            <a
              href="#game-details-description"
              aria-label="Game information"
              title="Game information"
            >
              i
            </a>
            <a
              href="#game-details-description"
              aria-label="Rules"
              title="Rules"
            >
              ≡
            </a>
            <a
              href="#game-details-categories"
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
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              title="Back to top"
            >
              ↑
            </button>
          </div>
          <span className="game-details__bottomline-note">
            Educational demo · 1–100 · no account needed
          </span>
        </div>
      </div>
    </section>
  );
}

export default GameDetails;
