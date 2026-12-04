import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { playableGames } from "../../Games/shared/game-catalog.js";
import Navbar from "../components/layout/Navbar.jsx";
import Sidebar from "../components/layout/Sidebar.jsx";
import "../styles/app.css";

function SidebarDrawer() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        className="sidebar-toggle"
        aria-label={open ? "Close sidebar" : "Open sidebar"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>
      {open && (
        <>
          <button
            className="sidebar-backdrop"
            aria-label="Close sidebar"
            onClick={() => setOpen(false)}
          />
          <div className="sidebar-drawer">
            <Sidebar collapsed={false} onToggle={() => setOpen(false)} />
          </div>
        </>
      )}
    </>
  );
}

export default function AppLayout() {
  const { pathname, hash, key } = useLocation();
  const casinoActive =
    pathname === "/casino" ||
    pathname === "/about-token" ||
    pathname.startsWith("/games/");

  useEffect(() => {
    const game = playableGames.find(
      (entry) => pathname === `/games/${entry.slug}`,
    );
    document.title = game
      ? `Nexora | ${game.name} Demo`
      : pathname === "/about-token"
        ? "Nexora | Token Wallet"
        : pathname === "/sports"
          ? "Nexora | Sports"
          : pathname === "/casino"
            ? "Nexora | Casino Lobby"
            : pathname === "/"
              ? "Nexora | Home"
              : "Nexora | Page not found";
    const frame = requestAnimationFrame(() => {
      const anchor = hash && document.getElementById(hash.slice(1));
      if (anchor) anchor.scrollIntoView();
      else window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);

  return (
    <div
      className={`app-shell${casinoActive ? " app-shell--casino" : ""}`}
      id="home"
    >
      <SidebarDrawer key={key} />
      <div className="app-main">
        <Navbar />
        <Outlet />
      </div>
    </div>
  );
}
