export default function SportsCategories({
  categories,
  activeCategory,
  onCategoryChange,
}) {
  return (
    <nav className="sports-categories" aria-label="Sports categories">
      {categories.map((category) => (
        <button
          className={`sports-categories__item${activeCategory === category.id ? " is-active" : ""}`}
          key={category.id}
          type="button"
          aria-pressed={activeCategory === category.id}
          onClick={() => onCategoryChange(category.id)}
        >
          <span className="sports-categories__icon" aria-hidden="true">
            {category.icon}
          </span>
          <span className="sports-categories__label">{category.label}</span>
        </button>
      ))}
    </nav>
  );
}
