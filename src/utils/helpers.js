/**
 * Format a number as USD currency string.
 * @param {number} price
 * @returns {string} e.g. "$29.99"
 */
export const formatPrice = (price) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);

/**
 * Truncate text to maxLength characters, appending "…" if needed.
 * @param {string} text
 * @param {number} maxLength
 * @returns {string}
 */
export const truncateText = (text, maxLength = 80) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + '…';
};

/**
 * Convert a category slug to a display-friendly title.
 * e.g. "men's clothing" → "Men's Clothing"
 * @param {string} str
 * @returns {string}
 */
export const toTitleCase = (str) =>
  str
    .split(' ')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

// ─── LocalStorage helpers ────────────────────────────────────────────────────

const STORAGE_KEY = 'shopzen_cart';

/**
 * Load cart array from localStorage. Returns [] on failure.
 * @returns {Array}
 */
export const getCartFromLocalStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

/**
 * Persist cart array to localStorage.
 * @param {Array} cart
 */
export const saveCartToLocalStorage = (cart) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch (err) {
    console.error('[ShopZen] Failed to persist cart:', err);
  }
};

// ─── Star-rating helper ──────────────────────────────────────────────────────

/**
 * Convert a numeric rating to an array of star types.
 * @param {number} rating  0–5
 * @returns {('full'|'half'|'empty')[]}  length 5
 */
export const getStarTypes = (rating) => {
  const stars = [];
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.4;

  for (let i = 0; i < 5; i++) {
    if (i < full)              stars.push('full');
    else if (i === full && half) stars.push('half');
    else                       stars.push('empty');
  }
  return stars;
};
