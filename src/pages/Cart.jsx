/**
 * Cart.jsx
 *
 * Shopping cart page with:
 *  - List of CartItem rows
 *  - Order summary sidebar (subtotal, shipping, tax, grand total)
 *  - Clear cart button with confirmation
 *  - Empty cart illustration when no items
 *  - "Continue Shopping" CTA
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useCart     from '../hooks/useCart';
import CartItem    from '../components/CartItem';
import EmptyState  from '../components/EmptyState';
import { formatPrice } from '../utils/helpers';

/* ─── Icons ──────────────────────────────────────────────────────────────── */
const IconTrash2 = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
    <path d="M9 6V4h6v2"/>
  </svg>
);

const IconArrowLeft = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"/>
    <polyline points="12 19 5 12 12 5"/>
  </svg>
);

const IconLock = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0110 0v4"/>
  </svg>
);

const IconShield = () => (
  <svg className="w-4 h-4 text-green-400" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <polyline points="9 12 11 14 15 10"/>
  </svg>
);

/* ─── Clear confirmation modal ───────────────────────────────────────────── */
const ClearModal = ({ onConfirm, onCancel }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
       style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}>
    <div className="glass-card p-6 max-w-sm w-full animate-scale-in text-center">
      <div className="w-14 h-14 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4">
        <IconTrash2 />
      </div>
      <h3 className="text-lg font-bold text-white mb-2">Clear your cart?</h3>
      <p className="text-gray-400 text-sm mb-6">
        This will remove all items from your cart. This action cannot be undone.
      </p>
      <div className="flex gap-3 justify-center">
        <button onClick={onCancel}  className="btn-secondary flex-1">Keep Items</button>
        <button onClick={onConfirm} className="btn-danger   flex-1 px-5 py-2.5">Clear All</button>
      </div>
    </div>
  </div>
);

/* ─── Order summary row ──────────────────────────────────────────────────── */
const SummaryRow = ({ label, value, highlight = false, large = false }) => (
  <div className={`flex justify-between items-center ${large ? 'pt-3' : ''}`}>
    <span className={`${large ? 'text-base font-semibold text-gray-200' : 'text-sm text-gray-400'}`}>
      {label}
    </span>
    <span className={`font-bold ${highlight ? 'text-lg gradient-text' : 'text-sm text-gray-200'}`}>
      {value}
    </span>
  </div>
);

/* ─── Cart page ──────────────────────────────────────────────────────────── */
const Cart = () => {
  const { cart, totalItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  /* Derived order values */
  const SHIPPING_THRESHOLD = 50;
  const TAX_RATE           = 0.08;

  const shipping  = totalPrice >= SHIPPING_THRESHOLD ? 0 : 5.99;
  const tax       = totalPrice * TAX_RATE;
  const grandTotal = totalPrice + shipping + tax;

  /* Confirm clear */
  const handleClear = () => { clearCart(); setShowModal(false); };

  /* ── Empty cart ── */
  if (cart.length === 0) {
    return (
      <div className="section-container py-10">
        <EmptyState
          type="cart"
          onAction={() => navigate('/')}
          actionLabel="Browse Products"
        />
      </div>
    );
  }

  /* ── Cart with items ── */
  return (
    <>
      {showModal && (
        <ClearModal
          onConfirm={handleClear}
          onCancel={() => setShowModal(false)}
        />
      )}

      <div className="section-container py-10">

        {/* ── Page header ── */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-white">
              Your Cart{' '}
              <span className="text-lg font-semibold text-indigo-400">
                ({totalItems} {totalItems === 1 ? 'item' : 'items'})
              </span>
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Review your selections before checkout
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => navigate('/')}
              className="btn-ghost text-sm"
            >
              <IconArrowLeft />
              Continue Shopping
            </button>
            <button
              id="clear-cart-btn"
              onClick={() => setShowModal(true)}
              className="btn-danger text-sm"
            >
              <IconTrash2 />
              Clear Cart
            </button>
          </div>
        </div>

        {/* ── Two-column layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          {/* ── Cart items list ── */}
          <section
            aria-label="Cart items"
            className="lg:col-span-2 flex flex-col gap-4"
          >
            {cart.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </section>

          {/* ── Order summary ── */}
          <aside className="glass-card p-6 flex flex-col gap-5 sticky top-24">
            <h2 className="text-lg font-bold text-white border-b border-white/10 pb-4">
              Order Summary
            </h2>

            <div className="flex flex-col gap-3">
              <SummaryRow label="Subtotal"  value={formatPrice(totalPrice)} />
              <SummaryRow
                label={shipping === 0 ? 'Shipping 🎉' : `Shipping (free over $${SHIPPING_THRESHOLD})`}
                value={shipping === 0 ? 'FREE' : formatPrice(shipping)}
              />
              <SummaryRow label="Tax (8%)"  value={formatPrice(tax)} />

              {/* Free-shipping nudge */}
              {shipping > 0 && (
                <p className="text-xs text-amber-400 bg-amber-500/10 border border-amber-500/20
                               rounded-lg px-3 py-2">
                  💡 Add {formatPrice(SHIPPING_THRESHOLD - totalPrice)} more for free shipping!
                </p>
              )}

              <div className="border-t border-white/10 mt-1 pt-1">
                <SummaryRow
                  label="Grand Total"
                  value={formatPrice(grandTotal)}
                  highlight
                  large
                />
              </div>
            </div>

            {/* Checkout CTA */}
            <button
              id="checkout-btn"
              className="btn-primary w-full py-3.5 text-base justify-center mt-2"
            >
              <IconLock />
              Proceed to Checkout
            </button>

            {/* Trust signals */}
            <div className="flex flex-col gap-2 pt-2 border-t border-white/5">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <IconShield />
                <span>256-bit SSL encrypted checkout</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="text-green-400">✓</span>
                <span>30-day easy returns</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="text-green-400">✓</span>
                <span>Free shipping on orders over $50</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
};

export default Cart;
