import { useCallback } from 'react';

/**
 * SearchBar styled to match Celebrare's clean white aesthetic.
 */
export default function SearchBar({ query, onChange }) {
  const handleChange = useCallback((e) => onChange(e.target.value), [onChange]);
  const handleClear = useCallback(() => onChange(''), [onChange]);

  return (
    <div className="relative w-full max-w-sm">
      {/* Search icon */}
      <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none">
        <svg className="w-4 h-4 text-celebrare-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      <input
        id="search-input"
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Search by author name…"
        className="search-input"
      />

      {/* Clear button */}
      {query && (
        <button
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute inset-y-0 right-3.5 flex items-center text-celebrare-muted hover:text-brand-600 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}
