import { useEffect, useState } from "react";
import CryptoMergeDetails from "./CryptoMergeDetails.jsx";
import "../styles/crypto-merge-intro.css";

function CryptoMergeIntro({ onBack, onPlayDemo }) {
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
        title: "Crypto Merge demo",
        text: "Try the Nexora Crypto Merge puzzle demo.",
        url: window.location.href,
      });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setMessage("Could not share the demo.");
      }
    }
  }

  return (
    <main className="crypto-merge-intro">
      <header className="crypto-merge-intro__header">
        <button
          className="crypto-merge-intro__back"
          type="button"
          onClick={onBack}
        >
          <span aria-hidden="true">‹</span> Back
        </button>
        <button
          className="crypto-merge-intro__mode"
          type="button"
          onClick={onPlayDemo}
          aria-label="Open demo mode"
        >
          Demo mode{" "}
          <span className="crypto-merge-intro__switch" aria-hidden="true" />
        </button>
        <div className="crypto-merge-intro__tools">
          <button
            type="button"
            onClick={shareDemo}
            aria-label="Share demo"
            title="Share demo"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 15V3m0 0L8 7m4-4 4 4M5 12v7h14v-7" />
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
        className="crypto-merge-intro__stage"
        aria-label="Crypto Merge demo options"
      >
        <div className="crypto-merge-intro__dialog">
          <p>You can play in demo mode</p>
          <div className="crypto-merge-intro__actions">
            <button
              type="button"
              onClick={() =>
                setMessage(
                  "Login is not needed for this demo. Choose Demo mode to play.",
                )
              }
            >
              Log in
            </button>
            <button type="button" onClick={onPlayDemo}>
              Demo mode
            </button>
          </div>
          {message && (
            <p className="crypto-merge-intro__message" role="status">
              {message}
            </p>
          )}
        </div>
      </section>

      <div className="crypto-merge-intro__catalog">
        <CryptoMergeDetails onPlayDemo={onPlayDemo} />
      </div>
    </main>
  );
}

export default CryptoMergeIntro;
