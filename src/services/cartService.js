/**
 * Cart Service
 * API calls related to shopping cart
 */

import apiClient from './apiClient';

/**
 * Get user's cart
 * @returns {Promise} API response
 */
export const getCart = () => {
  return apiClient.get('/cart');
};

/**
 * Add item to cart
 * @param {string|number} productId - Product ID
 * @param {number} quantity - Quantity to add
 * @returns {Promise} API response
 */
export const addToCart = (productId, quantity = 1) => {
  return apiClient.post('/cart', { productId, quantity });
};

/**
 * Update cart item quantity
 * @param {string|number} productId - Product ID
 * @param {number} quantity - New quantity
 * @returns {Promise} API response
 */
export const updateCartItem = (productId, quantity) => {
  return apiClient.put(`/cart/${productId}`, { quantity });
};

/**
 * Remove item from cart
 * @param {string|number} productId - Product ID
 * @returns {Promise} API response
 */
export const removeFromCart = (productId) => {
  return apiClient.delete(`/cart/${productId}`);
};

/**
 * Clear entire cart
 * @returns {Promise} API response
 */
export const clearCart = () => {
  return apiClient.delete('/cart');
};

/**
 * Apply coupon code
 * @param {string} code - Coupon code
 * @returns {Promise} API response
 */
export const applyCoupon = (code) => {
  return apiClient.post('/cart/coupon', { code });
};

/**
 * Remove coupon
 * @returns {Promise} API response
 */
export const removeCoupon = () => {
  return apiClient.delete('/cart/coupon');
};

