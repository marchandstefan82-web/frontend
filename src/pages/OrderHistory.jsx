import { useState, useEffect, useCallback, useMemo } from 'react';
import { getOrders } from '../services/orderService';
import { ErrorMessage, Loading } from '../components';
import { formatPrice, formatDate } from '../utils';

/**
 * OrderHistory Component
 * Displays a list of user's past orders with expandable details
 * Uses modern service layer and TailwindCSS styling
 */
const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedOrder, setExpandedOrder] = useState(null);

  // Memoize fetch function
  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const response = await getOrders();

      if (response.data.success) {
        // Sort orders by date (newest first)
        const sortedOrders = (response.data.data.orders || []).sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        setOrders(sortedOrders);
      }
    } catch (err) {
      console.error('Error fetching orders:', err);
      setError(err.response?.data?.message || 'Failed to load order history. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  // Memoize toggle function
  const toggleOrderDetails = useCallback((orderId) => {
    setExpandedOrder(prev => prev === orderId ? null : orderId);
  }, []);

  // Memoize status badge classes
  const getStatusBadgeClass = useCallback((status) => {
    const baseClasses = 'px-3 py-1 rounded-full text-xs font-semibold uppercase';
    const statusClasses = {
      pending: 'bg-yellow-100 text-yellow-800',
      processing: 'bg-blue-100 text-blue-800',
      shipped: 'bg-purple-100 text-purple-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return `${baseClasses} ${statusClasses[status] || 'bg-gray-100 text-gray-800'}`;
  }, []);

  // Memoize total orders count
  const totalOrders = useMemo(() => orders.length, [orders.length]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loading message="Loading order history..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Order History</h1>
          <p className="mt-2 text-sm text-gray-600">
            {totalOrders > 0
              ? `You have ${totalOrders} order${totalOrders !== 1 ? 's' : ''}`
              : 'No orders yet'}
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6">
            <ErrorMessage message={error} onRetry={fetchOrders} />
          </div>
        )}

        {/* Empty State */}
        {orders.length === 0 && !error ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <svg
              className="mx-auto h-16 w-16 text-gray-400 mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No orders yet
            </h3>
            <p className="text-gray-600 mb-6">
              You haven't placed any orders yet. Start shopping to see your order history here.
            </p>
            <a
              href="/products"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors"
            >
              Start Shopping
            </a>
          </div>
        ) : (
          /* Orders List */
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
              >
                {/* Order Header */}
                <div
                  className="p-6 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => toggleOrderDetails(order.id)}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    {/* Order Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          Order #{order.id}
                        </h3>
                        <span className={getStatusBadgeClass(order.status)}>
                          {order.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">
                        {formatDate(order.createdAt)}
                      </p>
                    </div>

                    {/* Order Summary */}
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Total</p>
                        <p className="text-xl font-bold text-gray-900">
                          {formatPrice(order.totalAmount || 0)}
                        </p>
                      </div>
                      <div className="text-gray-400">
                        {expandedOrder === order.id ? (
                          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        ) : (
                          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Order Details (Expandable) */}
                {expandedOrder === order.id && (
                  <div className="border-t border-gray-200 bg-gray-50 p-6">
                    {/* Order Items */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">
                        Order Items
                      </h4>
                      {order.items && order.items.length > 0 ? (
                        <div className="space-y-3">
                          {order.items.map((item, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between bg-white p-4 rounded-lg"
                            >
                              <div className="flex-1">
                                <p className="font-medium text-gray-900">
                                  {item.product?.name || item.productId}
                                </p>
                                <p className="text-sm text-gray-600">
                                  Quantity: {item.quantity}
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="font-semibold text-gray-900">
                                  {formatPrice((item.product?.price || 0) * item.quantity)}
                                </p>
                                <p className="text-sm text-gray-600">
                                  {formatPrice(item.product?.price || 0)} each
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-gray-600 text-sm">No items found</p>
                      )}
                    </div>

                    {/* Shipping and Payment Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Shipping Address */}
                      {order.shippingAddress && (
                        <div className="bg-white p-4 rounded-lg">
                          <h4 className="text-sm font-semibold text-gray-900 mb-2 uppercase tracking-wide">
                            Shipping Address
                          </h4>
                          <p className="text-gray-700 whitespace-pre-line">
                            {typeof order.shippingAddress === 'object'
                              ? Object.values(order.shippingAddress).filter(Boolean).join('\n')
                              : order.shippingAddress}
                          </p>
                        </div>
                      )}

                      {/* Payment Method */}
                      {order.paymentMethod && (
                        <div className="bg-white p-4 rounded-lg">
                          <h4 className="text-sm font-semibold text-gray-900 mb-2 uppercase tracking-wide">
                            Payment Method
                          </h4>
                          <p className="text-gray-700 capitalize">
                            {order.paymentMethod}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;

