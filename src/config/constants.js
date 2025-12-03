/**
 * Application Constants
 * Centralized configuration for the entire application
 */

// API Configuration
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  TIMEOUT: 10000,
};

// Storage Keys
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  THEME: 'theme',
};

// Route Paths
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  PRODUCTS: '/products',
  PRODUCT_DETAIL: '/products/:id',
  CART: '/cart',
  PROFILE: '/profile',
  ORDERS: '/orders',
};

// Product Sort Options
export const SORT_OPTIONS = [
  { value: '', label: 'Default' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'name_asc', label: 'Name: A to Z' },
  { value: 'name_desc', label: 'Name: Z to A' },
  { value: 'rating_desc', label: 'Highest Rated' },
];

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 12,
  PAGE_SIZE_OPTIONS: [12, 24, 48, 96],
};

// Cart Configuration
export const CART_CONFIG = {
  MAX_QUANTITY: 99,
  MIN_QUANTITY: 1,
  SHIPPING_THRESHOLD: 50, // Free shipping above this amount
  SHIPPING_COST: 5.99,
  TAX_RATE: 0.1, // 10%
};

// Order Status
export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
};

// Order Status Display
export const ORDER_STATUS_DISPLAY = {
  [ORDER_STATUS.PENDING]: { label: 'Pending', color: 'yellow' },
  [ORDER_STATUS.PROCESSING]: { label: 'Processing', color: 'blue' },
  [ORDER_STATUS.SHIPPED]: { label: 'Shipped', color: 'purple' },
  [ORDER_STATUS.DELIVERED]: { label: 'Delivered', color: 'green' },
  [ORDER_STATUS.CANCELLED]: { label: 'Cancelled', color: 'red' },
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'Please login to continue.',
  FORBIDDEN: 'You do not have permission to access this resource.',
  NOT_FOUND: 'The requested resource was not found.',
  SERVER_ERROR: 'Server error. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  GENERIC_ERROR: 'Something went wrong. Please try again.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful!',
  LOGOUT_SUCCESS: 'Logged out successfully.',
  PROFILE_UPDATED: 'Profile updated successfully.',
  CART_ITEM_ADDED: 'Item added to cart.',
  CART_ITEM_REMOVED: 'Item removed from cart.',
  CART_CLEARED: 'Cart cleared.',
  ORDER_PLACED: 'Order placed successfully!',
};

// Validation Rules
export const VALIDATION = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PASSWORD_MIN_LENGTH: 6,
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 50,
};

// Image Placeholders
export const PLACEHOLDERS = {
  PRODUCT_IMAGE: 'https://placehold.co/400x300/CCCCCC/666?text=No+Image',
  USER_AVATAR: 'https://placehold.co/200x200/3B82F6/FFF?text=User',
  CATEGORY_IMAGE: 'https://placehold.co/300x200/3B82F6/FFF?text=Category',
};

// Feature Flags
export const FEATURES = {
  ENABLE_REVIEWS: true,
  ENABLE_WISHLIST: false,
  ENABLE_COMPARE: false,
  ENABLE_SOCIAL_LOGIN: false,
};

