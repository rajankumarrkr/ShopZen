/**
 * ProductCard.jsx
 *
 * Displays a single product with:
 *  - Category badge
 *  - Hover-zoom product image
 *  - Star rating + review count
 *  - Truncated title & description
 *  - Price (gradient)
 *  - Add to Cart / Added button (with checkmark)
 *
 * Props:
 *  - product {Object}  FakeStore API product object
 */

import { useState } from 'react';
import useCart from '../hooks/useCart';
import { formatPrice, truncateText, toTitleCase, getStarTypes } from '../utils/helpers';

/* ─── Inline SVG icons ───────────────────────────────────────────────────── */
const IconCartPlus = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
    <path d="M1 1h4l2.68 13.39a2 2 0 001.99 1.61h9.72a2 2 0 001.99-1.61L23 6H6"/>
    <line x1="12" y1="10" x2="12" y2="16"/><line x1="9" y1="13" x2="15" y2="13"/>
  </svg>
);

const IconCheck = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

/* ─── Star rating ────────────────────────────────────────────────────────── */
const StarRating = ({ rating, count }) => {
  const stars = getStarTypes(rating);
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex gap-0.5">
        {stars.map((type, i) => (
          <svg key={i} className="w-3.5 h-3.5" viewBox="0 0 24 24">
            {type === 'full' ? (
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                fill="#f59e0b" stroke="#f59e0b" strokeWidth="1"/>
            ) : type === 'half' ? (
              <>
                <defs>
                  <linearGradient id={`half-${i}`}>
                    <stop offset="50%"  stopColor="#f59e0b"/>
                    <stop offset="50%"  stopColor="transparent"/>
                  </linearGradient>
                </defs>
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                  fill={`url(#half-${i})`} stroke="#f59e0b" strokeWidth="1"/>
              </>
            ) : (
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                fill="none" stroke="#374151" strokeWidth="1.5"/>
            )}
          </svg>
        ))}
      </div>
      <span className="text-xs text-gray-500">
        {rating.toFixed(1)} <span className="text-gray-600">({count})</span>
      </span>
    </div>
  );
};

/* ─── Category colour map ────────────────────────────────────────────────── */
const CATEGORY_STYLES = {
  "men's clothing":   'bg-blue-500/10   text-blue-400   border-blue-500/20',
  "women's clothing": 'bg-pink-500/10   text-pink-400   border-pink-500/20',
  'electronics':      'bg-cyan-500/10   text-cyan-400   border-cyan-500/20',
  'jewelery':         'bg-amber-500/10  text-amber-400  border-amber-500/20',
};

const categoryStyle = (cat) =>
  CATEGORY_STYLES[cat] ?? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20';

/* ─── ProductCard ────────────────────────────────────────────────────────── */
const ProductCard = ({ product }) => {
  const { addToCart, isInCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const inCart = isInCart(product.id);

  const handleAdd = () => {
    addToCart(product);
    setJustAdded(true);
    // Reset the "Added" state after 2 s so button returns to normal
    setTimeout(() => setJustAdded(false), 2000);
  };

  return (
    <article
      className="card group flex flex-col animate-fade-in"
      aria-label={product.title}
    >
      {/* ── Image container ── */}
      <div className="relative overflow-hidden bg-white h-56 flex items-center justify-center p-6">
        {/* Category badge overlaid on image */}
        <span className={`badge absolute top-3 left-3 border ${categoryStyle(product.category)}`}>
          {toTitleCase(product.category)}
        </span>

        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="max-h-40 max-w-full object-contain
                     transition-transform duration-500 ease-out
                     group-hover:scale-110 drop-shadow-sm"
        />
      </div>

      {/* ── Content ── */}
      <div className="flex flex-col flex-1 p-5 gap-3">

        {/* Title */}
        <h3 className="text-sm font-semibold text-gray-100 leading-snug line-clamp-2"
            title={product.title}>
          {product.title}
        </h3>

        {/* Description */}
        <p className="text-xs text-gray-500 leading-relaxed flex-1">
          {truncateText(product.description, 90)}
        </p>

        {/* Star rating */}
        <StarRating rating={product.rating.rate} count={product.rating.count} />

        {/* Price + CTA */}
        <div className="flex items-center justify-between pt-1 mt-auto">
          <span className="text-lg font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            {formatPrice(product.price)}
          </span>

          <button
            id={`add-to-cart-${product.id}`}
            onClick={handleAdd}
            disabled={inCart && !justAdded}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold
                        transition-all duration-300 ease-in-out active:scale-95
                        ${inCart
                          ? 'bg-green-500/10 border border-green-500/20 text-green-400 cursor-default'
                          : 'btn-primary'
                        }`}
            aria-label={inCart ? 'Already in cart' : `Add ${product.title} to cart`}
          >
            {inCart ? (
              <>
                <IconCheck />
                <span>Added</span>
              </>
            ) : (
              <>
                <IconCartPlus />
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
