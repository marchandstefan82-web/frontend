import { Routes, Route, Navigate } from 'react-router-dom';
import { publicRoutes, protectedRoutes } from './routes';
import ProtectedRoute from '../components/ProtectedRoute';

/**
 * AppRoutes Component
 * Central routing configuration for the application
 * Separates public and protected routes for better organization
 */
const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      {publicRoutes.map((route) => (
        <Route key={route.path} path={route.path} element={route.element} />
      ))}

      {/* Protected Routes */}
      {protectedRoutes.map((route) => (
        <Route
          key={route.path}
          path={route.path}
          element={<ProtectedRoute>{route.element}</ProtectedRoute>}
        />
      ))}

      {/* Fallback Route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;

