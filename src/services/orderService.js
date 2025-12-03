/**
 * Order Service
 * API calls related to orders
 */

import apiClient from './apiClient';

/**
 * Get all user orders
 * @param {object} params - Query parameters (status, page, limit)
 * @returns {Promise} API response
 */
export const getOrders = (params = {}) => {
  return apiClient.get('/orders', { params });
};

/**
 * Get single order by ID
 * @param {string|number} id - Order ID
 * @returns {Promise} API response
 */
export const getOrderById = (id) => {
  return apiClient.get(`/orders/${id}`);
};

/**
 * Create new order
 * @param {object} orderData - Order data (items, shipping address, payment method)
 * @returns {Promise} API response
 */
export const createOrder = (orderData) => {
  return apiClient.post('/orders', orderData);
};

/**
 * Cancel order
 * @param {string|number} id - Order ID
 * @returns {Promise} API response
 */
export const cancelOrder = (id) => {
  return apiClient.post(`/orders/${id}/cancel`);
};

/**
 * Track order
 * @param {string|number} id - Order ID
 * @returns {Promise} API response
 */
export const trackOrder = (id) => {
  return apiClient.get(`/orders/${id}/track`);
};

/**
 * Get order invoice
 * @param {string|number} id - Order ID
 * @returns {Promise} API response
 */
export const getOrderInvoice = (id) => {
  return apiClient.get(`/orders/${id}/invoice`, { responseType: 'blob' });
};

