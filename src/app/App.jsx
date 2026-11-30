import { useEffect, useState } from "react";
import Navbar from "../components/layout/Navbar.jsx";
import Sidebar from "../components/layout/Sidebar.jsx";
import HomePage from "../features/home/HomePage.jsx";
import CasinoLobby from "../features/casino/CasinoLobby.jsx";
import Sports from "../features/sports/components/Sports/Sports.jsx";
import "../styles/app.css";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [hash, setHash] = useState(window.location.hash);
  const casinoActive = hash.startsWith("#/casino");
  const sportsActive = hash === "#sports" || hash.startsWith("#/sports");

  useEffect(() => {
    document.title = casinoActive
      ? "Nexora | Casino Lobby"
      : sportsActive
        ? "Nexora | Sports"
        : "Nexora | Home";
  }, [casinoActive, sportsActive]);

  useEffect(() => {
    function handleNavigation() {
      setHash(window.location.hash);
      setSidebarOpen(false);
      if (
        window.location.hash === "#/casino" ||
        window.location.hash === "#home" ||
        window.location.hash === "#sports" ||
        window.location.hash === "#/sports"
      )
        window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", handleNavigation);
    return () => window.removeEventListener("hashchange", handleNavigation);
  }, []);

  return (
    <div
      className={`app-shell${casinoActive ? " app-shell--casino" : ""}${sportsActive ? " app-shell--sports" : ""}`}
      id="home"
    >
      <button
        className="sidebar-toggle"
        aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
        aria-expanded={sidebarOpen}
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        ☰
      </button>
      {sidebarOpen && (
        <>
          <button
            className="sidebar-backdrop"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="sidebar-drawer">
            <Sidebar collapsed={false} onToggle={() => setSidebarOpen(false)} />
          </div>
        </>
      )}
      <div className="app-main">
        <Navbar casinoActive={casinoActive} sportsActive={sportsActive} />
        {casinoActive ? (
          <CasinoLobby />
        ) : sportsActive ? (
          <Sports />
        ) : (
          <HomePage />
        )}
      </div>
    </div>
  );
}
