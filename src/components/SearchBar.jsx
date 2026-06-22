/**
 * SearchBar.jsx
 *
 * Real-time search input + category filter tabs.
 * Props:
 *  - query      {string}   current search text
 *  - onQuery    {fn}       called with new text on every keystroke
 *  - categories {string[]} list of category strings from API
 *  - selected   {string}   currently active category ('all' or a slug)
 *  - onCategory {fn}       called with category slug when a tab is clicked
 */

import { toTitleCase } from '../utils/helpers';

/* ── Search icon ─────────────────────────────────────────────────────────── */
const IconSearch = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const IconX = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6"  y1="6" x2="18" y2="18"/>
  </svg>
);

/* ── Component ───────────────────────────────────────────────────────────── */
const SearchBar = ({ query, onQuery, categories, selected, onCategory }) => {
  return (
    <div className="flex flex-col gap-4">

      {/* ── Search input ── */}
      <div className="relative group">
        {/* Icon */}
        <span className="absolute left-4 top-1/2 -translate-y-1/2
                         text-gray-500 group-focus-within:text-indigo-400
                         transition-colors duration-200 pointer-events-none">
          <IconSearch />
        </span>

        <input
          id="product-search"
          type="text"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="Search products by name or category…"
          className="input-field pl-12 pr-12"
          aria-label="Search products"
        />

        {/* Clear button */}
        {query && (
          <button
            onClick={() => onQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2
                       w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10
                       text-gray-400 hover:text-white
                       flex items-center justify-center
                       transition-all duration-150 active:scale-90"
            aria-label="Clear search"
          >
            <IconX />
          </button>
        )}
      </div>

      {/* ── Category tabs ── */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">

        {/* "All" tab */}
        <button
          onClick={() => onCategory('all')}
          className={`badge px-4 py-1.5 text-sm font-medium transition-all duration-200 active:scale-95
                      ${selected === 'all'
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/20'
                        : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
                      }`}
          aria-pressed={selected === 'all'}
        >
          All Products
        </button>

        {/* Dynamic category tabs */}
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategory(cat)}
            className={`badge px-4 py-1.5 text-sm font-medium transition-all duration-200 active:scale-95
                        ${selected === cat
                          ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/20'
                          : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
                        }`}
            aria-pressed={selected === cat}
          >
            {toTitleCase(cat)}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchBar;
