import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "../../styles/layout/navbar.css";

const links = [
  { label: "Home", to: "/", end: true },
  { label: "Casino", to: "/casino" },
  { label: "Free money", to: "/#free-money", section: true },
  { label: "Sports", to: "/sports" },
  { label: "Wallet", to: "/about-token" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link className="navbar__brand" to="/" aria-label="Nexora home">
          <span className="navbar__brand-name">NEXORA</span>
        </Link>

        <nav
          className={`navbar__nav${menuOpen ? " navbar__nav--open" : ""}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          <div className="navbar__links">
            {links.map(({ label, to, end, section }) => (
              <NavLink
                key={label}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `navbar__link${isActive && !section ? " navbar__link--active" : ""}`
                }
                aria-current={section ? false : undefined}
                onClick={() => setMenuOpen(false)}
              >
                <span className="nav-icon" aria-hidden="true">
                  {
                    {
                      Home: "⌂",
                      Casino: "✿",
                      "Free money": "＄",
                      Sports: "◉",
                      Wallet: "▣",
                    }[label]
                  }
                </span>
                {label}
              </NavLink>
            ))}
          </div>
        </nav>

        <div className="navbar__actions">
          <a
            className="navbar__button navbar__button--login"
            href={import.meta.env.VITE_LOGIN_URL || "/#account"}
          >
            Login
          </a>
          <a
            className="navbar__button navbar__button--register"
            href={import.meta.env.VITE_REGISTER_URL || "/#account"}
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
