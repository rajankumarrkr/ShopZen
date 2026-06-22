/**
 * productService.js
 * Centralised service for all FakeStore API requests.
 * Every function throws a descriptive Error on HTTP failure so callers
 * can surface a user-friendly message.
 */

const BASE_URL = import.meta.env.VITE_API_URL || 'https://fakestoreapi.com';

/**
 * Generic fetch wrapper that validates the response and returns JSON.
 * @param {string} endpoint  Path appended to BASE_URL (e.g. "/products")
 * @returns {Promise<any>}
 */
const apiFetch = async (endpoint) => {
  const res = await fetch(`${BASE_URL}${endpoint}`);
  if (!res.ok) {
    throw new Error(
      `API request failed — ${endpoint} (${res.status} ${res.statusText})`
    );
  }
  return res.json();
};

/**
 * Fetch every product from the store.
 * @returns {Promise<Object[]>}
 */
export const fetchProducts = () => apiFetch('/products');

/**
 * Fetch a single product by its numeric ID.
 * @param {number|string} id
 * @returns {Promise<Object>}
 */
export const fetchProductById = (id) => apiFetch(`/products/${id}`);

/**
 * Fetch the list of available product categories.
 * @returns {Promise<string[]>}
 */
export const fetchCategories = () => apiFetch('/products/categories');
