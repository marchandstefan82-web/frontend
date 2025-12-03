/**
 * Product Service
 * API calls related to products and categories
 */

import apiClient from './apiClient';

/**
 * Get all products with optional filters
 * @param {object} params - Query parameters (category, search, minPrice, maxPrice, sort)
 * @returns {Promise} API response
 */
export const getProducts = (params = {}) => {
  return apiClient.get('/products', { params });
};

/**
 * Get single product by ID
 * @param {string|number} id - Product ID
 * @returns {Promise} API response
 */
export const getProduct = (id) => {
  return apiClient.get(`/products/${id}`);
};

/**
 * Get featured products
 * @param {number} limit - Number of products to fetch
 * @returns {Promise} API response
 */
export const getFeaturedProducts = (limit = 8) => {
  return apiClient.get('/products', { params: { featured: true, limit } });
};

/**
 * Search products
 * @param {string} query - Search query
 * @returns {Promise} API response
 */
export const searchProducts = (query) => {
  return apiClient.get('/products', { params: { search: query } });
};

/**
 * Get all categories
 * @returns {Promise} API response
 */
export const getCategories = () => {
  return apiClient.get('/categories');
};

/**
 * Get category by ID
 * @param {string|number} id - Category ID
 * @returns {Promise} API response
 */
export const getCategory = (id) => {
  return apiClient.get(`/categories/${id}`);
};

/**
 * Get products by category
 * @param {string} categoryId - Category ID
 * @param {object} params - Additional query parameters
 * @returns {Promise} API response
 */
export const getProductsByCategory = (categoryId, params = {}) => {
  return apiClient.get('/products', { params: { ...params, category: categoryId } });
};

