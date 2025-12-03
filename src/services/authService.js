/**
 * Authentication Service
 * API calls related to authentication and user profile
 */

import apiClient from './apiClient';

/**
 * Login user
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise} API response
 */
export const login = (email, password) => {
  return apiClient.post('/auth/login', { email, password });
};

/**
 * Register new user
 * @param {object} userData - User registration data
 * @returns {Promise} API response
 */
export const register = (userData) => {
  return apiClient.post('/auth/register', userData);
};

/**
 * Get user profile
 * @returns {Promise} API response
 */
export const getProfile = () => {
  return apiClient.get('/auth/profile');
};

/**
 * Update user profile
 * @param {object} profileData - Profile data to update
 * @returns {Promise} API response
 */
export const updateProfile = (profileData) => {
  return apiClient.put('/auth/profile', profileData);
};

/**
 * Change password
 * @param {string} currentPassword - Current password
 * @param {string} newPassword - New password
 * @returns {Promise} API response
 */
export const changePassword = (currentPassword, newPassword) => {
  return apiClient.post('/auth/change-password', {
    currentPassword,
    newPassword,
  });
};

/**
 * Request password reset
 * @param {string} email - User email
 * @returns {Promise} API response
 */
export const requestPasswordReset = (email) => {
  return apiClient.post('/auth/forgot-password', { email });
};

/**
 * Reset password with token
 * @param {string} token - Reset token
 * @param {string} newPassword - New password
 * @returns {Promise} API response
 */
export const resetPassword = (token, newPassword) => {
  return apiClient.post('/auth/reset-password', { token, newPassword });
};

