/**
 * API Service Module (Legacy)
 *
 * This file is maintained for backward compatibility.
 * New code should import from './services/index.js' or specific service files.
 *
 * The API has been refactored into separate service modules:
 * - authService.js - Authentication and user profile
 * - productService.js - Products and categories
 * - cartService.js - Shopping cart operations
 * - orderService.js - Order management
 * - apiClient.js - Base axios configuration
 */

// Re-export everything from the new service modules
export * from './authService';
export * from './productService';
export * from './cartService';
export * from './orderService';

// Export the API client as default
export { default } from './apiClient';

