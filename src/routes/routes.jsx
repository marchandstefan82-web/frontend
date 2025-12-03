import Home from '../pages/Home';
import Login from '../pages/Login';
import Products from '../pages/Products';
import ProductDetail from '../pages/ProductDetail';
import Cart from '../components/Cart';
import Profile from '../pages/Profile';
import OrderHistory from '../pages/OrderHistory';

/**
 * Public Routes Configuration
 * Routes accessible without authentication
 */
export const publicRoutes = [
  {
    path: '/',
    element: <Home />,
    name: 'Home',
    description: 'Landing page with featured products and categories',
  },
  {
    path: '/login',
    element: <Login />,
    name: 'Login',
    description: 'User authentication page',
  },
];

/**
 * Protected Routes Configuration
 * Routes that require user authentication
 */
export const protectedRoutes = [
  {
    path: '/products',
    element: <Products />,
    name: 'Products',
    description: 'Browse all products with search and filters',
  },
  {
    path: '/products/:id',
    element: <ProductDetail />,
    name: 'Product Detail',
    description: 'Detailed view of a single product',
  },
  {
    path: '/cart',
    element: <Cart />,
    name: 'Shopping Cart',
    description: 'View and manage cart items',
  },
  {
    path: '/profile',
    element: <Profile />,
    name: 'User Profile',
    description: 'View and edit user profile information',
  },
  {
    path: '/orders',
    element: <OrderHistory />,
    name: 'Order History',
    description: 'View past orders and order details',
  },
];

/**
 * Get all routes (public + protected)
 */
export const allRoutes = [...publicRoutes, ...protectedRoutes];

/**
 * Get route by path
 */
export const getRouteByPath = (path) => {
  return allRoutes.find((route) => route.path === path);
};

/**
 * Check if a path requires authentication
 */
export const isProtectedRoute = (path) => {
  return protectedRoutes.some((route) => route.path === path);
};

