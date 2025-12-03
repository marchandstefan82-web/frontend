/**
 * Cart Context
 * Manages global shopping cart state across the application
 */

import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import * as cartService from '../services/cartService';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { isAuthenticated } = useAuth();

  // Memoize fetchCart function
  const fetchCart = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await cartService.getCart();
      const items = response.data.data.items || [];
      setCartItems(items);
    } catch (err) {
      console.error('Error fetching cart:', err);
      setError(err.response?.data?.message || 'Failed to fetch cart');
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch cart from backend when user is authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    } else {
      // Clear cart when user logs out
      setCartItems([]);
    }
  }, [isAuthenticated, fetchCart]);

  // Memoize addToCart function
  const addToCart = useCallback(async (product, quantity = 1) => {
    try {
      setLoading(true);
      setError(null);
      await cartService.addToCart(product.id, quantity);
      // Refresh cart from backend
      await fetchCart();
      return { success: true };
    } catch (err) {
      console.error('Error adding to cart:', err);
      const errorMessage = err.response?.data?.message || 'Failed to add item to cart';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [fetchCart]);

  // Memoize removeFromCart function
  const removeFromCart = useCallback(async (productId) => {
    try {
      setLoading(true);
      setError(null);
      await cartService.removeFromCart(productId);
      // Refresh cart from backend
      await fetchCart();
      return { success: true };
    } catch (err) {
      console.error('Error removing from cart:', err);
      const errorMessage = err.response?.data?.message || 'Failed to remove item from cart';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [fetchCart]);

  // Memoize updateQuantity function
  const updateQuantity = useCallback(async (productId, quantity) => {
    if (quantity <= 0) {
      return await removeFromCart(productId);
    }

    try {
      setLoading(true);
      setError(null);
      await cartService.updateCartItem(productId, quantity);
      // Refresh cart from backend
      await fetchCart();
      return { success: true };
    } catch (err) {
      console.error('Error updating quantity:', err);
      const errorMessage = err.response?.data?.message || 'Failed to update quantity';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [fetchCart, removeFromCart]);

  // Memoize clearCart function
  const clearCart = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      await cartService.clearCart();
      setCartItems([]);
      return { success: true };
    } catch (err) {
      console.error('Error clearing cart:', err);
      const errorMessage = err.response?.data?.message || 'Failed to clear cart';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  // Memoize cart total calculation
  const getCartTotal = useCallback(() => {
    return cartItems.reduce((total, item) => {
      const price = item.product?.price || 0;
      return total + price * item.quantity;
    }, 0);
  }, [cartItems]);

  // Memoize cart count calculation
  const getCartCount = useCallback(() => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  }, [cartItems]);

  // Memoize context value to prevent unnecessary re-renders
  const value = useMemo(() => ({
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartCount,
    fetchCart,
    loading,
    error,
  }), [cartItems, addToCart, removeFromCart, updateQuantity, clearCart, getCartTotal, getCartCount, fetchCart, loading, error]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

