import { useState } from "react";
import "../../styles/layout/navbar.css";

const links = ["Home", "Casino", "Free money", "Sports"];

function Navbar({ casinoActive = false, sportsActive = false }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <a className="navbar__brand" href="#home" aria-label="Nexora home">
          <span className="navbar__brand-name">NEXORA</span>
        </a>

        <nav
          className={`navbar__nav${menuOpen ? " navbar__nav--open" : ""}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          <div className="navbar__links">
            {links.map((link) => {
              const isActive =
                link ===
                (casinoActive ? "Casino" : sportsActive ? "Sports" : "Home");

              return (
                <a
                  className={`navbar__link${isActive ? " navbar__link--active" : ""}`}
                  href={
                    link === "Casino"
                      ? "#/casino"
                      : link === "Home"
                        ? "#home"
                        : `#${link.toLowerCase().replaceAll(" ", "-")}`
                  }
                  key={link}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="nav-icon" aria-hidden="true">
                    {
                      {
                        Home: "⌂",
                        Casino: "✿",
                        "Free money": "＄",
                        Sports: "◉",
                      }[link]
                    }
                  </span>
                  {link}
                </a>
              );
            })}
          </div>
        </nav>

        <div className="navbar__actions">
          <a
            className="navbar__button navbar__button--login"
            href={import.meta.env.VITE_LOGIN_URL || "#account"}
          >
            Login
          </a>
          <a
            className="navbar__button navbar__button--register"
            href={import.meta.env.VITE_REGISTER_URL || "#account"}
          >
            Registration
          </a>
          <button
            className={`navbar__menu-button${menuOpen ? " navbar__menu-button--open" : ""}`}
            type="button"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
