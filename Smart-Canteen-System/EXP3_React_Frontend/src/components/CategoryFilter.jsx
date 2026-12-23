function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="filter-pills" role="group" aria-label="Filter food by category">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={`pill ${selected === category ? 'active' : ''}`}
          onClick={() => onSelect(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
