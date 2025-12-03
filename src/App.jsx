import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import AppRoutes from './routes';
import ErrorBoundary from './components/ErrorBoundary';

/**
 * App Component
 * Root component that sets up providers and routing
 * - Wraps the app with Router for navigation
 * - Provides authentication context
 * - Provides shopping cart context
 * - Renders navigation bar and route components
 * - Includes Error Boundary for graceful error handling
 */
function App() {
  return (
    <ErrorBoundary>
      <Router>
        <AuthProvider>
          <CartProvider>
            <div className="min-h-screen flex flex-col">
              <Navbar />
              <main className="flex-1">
                <AppRoutes />
              </main>
            </div>
          </CartProvider>
        </AuthProvider>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
