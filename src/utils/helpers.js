/**
 * General Helper Utilities
 * Miscellaneous utility functions
 */

import { CART_CONFIG } from '../config/constants';

/**
 * Calculate cart subtotal
 * @param {Array} items - Cart items
 * @returns {number} Subtotal
 */
export const calculateSubtotal = (items) => {
  if (!Array.isArray(items)) return 0;
  
  return items.reduce((total, item) => {
    const price = item.product?.price || 0;
    const quantity = item.quantity || 0;
    return total + (price * quantity);
  }, 0);
};

/**
 * Calculate shipping cost
 * @param {number} subtotal - Cart subtotal
 * @returns {number} Shipping cost
 */
export const calculateShipping = (subtotal) => {
  if (subtotal >= CART_CONFIG.SHIPPING_THRESHOLD) {
    return 0; // Free shipping
  }
  return CART_CONFIG.SHIPPING_COST;
};

/**
 * Calculate tax
 * @param {number} subtotal - Cart subtotal
 * @returns {number} Tax amount
 */
export const calculateTax = (subtotal) => {
  return subtotal * CART_CONFIG.TAX_RATE;
};

/**
 * Calculate cart total
 * @param {Array} items - Cart items
 * @returns {object} { subtotal, shipping, tax, total }
 */
export const calculateCartTotal = (items) => {
  const subtotal = calculateSubtotal(items);
  const shipping = calculateShipping(subtotal);
  const tax = calculateTax(subtotal);
  const total = subtotal + shipping + tax;
  
  return {
    subtotal,
    shipping,
    tax,
    total,
  };
};

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, wait = 300) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Throttle function
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} Throttled function
 */
export const throttle = (func, limit = 300) => {
  let inThrottle;
  return function executedFunction(...args) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

/**
 * Deep clone object
 * @param {object} obj - Object to clone
 * @returns {object} Cloned object
 */
export const deepClone = (obj) => {
  if (obj === null || typeof obj !== 'object') return obj;
  return JSON.parse(JSON.stringify(obj));
};

/**
 * Check if object is empty
 * @param {object} obj - Object to check
 * @returns {boolean} True if empty
 */
export const isEmpty = (obj) => {
  if (obj === null || obj === undefined) return true;
  if (Array.isArray(obj)) return obj.length === 0;
  if (typeof obj === 'object') return Object.keys(obj).length === 0;
  if (typeof obj === 'string') return obj.trim().length === 0;
  return false;
};

/**
 * Generate unique ID
 * @returns {string} Unique ID
 */
export const generateId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Sleep/delay function
 * @param {number} ms - Milliseconds to sleep
 * @returns {Promise} Promise that resolves after delay
 */
export const sleep = (ms) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

/**
 * Get image URL with fallback
 * @param {string|Array} images - Image URL or array of URLs
 * @param {string} fallback - Fallback URL
 * @returns {string} Image URL
 */
export const getImageUrl = (images, fallback = 'https://placehold.co/400x300/CCCCCC/666?text=No+Image') => {
  if (Array.isArray(images) && images.length > 0) {
    return images[0];
  }
  if (typeof images === 'string' && images) {
    return images;
  }
  return fallback;
};

/**
 * Copy text to clipboard
 * @param {string} text - Text to copy
 * @returns {Promise<boolean>} Success status
 */
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Failed to copy:', err);
    return false;
  }
};

