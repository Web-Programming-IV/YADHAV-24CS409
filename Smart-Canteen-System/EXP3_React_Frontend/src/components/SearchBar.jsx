function SearchBar({ value, onChange, placeholder = 'Search food items...' }) {
  return (
    <input
      type="search"
      className="search-input"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-label="Search food items"
    />
  );
}

export default SearchBar;
