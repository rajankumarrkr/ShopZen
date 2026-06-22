/**
 * CartContext.jsx
 *
 * Provides global cart state via React Context + useReducer.
 * Cart is automatically persisted to / restored from localStorage.
 *
 * Exported:
 *  - CartProvider  — wrap the app with this
 *  - CartContext   — consumed internally by useCart hook
 */

import { createContext, useReducer, useEffect } from 'react';
import { getCartFromLocalStorage, saveCartToLocalStorage } from '../utils/helpers';

export const CartContext = createContext(null);

// ─── Action types ────────────────────────────────────────────────────────────
const ACTIONS = {
  ADD_TO_CART:       'ADD_TO_CART',
  REMOVE_FROM_CART:  'REMOVE_FROM_CART',
  INCREASE_QUANTITY: 'INCREASE_QUANTITY',
  DECREASE_QUANTITY: 'DECREASE_QUANTITY',
  CLEAR_CART:        'CLEAR_CART',
};

// ─── Reducer ─────────────────────────────────────────────────────────────────
/**
 * Pure reducer for cart state.
 * @param {Object[]} state  Current cart items
 * @param {{ type: string, payload: any }} action
 * @returns {Object[]} Next cart items
 */
const cartReducer = (state, action) => {
  switch (action.type) {

    case ACTIONS.ADD_TO_CART: {
      const exists = state.find((item) => item.id === action.payload.id);
      if (exists) {
        // Increment quantity if already in cart
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      // Add new item with quantity 1
      return [...state, { ...action.payload, quantity: 1 }];
    }

    case ACTIONS.REMOVE_FROM_CART:
      return state.filter((item) => item.id !== action.payload);

    case ACTIONS.INCREASE_QUANTITY:
      return state.map((item) =>
        item.id === action.payload
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

    case ACTIONS.DECREASE_QUANTITY:
      return state.map((item) =>
        item.id === action.payload
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item
      );

    case ACTIONS.CLEAR_CART:
      return [];

    default:
      return state;
  }
};

// ─── Provider ─────────────────────────────────────────────────────────────────
/**
 * Wraps children with CartContext.
 * Initialises state from localStorage and syncs on every change.
 */
export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(
    cartReducer,
    [],
    // Lazy initialiser — runs once on mount
    () => getCartFromLocalStorage()
  );

  /* Sync cart to localStorage whenever it changes */
  useEffect(() => {
    saveCartToLocalStorage(cart);
  }, [cart]);

  // ── Derived values ─────────────────────────────────────────────────────────
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // ── Action helpers ─────────────────────────────────────────────────────────
  const addToCart       = (product) => dispatch({ type: ACTIONS.ADD_TO_CART,       payload: product });
  const removeFromCart  = (id)      => dispatch({ type: ACTIONS.REMOVE_FROM_CART,  payload: id });
  const increaseQuantity = (id)     => dispatch({ type: ACTIONS.INCREASE_QUANTITY, payload: id });
  const decreaseQuantity = (id)     => dispatch({ type: ACTIONS.DECREASE_QUANTITY, payload: id });
  const clearCart        = ()       => dispatch({ type: ACTIONS.CLEAR_CART });

  // ── Helper: check if a product is already in cart ──────────────────────────
  const isInCart = (id) => cart.some((item) => item.id === id);

  return (
    <CartContext.Provider
      value={{
        cart,
        totalItems,
        totalPrice,
        isInCart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
