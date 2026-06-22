/**
 * CartItem.jsx
 *
 * Renders a single item row inside the Cart page with:
 *  - Product thumbnail
 *  - Title + category
 *  - Unit price
 *  - Quantity controls (−  qty  +)
 *  - Line total
 *  - Remove button
 *
 * Props:
 *  - item {Object}  cart item (product fields + quantity)
 */

import useCart from '../hooks/useCart';
import { formatPrice, truncateText, toTitleCase } from '../utils/helpers';

/* ─── Icons ──────────────────────────────────────────────────────────────── */
const IconTrash = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
    <path d="M10 11v6M14 11v6"/>
    <path d="M9 6V4h6v2"/>
  </svg>
);

/* ─── CartItem ───────────────────────────────────────────────────────────── */
const CartItem = ({ item }) => {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();

  return (
    <div className="card p-4 flex gap-4 items-start animate-slide-up">

      {/* ── Thumbnail ── */}
      <div className="w-20 h-20 min-w-[5rem] bg-white rounded-xl
                      flex items-center justify-center p-2 overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="max-w-full max-h-full object-contain"
        />
      </div>

      {/* ── Details ── */}
      <div className="flex-1 min-w-0 flex flex-col gap-2">

        {/* Category */}
        <span className="text-xs font-medium text-indigo-400 uppercase tracking-wide">
          {toTitleCase(item.category)}
        </span>

        {/* Title */}
        <h3 className="text-sm font-semibold text-gray-100 leading-snug">
          {truncateText(item.title, 65)}
        </h3>

        {/* Unit price */}
        <p className="text-xs text-gray-500">
          {formatPrice(item.price)} each
        </p>

        {/* ── Controls row ── */}
        <div className="flex items-center justify-between flex-wrap gap-3 mt-1">

          {/* Quantity stepper */}
          <div className="flex items-center gap-2">
            <button
              id={`decrease-qty-${item.id}`}
              onClick={() => decreaseQuantity(item.id)}
              className="qty-btn"
              aria-label="Decrease quantity"
              disabled={item.quantity <= 1}
            >
              −
            </button>

            <span className="w-8 text-center text-sm font-bold text-gray-200">
              {item.quantity}
            </span>

            <button
              id={`increase-qty-${item.id}`}
              onClick={() => increaseQuantity(item.id)}
              className="qty-btn"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          {/* Line total */}
          <span className="text-sm font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            {formatPrice(item.price * item.quantity)}
          </span>
        </div>
      </div>

      {/* ── Remove button ── */}
      <button
        id={`remove-item-${item.id}`}
        onClick={() => removeFromCart(item.id)}
        className="btn-danger p-2 rounded-xl self-start shrink-0"
        aria-label={`Remove ${item.title} from cart`}
        title="Remove item"
      >
        <IconTrash />
      </button>
    </div>
  );
};

export default CartItem;
