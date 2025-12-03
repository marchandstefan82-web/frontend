/**
 * ProtectedRoute Component
 *
 * A wrapper component that protects routes requiring authentication.
 *
 * Design Decisions:
 * 1. Shows loading state while checking authentication to prevent flash of redirect
 * 2. Redirects to /login if user is not authenticated
 * 3. Uses 'replace' prop to prevent back button from returning to protected route
 * 4. Renders children only when user is authenticated
 *
 * Usage: <ProtectedRoute><YourComponent /></ProtectedRoute>
 */

import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loading from './Loading';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  // Show loading state while checking authentication status
  // This prevents flash of redirect or unauthorized content
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loading message="Checking authentication..." />
      </div>
    );
  }

  // Redirect to login if not authenticated
  // 'replace' prevents back button from returning to protected route
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // User is authenticated, render the protected content
  return children;
};

export default ProtectedRoute;

