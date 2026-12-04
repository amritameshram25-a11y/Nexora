import { Link } from "react-router-dom";
import "../../styles/layout/sidebar.css";

const mainLinks = [
  { label: "Casino", icon: "⚄", expandable: true },
  { label: "Sports", icon: "⚽", expandable: true },
  { label: "Markets", icon: "↗", expandable: true },
  { label: "Betwave", icon: "B", expandable: true },
  { label: "Bonuses", icon: "♟", badge: "1" },
  { label: "VIP Loyalty Program", icon: "♜" },
  { label: "VIP Club", icon: "♛" },
];

const moreLinks = [
  { label: "Promotions", icon: "✿" },
  { label: "Blog", icon: "▤" },
  { label: "Forum", icon: "◉" },
  { label: "Trading", icon: "↗" },
  { label: "Poker", icon: "♠", muted: true },
];

function SidebarLink({ item }) {
  return (
    <Link
      className={`sidebar__link${item.muted ? " sidebar__link--muted" : ""}`}
      to={
        item.label === "Casino"
          ? "/casino"
          : item.label === "Sports"
            ? "/sports"
            : `/#${item.label.toLowerCase().replaceAll(" ", "-")}`
      }
      title={item.label}
    >
      <span
        className={`sidebar__icon${item.icon === "B" ? " sidebar__icon--betwave" : ""}`}
        aria-hidden="true"
      >
        {item.icon}
      </span>
      <span className="sidebar__label">{item.label}</span>
      {item.badge && <span className="sidebar__badge">{item.badge}</span>}
      {item.expandable && (
        <span className="sidebar__chevron" aria-hidden="true">
          ⌄
        </span>
      )}
    </Link>
  );
}

function Sidebar({ collapsed, onToggle }) {
  return (
    <aside
      className={`sidebar${collapsed ? " sidebar--collapsed" : ""}`}
      aria-label="Casino sidebar"
    >
      <button
        className="sidebar__collapse"
        type="button"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        aria-expanded={!collapsed}
        onClick={onToggle}
      >
        {collapsed ? "»" : "«"}
      </button>

      <div className="sidebar__scroll">
        <Link className="sidebar__account" to="/#login">
          <span className="sidebar__avatar" aria-hidden="true">
            <span />
          </span>
          <span className="sidebar__account-label">Log in</span>
          <span className="sidebar__account-arrow" aria-hidden="true">
            ›
          </span>
        </Link>

        <Link className="sidebar__offer" to="/#free-money">
          <span className="sidebar__offer-copy">
            <strong>Free</strong>
            <strong>money</strong>
          </span>
          <span className="sidebar__cash" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </Link>

        <Link className="sidebar__token" to="/about-token">
          <span className="sidebar__token-mark" aria-hidden="true">
            N
          </span>
          <span className="sidebar__token-copy">
            <span>
              Nexora Token <span className="sidebar__token-symbol">(NEX)</span>
            </span>
            <small>
              USDT 0.03687274{" "}
              <span className="sidebar__token-change">-2.43%</span>
            </small>
          </span>
        </Link>

        <div className="sidebar__divider" />

        <nav className="sidebar__menu" aria-label="Casino menu">
          {mainLinks.map((item) => (
            <SidebarLink item={item} key={item.label} />
          ))}
        </nav>

        <div className="sidebar__divider sidebar__divider--section" />

        <nav className="sidebar__menu" aria-label="More links">
          {moreLinks.map((item) => (
            <SidebarLink item={item} key={item.label} />
          ))}
        </nav>
      </div>

      <div className="sidebar__footer">
        <Link className="sidebar__app-promo" to="/#download">
          <span className="sidebar__app-icon" aria-hidden="true">
            ⊞
          </span>
          <span className="sidebar__app-copy">
            <strong>Nexora for OS</strong>
            <small>Instant access to the platform with our app</small>
          </span>
          <span className="sidebar__app-arrow" aria-hidden="true">
            ›
          </span>
        </Link>

        <div className="sidebar__divider sidebar__divider--footer" />

        <Link className="sidebar__support" to="/#support">
          <span className="sidebar__support-icon" aria-hidden="true">
            ●
          </span>
          <span className="sidebar__support-label">Support</span>
          <strong>24/7</strong>
        </Link>
      </div>
    </aside>
  );
}

export default Sidebar;
