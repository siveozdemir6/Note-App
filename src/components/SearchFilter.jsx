import './SearchFilter.css';

function SearchFilter({ searchTerm, onSearchChange }) {
  return (
    <div className="search-filter">
      <div className="search-input-wrapper">
        <svg
          className="search-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="text"
          className="search-input"
          placeholder="Notlarınızda arayın..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchTerm && (
          <button
            className="clear-btn"
            onClick={() => onSearchChange('')}
            title="Temizle"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchFilter;
