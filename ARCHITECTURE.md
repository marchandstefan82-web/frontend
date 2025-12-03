# 🏗️ Frontend Architecture

## 📋 Table of Contents
- [Application Architecture](#-application-architecture)
- [Module Dependencies](#-module-dependencies)
- [Data Flow](#-data-flow)
- [Component Hierarchy](#-component-hierarchy)
- [Authentication Flow](#-authentication-flow)
- [Cart Flow](#-cart-flow)
- [State Management](#-state-management)
- [Performance Optimizations](#-performance-optimizations)
- [Error Handling](#-error-handling)

---

## 🏗️ Application Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         Browser                              │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │                    React App                           │ │
│  │                                                        │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │              App.jsx (Root)                      │ │ │
│  │  │  - Router Setup                                  │ │ │
│  │  │  - Context Providers (Auth, Cart)                │ │ │
│  │  │  - Layout (Navbar + Routes)                      │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  │                         │                              │ │
│  │                         ▼                              │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │              Routes Layer                        │ │ │
│  │  │  - Public Routes (Home, Login)                   │ │ │
│  │  │  - Protected Routes (Products, Cart, Profile)    │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  │                         │                              │ │
│  │                         ▼                              │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │              Pages Layer                         │ │ │
│  │  │  - Home, Login, Products, ProductDetail          │ │ │
│  │  │  - Cart, Profile, OrderHistory                   │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  │                         │                              │ │
│  │                         ▼                              │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │           Components Layer                       │ │ │
│  │  │  - UI Components (Button, Input, Card, Badge)    │ │ │
│  │  │  - Feature Components (ProductCard, Navbar)      │ │ │
│  │  │  - Utility Components (Loading, ErrorMessage)    │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  │                         │                              │ │
│  │         ┌───────────────┼───────────────┐              │ │
│  │         ▼               ▼               ▼              │ │
│  │  ┌──────────┐   ┌──────────┐   ┌──────────┐          │ │
│  │  │ Context  │   │  Hooks   │   │ Services │          │ │
│  │  │          │   │          │   │          │          │ │
│  │  │ - Auth   │   │ - Fetch  │   │ - Auth   │          │ │
│  │  │ - Cart   │   │ - Debounce│  │ - Product│          │ │
│  │  │          │   │ - Storage│   │ - Cart   │          │ │
│  │  │          │   │          │   │ - Order  │          │ │
│  │  └──────────┘   └──────────┘   └────┬─────┘          │ │
│  │                                      │                │ │
│  │                                      ▼                │ │
│  │                              ┌──────────────┐         │ │
│  │                              │  API Client  │         │ │
│  │                              │  (Axios)     │         │ │
│  │                              └──────┬───────┘         │ │
│  └─────────────────────────────────────┼────────────────┘ │
└────────────────────────────────────────┼──────────────────┘
                                         │
                                         ▼
                              ┌──────────────────┐
                              │  Backend API     │
                              │  (localhost:3000)│
                              └──────────────────┘
```

## 📦 Module Dependencies

```
┌─────────────────────────────────────────────────────────────┐
│                      Dependency Flow                         │
└─────────────────────────────────────────────────────────────┘

Pages
  ├─→ Components (UI + Feature)
  ├─→ Context (Auth, Cart)
  ├─→ Services (API calls)
  ├─→ Hooks (Custom hooks)
  └─→ Utils (Formatters, Validators, Helpers)

Components
  ├─→ UI Components
  ├─→ Context (Auth, Cart)
  ├─→ Hooks (Custom hooks)
  └─→ Utils (Formatters, Helpers)

Context
  ├─→ Services (API calls)
  └─→ Hooks (Custom hooks)

Services
  ├─→ API Client (Axios)
  └─→ Config (Constants)

Hooks
  └─→ Utils (Helpers)

Utils
  └─→ Config (Constants)
```

## 🔄 Data Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    User Interaction Flow                     │
└─────────────────────────────────────────────────────────────┘

User Action (Click, Type, etc.)
         │
         ▼
    Component Event Handler
         │
         ├─→ Local State Update (useState)
         │
         ├─→ Context Action (useAuth, useCart)
         │        │
         │        ▼
         │   Context State Update
         │        │
         │        ▼
         │   Service API Call
         │        │
         │        ▼
         │   API Client (Axios)
         │        │
         │        ▼
         │   Backend API
         │        │
         │        ▼
         │   Response Data
         │        │
         │        ▼
         │   Context State Update
         │
         └─→ UI Re-render
```

## 🎨 Component Hierarchy

```
App
├── Router
│   ├── AuthProvider
│   │   └── CartProvider
│   │       ├── Navbar
│   │       │   ├── Logo
│   │       │   ├── Navigation Links
│   │       │   └── Cart Badge
│   │       │
│   │       └── Routes
│   │           ├── Home
│   │           │   ├── Hero Section
│   │           │   ├── Feature Cards
│   │           │   └── Stats Section
│   │           │
│   │           ├── Login
│   │           │   └── Login Form
│   │           │       ├── Input (Email)
│   │           │       ├── Input (Password)
│   │           │       └── Button (Submit)
│   │           │
│   │           ├── Products (Protected)
│   │           │   ├── Search Bar
│   │           │   ├── Category Filters
│   │           │   └── Product Grid
│   │           │       └── ProductCard (multiple)
│   │           │           ├── Image
│   │           │           ├── Badge (Featured, Discount)
│   │           │           ├── Title & Description
│   │           │           ├── Rating
│   │           │           ├── Price
│   │           │           └── Button (Add to Cart)
│   │           │
│   │           ├── ProductDetail (Protected)
│   │           │   ├── Product Image
│   │           │   ├── Product Info
│   │           │   ├── Quantity Selector
│   │           │   └── Button (Add to Cart)
│   │           │
│   │           ├── Cart (Protected)
│   │           │   ├── Cart Items List
│   │           │   │   └── Cart Item (multiple)
│   │           │   │       ├── Image
│   │           │   │       ├── Details
│   │           │   │       ├── Quantity Controls
│   │           │   │       └── Remove Button
│   │           │   │
│   │           │   └── Order Summary
│   │           │       ├── Subtotal
│   │           │       ├── Shipping
│   │           │       ├── Tax
│   │           │       ├── Total
│   │           │       └── Checkout Button
│   │           │
│   │           ├── Profile (Protected)
│   │           │   └── Profile Form
│   │           │
│   │           └── OrderHistory (Protected)
│   │               └── Order List
│   │                   └── Order Card (multiple)
```

## 🔐 Authentication Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    Authentication Flow                       │
└─────────────────────────────────────────────────────────────┘

1. User enters credentials
         │
         ▼
2. Login component calls authService.login()
         │
         ▼
3. API Client sends POST /auth/login
         │
         ▼
4. Backend validates and returns JWT token
         │
         ▼
5. AuthContext stores token + user in:
   - State (for current session)
   - localStorage (for persistence)
         │
         ▼
6. API Client interceptor adds token to all requests
         │
         ▼
7. Protected routes now accessible
         │
         ▼
8. On page refresh:
   - AuthContext reads from localStorage
   - User stays logged in
```

## 🛒 Cart Flow

```
┌─────────────────────────────────────────────────────────────┐
│                       Cart Flow                              │
└─────────────────────────────────────────────────────────────┘

1. User clicks "Add to Cart"
         │
         ▼
2. Component calls CartContext.addToCart()
         │
         ▼
3. CartContext calls cartService.addToCart()
         │
         ▼
4. API Client sends POST /cart
         │
         ▼
5. Backend updates cart in database
         │
         ▼
6. CartContext fetches updated cart
         │
         ▼
7. Cart state updates
         │
         ▼
8. UI re-renders with new cart count
```

---

## 🔄 State Management

### Context API Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    State Management                          │
└─────────────────────────────────────────────────────────────┘

AuthContext                          CartContext
├── State                           ├── State
│   ├── user                        │   ├── cartItems
│   ├── token                       │   ├── loading
│   ├── loading                     │   └── error
│   └── isAuthenticated             │
├── Actions                         ├── Actions
│   ├── loginUser()                 │   ├── fetchCart()
│   ├── logout()                    │   ├── addToCart()
│   └── checkAuth()                 │   ├── updateQuantity()
│                                   │   ├── removeFromCart()
│                                   │   └── clearCart()
│                                   │
└── Persistence                     └── Persistence
    └── localStorage                    └── API + localStorage
```

### AuthContext Implementation

```javascript
// src/context/AuthContext.jsx
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Memoized login function
  const loginUser = useCallback((token, userData) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setToken(token);
    setUser(userData);
  }, []);

  // Memoized logout function
  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  }, []);

  // Memoized authentication status
  const isAuthenticated = useMemo(() => !!token, [token]);

  // Memoized context value
  const value = useMemo(() => ({
    user,
    token,
    loading,
    loginUser,
    logout,
    isAuthenticated,
  }), [user, token, loading, loginUser, logout, isAuthenticated]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
```

### CartContext Implementation

```javascript
// src/context/CartContext.jsx
const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch cart from API
  const fetchCart = useCallback(async () => {
    try {
      setLoading(true);
      const response = await cartService.getCart();
      setCartItems(response.data.data.items || []);
    } catch (err) {
      setError('Failed to fetch cart');
    } finally {
      setLoading(false);
    }
  }, []);

  // Add item to cart
  const addToCart = useCallback(async (product, quantity = 1) => {
    try {
      await cartService.addToCart(product.id, quantity);
      await fetchCart();
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, [fetchCart]);

  // Memoized cart total
  const cartTotal = useMemo(() => {
    return cartItems.reduce((total, item) => {
      return total + (item.product.price * item.quantity);
    }, 0);
  }, [cartItems]);

  // Memoized context value
  const value = useMemo(() => ({
    cartItems,
    loading,
    error,
    fetchCart,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartTotal,
  }), [cartItems, loading, error, fetchCart, addToCart, cartTotal]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
```

---

## ⚡ Performance Optimizations

### React Hooks Optimization

```
┌─────────────────────────────────────────────────────────────┐
│              Performance Optimization Strategy               │
└─────────────────────────────────────────────────────────────┘

useMemo
├── Expensive calculations
├── Derived state
├── Object/array creation
└── Context values

useCallback
├── Event handlers
├── API calls
├── Context actions
└── Child component props

React.memo
├── Pure components
├── Components with expensive renders
└── List item components
```

### Optimization Examples

#### 1. useMemo for Expensive Calculations
```javascript
// Memoize filtered products
const filteredProducts = useMemo(() => {
  return products.filter(product => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory
      || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
}, [products, searchTerm, selectedCategory]);
```

#### 2. useCallback for Event Handlers
```javascript
// Memoize event handler
const handleAddToCart = useCallback(async () => {
  setLoading(true);
  try {
    await addToCart(product, quantity);
    showSuccessMessage('Added to cart!');
  } catch (error) {
    showErrorMessage(error.message);
  } finally {
    setLoading(false);
  }
}, [addToCart, product, quantity]);
```

#### 3. React.memo for Components
```javascript
// Memoize ProductCard component
const ProductCard = React.memo(({ product, onAddToCart }) => {
  return (
    <div className="product-card">
      <img src={product.images[0]} alt={product.name} />
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <button onClick={() => onAddToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
});
```

### Performance Metrics

| Optimization | Count | Impact |
|--------------|-------|--------|
| useMemo | 12+ | High - Prevents recalculations |
| useCallback | 35+ | High - Prevents re-renders |
| React.memo | 3+ | Medium - Optimizes list renders |

---

## 🛡️ Error Handling

### Error Boundary Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Error Handling Layers                     │
└─────────────────────────────────────────────────────────────┘

1. Error Boundary (Top Level)
   └── Catches JavaScript errors in component tree
       └── Displays fallback UI
           └── Logs errors for debugging

2. API Interceptor (Network Level)
   └── Catches HTTP errors
       └── Handles 401 (redirect to login)
           └── Handles network errors

3. Component Level (Local)
   └── Try-catch blocks
       └── Loading states
           └── Error messages
```

### Error Boundary Implementation

```javascript
// src/components/ErrorBoundary.jsx
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    // Log to error reporting service
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-fallback">
          <h1>Oops! Something went wrong</h1>
          <button onClick={() => this.setState({ hasError: false })}>
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
```

### Error Handling Pattern

```javascript
// Component-level error handling
const [error, setError] = useState(null);
const [loading, setLoading] = useState(false);

const fetchData = async () => {
  try {
    setLoading(true);
    setError(null);

    const response = await productService.getProducts();
    setProducts(response.data.data.products);
  } catch (err) {
    console.error('Error:', err);
    setError(err.response?.data?.message || 'Failed to fetch products');
  } finally {
    setLoading(false);
  }
};
```

---

## 📊 Architecture Benefits

**This architecture provides:**

### ✅ Separation of Concerns
- Clear boundaries between layers
- Each module has a single responsibility
- Easy to locate and modify code

### ✅ Scalability
- Modular structure allows easy addition of features
- Service layer can be extended without changing components
- Context providers can be added without refactoring

### ✅ Maintainability
- Consistent patterns across the codebase
- Reusable components and utilities
- Comprehensive documentation

### ✅ Performance
- Optimized with React hooks (useMemo, useCallback)
- Memoized context values prevent unnecessary re-renders
- Efficient data fetching and caching strategies

### ✅ Testability
- Service layer can be easily mocked
- Components are pure and testable
- Utilities are isolated and unit-testable

### ✅ Developer Experience
- Clear file structure
- Barrel exports for clean imports
- TypeScript-ready architecture
- Comprehensive error handling

---

## 🔗 Related Documentation

- [README.md](./README.md) - Getting started guide
- [API_GUIDE.md](./API_GUIDE.md) - API integration details
- [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) - Feature summary

---

**Last Updated:** 2024-12-02

