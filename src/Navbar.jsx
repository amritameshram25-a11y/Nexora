import { useState } from "react";
import "./Navbar.css";

const links = ["Home", "Casino", "Free money", "Sports"];

function Navbar() {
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
              const isActive = link === "Home";

              return (
                <a
                  className={`navbar__link${isActive ? " navbar__link--active" : ""}`}
                  href={`#${link.toLowerCase()}`}
                  key={link}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {link}
                </a>
              );
            })}
          </div>
        </nav>

        <div className="navbar__actions">
          <a className="navbar__button navbar__button--login" href="#login">
            Login
          </a>
          <a className="navbar__button navbar__button--register" href="#register">
            Registration
          </a>
          <button
            className={`navbar__menu-button${menuOpen ? " navbar__menu-button--open" : ""}`}
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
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
