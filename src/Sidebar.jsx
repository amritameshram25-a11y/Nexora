import "./Sidebar.css";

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
    <a
      className={`sidebar__link${item.muted ? " sidebar__link--muted" : ""}`}
      href={`#${item.label.toLowerCase().replaceAll(" ", "-")}`}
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
    </a>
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
        <a className="sidebar__account" href="#login">
          <span className="sidebar__avatar" aria-hidden="true">
            <span />
          </span>
          <span className="sidebar__account-label">Log in</span>
          <span className="sidebar__account-arrow" aria-hidden="true">
            ›
          </span>
        </a>

        <a className="sidebar__offer" href="#free-money">
          <span className="sidebar__offer-copy">
            <strong>Free</strong>
            <strong>money</strong>
          </span>
          <span className="sidebar__cash" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </a>

        <a className="sidebar__token" href="#token">
          <span className="sidebar__token-mark" aria-hidden="true">
            1W
          </span>
          <span className="sidebar__token-copy">
            <span>
              1win Token <span className="sidebar__token-symbol">(1WIN)</span>
            </span>
            <small>USDT 0.03687274 <span className="sidebar__token-change">-2.43%</span></small>
          </span>
        </a>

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
        <a className="sidebar__app-promo" href="#download">
          <span className="sidebar__app-icon" aria-hidden="true">
            ⊞
          </span>
          <span className="sidebar__app-copy">
            <strong>1win for OS</strong>
            <small>Instant access to the platform with our app</small>
          </span>
          <span className="sidebar__app-arrow" aria-hidden="true">
            ›
          </span>
        </a>

        <div className="sidebar__socials" aria-label="Social links">
          <a href="#whatsapp" aria-label="WhatsApp">◉</a>
          <a href="#telegram" aria-label="Telegram">➤</a>
          <a href="#instagram" aria-label="Instagram">◎</a>
          <button type="button" aria-label="More social links">⋮</button>
          <button className="sidebar__language" type="button">
            <span aria-hidden="true">🇬🇧</span>
            EN
            <span aria-hidden="true">⌄</span>
          </button>
        </div>

        <div className="sidebar__divider sidebar__divider--footer" />

        <a className="sidebar__support" href="#support">
          <span className="sidebar__support-icon" aria-hidden="true">●</span>
          <span className="sidebar__support-label">Support</span>
          <strong>24/7</strong>
        </a>
      </div>
    </aside>
  );
}

export default Sidebar;
