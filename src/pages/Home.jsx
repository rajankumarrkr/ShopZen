/**
 * Home.jsx
 *
 * Product listing page:
 *  - Hero banner with animated gradient headline
 *  - Real-time search + category filter (SearchBar)
 *  - Skeleton loaders while fetching (Loader)
 *  - Responsive product grid (ProductCard)
 *  - Error and empty states (EmptyState)
 *  - "No results" state when filters produce nothing
 */

import { useState, useEffect, useMemo, useCallback } from 'react';
import { fetchProducts } from '../services/productService';
import ProductCard  from '../components/ProductCard';
import SearchBar    from '../components/SearchBar';
import Loader       from '../components/Loader';
import EmptyState   from '../components/EmptyState';

/* ─── Icon ───────────────────────────────────────────────────────────────── */
const IconRefresh = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10"/>
    <path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/>
  </svg>
);

/* ─── Home ───────────────────────────────────────────────────────────────── */
const Home = () => {
  /* Data state */
  const [products,   setProducts]   = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState(null);

  /* Filter state */
  const [query,    setQuery]    = useState('');
  const [selected, setSelected] = useState('all');

  /* ── Fetch ── */
  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchProducts();
      setProducts(data);
      // Derive unique categories from response
      const cats = [...new Set(data.map((p) => p.category))];
      setCategories(cats);
    } catch (err) {
      setError(err.message || 'Failed to load products.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  /* ── Filter logic (memoised for performance) ── */
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchCategory = selected === 'all' || p.category === selected;
      const matchSearch   = !q
        || p.title.toLowerCase().includes(q)
        || p.category.toLowerCase().includes(q)
        || p.description.toLowerCase().includes(q);
      return matchCategory && matchSearch;
    });
  }, [products, query, selected]);

  /* ── Reset filters ── */
  const clearFilters = () => { setQuery(''); setSelected('all'); };

  /* ─────────────────────────────────────────────────────────────────────── */
  return (
    <div className="section-container py-10">

      {/* ══ Hero ══════════════════════════════════════════════════════════ */}
      <header className="text-center mb-12">
        {/* Ambient glow */}
        <div className="absolute left-1/2 -translate-x-1/2 top-20 w-96 h-40
                        bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

        <p className="text-indigo-400 font-semibold text-sm uppercase tracking-widest mb-4">
          🛍️ Discover &nbsp;·&nbsp; Explore &nbsp;·&nbsp; Shop
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-5">
          <span className="gradient-text">Everything</span>
          <br/>
          <span className="text-white">you need,</span>{' '}
          <span className="gradient-text">delivered.</span>
        </h1>

        <p className="text-gray-400 max-w-xl mx-auto text-lg leading-relaxed">
          Browse our curated collection of premium products — from fashion to
          electronics — all in one beautifully simple store.
        </p>
      </header>

      {/* ══ Search + Filters ══════════════════════════════════════════════ */}
      {!loading && !error && (
        <div className="mb-8">
          <SearchBar
            query={query}
            onQuery={setQuery}
            categories={categories}
            selected={selected}
            onCategory={setSelected}
          />
        </div>
      )}

      {/* ══ Result count bar ══════════════════════════════════════════════ */}
      {!loading && !error && filtered.length > 0 && (
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-gray-500">
            Showing{' '}
            <span className="text-indigo-400 font-semibold">{filtered.length}</span>
            {' '}of{' '}
            <span className="text-gray-300 font-semibold">{products.length}</span>
            {' '}products
          </p>

          {(query || selected !== 'all') && (
            <button onClick={clearFilters} className="btn-ghost text-sm">
              Clear filters
            </button>
          )}
        </div>
      )}

      {/* ══ States ════════════════════════════════════════════════════════ */}

      {/* Loading skeleton */}
      {loading && <Loader count={8} />}

      {/* API error */}
      {!loading && error && (
        <EmptyState
          type="error"
          message={error}
          onAction={load}
          actionLabel="Retry"
        />
      )}

      {/* No search/filter results */}
      {!loading && !error && filtered.length === 0 && products.length > 0 && (
        <EmptyState
          type="search"
          message={`No products match "${query || selected}". Try a different search.`}
          onAction={clearFilters}
          actionLabel="Clear Filters"
        />
      )}

      {/* ══ Product Grid ══════════════════════════════════════════════════ */}
      {!loading && !error && filtered.length > 0 && (
        <section
          aria-label="Product grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      )}

      {/* ══ Retry button (only when error) ════════════════════════════════ */}
      {!loading && error && (
        <div className="flex justify-center mt-4">
          <button onClick={load} className="btn-secondary gap-2">
            <IconRefresh />
            Try Again
          </button>
        </div>
      )}
    </div>
  );
};

export default Home;
