export default function LobbyFilters({
  query,
  onQueryChange,
  provider,
  onProviderChange,
  providers,
  categories,
  activeCategory,
  onCategoryChange,
}) {
  return (
    <div className="lobby-discovery">
      <div className="lobby-search-row">
        <label className="lobby-search">
          <span aria-hidden="true">⌕</span>
          <span className="sr-only">Search casino games</span>
          <input
            type="search"
            placeholder="Search games"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
          />
          {query && (
            <button aria-label="Clear search" onClick={() => onQueryChange("")}>
              ×
            </button>
          )}
        </label>
        <label className="lobby-provider">
          <span aria-hidden="true">▦</span>
          <span className="sr-only">Filter by provider</span>
          <select
            value={provider}
            onChange={(event) => onProviderChange(event.target.value)}
          >
            <option value="all">All providers</option>
            {providers.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
          <span className="select-chevron" aria-hidden="true">
            ⌄
          </span>
        </label>
      </div>
      <nav className="lobby-categories" aria-label="Lobby categories">
        <button
          className={activeCategory === "all" ? "is-active" : ""}
          aria-pressed={activeCategory === "all"}
          onClick={() => onCategoryChange("all")}
        >
          <span aria-hidden="true">▥</span> Lobby
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            className={activeCategory === category.id ? "is-active" : ""}
            aria-pressed={activeCategory === category.id}
            onClick={() => onCategoryChange(category.id)}
          >
            <span aria-hidden="true">{category.icon}</span>
            {category.title}
          </button>
        ))}
      </nav>
    </div>
  );
}
