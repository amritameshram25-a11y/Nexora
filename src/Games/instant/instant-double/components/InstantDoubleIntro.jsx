import { useEffect, useState } from "react";
import InstantDoubleFooter from "./InstantDoubleFooter.jsx";
import "../styles/instant-double-intro.css";
import "../styles/instant-double-footer.css";

function InstantDouble({ onBack }) {
  const [currency, setCurrency] = useState("INR");
  const [demoModeEnabled, setDemoModeEnabled] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);

    function syncFullscreenState() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }

    document.addEventListener("fullscreenchange", syncFullscreenState);
    return () =>
      document.removeEventListener("fullscreenchange", syncFullscreenState);
  }, []);

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      setMessage("Could not change fullscreen mode.");
    }
  }

  async function shareDemo() {
    if (!navigator.share) {
      setMessage("Sharing is not supported in this browser.");
      return;
    }

    try {
      await navigator.share({
        title: "Instant Double demo",
        text: "Try the Nexora Instant Double preview.",
        url: window.location.href,
      });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setMessage("Could not share the preview.");
      }
    }
  }

  return (
    <main className="instant-double-intro">
      <header className="instant-double-intro__header">
        <button
          className="instant-double-intro__back"
          type="button"
          onClick={onBack}
        >
          <span aria-hidden="true">‹</span> Back
        </button>
        <button
          className="instant-double-intro__mode"
          type="button"
          aria-pressed={demoModeEnabled}
          onClick={() => setDemoModeEnabled((enabled) => !enabled)}
        >
          Demo mode
          <span className={demoModeEnabled ? "is-on" : ""} aria-hidden="true" />
        </button>
        <div className="instant-double-intro__tools">
          <button
            type="button"
            onClick={shareDemo}
            aria-label="Share preview"
            title="Share preview"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 15V3m0 0L8 7m4-4 4 4M5 12v7h14v-7" />
            </svg>
          </button>
          <button
            type="button"
            className={bookmarked ? "is-active" : ""}
            onClick={() => setBookmarked((saved) => !saved)}
            aria-label={bookmarked ? "Remove bookmark" : "Bookmark game"}
            aria-pressed={bookmarked}
            title={bookmarked ? "Remove bookmark" : "Bookmark game"}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4Z" />
            </svg>
          </button>
          <button
            type="button"
            className={isFullscreen ? "is-active" : ""}
            onClick={toggleFullscreen}
            aria-label={
              isFullscreen ? "Exit fullscreen mode" : "Enter fullscreen mode"
            }
            title={
              isFullscreen ? "Exit fullscreen mode" : "Enter fullscreen mode"
            }
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M8 8l-5-5m13 5 5-5M3 21l5-5m13 5-5-5" />
            </svg>
          </button>
        </div>
      </header>

      <section
        className="instant-double-intro__stage"
        id="instant-double-stage"
        aria-label="Instant Double options"
      >
        <div className="instant-double-intro__dialog">
          <div className="instant-double-intro__currency-row">
            <label htmlFor="instant-double-currency">
              Game balance currency
            </label>
            <select
              id="instant-double-currency"
              value={currency}
              onChange={(event) => setCurrency(event.target.value)}
            >
              <option value="INR">🇮🇳 INR</option>
              <option value="USD">🇺🇸 USD</option>
              <option value="EUR">🇪🇺 EUR</option>
            </select>
          </div>
          <div className="instant-double-intro__actions">
            <button
              type="button"
              onClick={() =>
                setMessage(
                  "Real-money play is unavailable. This is a demo preview.",
                )
              }
            >
              Play
            </button>
            <button
              type="button"
              onClick={() =>
                setMessage("The Instant Double demo screen is coming next.")
              }
            >
              Demo mode
            </button>
          </div>
          {message && (
            <p className="instant-double-intro__message" role="status">
              {message}
            </p>
          )}
        </div>
      </section>
      <InstantDoubleFooter onBack={onBack} />
    </main>
  );
}

export default InstantDouble;
