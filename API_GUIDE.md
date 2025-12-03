# 🔌 API Integration Guide

## 📋 Table of Contents
- [Base Configuration](#-base-configuration)
- [Service Layer Architecture](#-service-layer-architecture)
- [Authentication](#-authentication)
- [Products](#-products)
- [Cart](#-cart)
- [Orders](#-orders)
- [Profile](#-profile)
- [Error Handling](#-error-handling)
- [Testing](#-testing)

---

## ⚙️ Base Configuration

**Backend Base URL:** `http://localhost:3000/api`
**Frontend URL:** `http://localhost:5174`

### API Client Setup

All API calls use a centralized Axios instance configured in `src/services/apiClient.js`:

```javascript
import axios from 'axios';
import { API_BASE_URL, STORAGE_KEYS } from '../config/constants';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});
```

### Automatic Token Injection

Request interceptor automatically adds JWT token to all requests:

```javascript
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);
```

### Automatic Error Handling

Response interceptor handles common errors:

```javascript
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle 401 Unauthorized - redirect to login
    if (error.response?.status === 401) {
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);

      // Prevent redirect loop
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }

    // Handle network errors
    if (!error.response) {
      error.message = 'Network error. Please check your connection.';
    }

    return Promise.reject(error);
  }
);
```

---

## 🏗️ Service Layer Architecture

The application uses a **modular service layer** for API calls:

```
src/services/
├── apiClient.js       # Axios instance with interceptors
├── authService.js     # Authentication endpoints
├── productService.js  # Product endpoints
├── cartService.js     # Cart endpoints
└── orderService.js    # Order endpoints
```

### Benefits
- ✅ Centralized API logic
- ✅ Reusable across components
- ✅ Easy to test and mock
- ✅ Consistent error handling
- ✅ Type-safe (with TypeScript)

---

## 🔐 Authentication

### Login
**Endpoint:** `POST /api/auth/login`

**Service:** `authService.login(email, password)`

**Request Body:**
```json
{
  "email": "john.doe@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "user-1",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@example.com",
      "role": "buyer"
    }
  }
}
```

**Usage in Component:**
```javascript
import { authService } from '../services';

try {
  const response = await authService.login(email, password);
  const { token, user } = response.data.data;

  // Store in AuthContext
  loginUser(token, user);

  // Navigate to products
  navigate('/products');
} catch (error) {
  setError(error.response?.data?.message || 'Login failed');
}
```

**Implementation:**
```javascript
// src/services/authService.js
export const authService = {
  login: (email, password) => {
    return apiClient.post('/auth/login', { email, password });
  },

  getProfile: () => {
    return apiClient.get('/auth/profile');
  },

  updateProfile: (profileData) => {
    return apiClient.put('/auth/profile', profileData);
  },
};
```

### Get Profile
**Endpoint:** `GET /api/auth/profile`

**Service:** `authService.getProfile()`

**Headers:**
```
Authorization: Bearer <token> (required)
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "user-1",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "phone": "+1234567890",
    "address": {
      "street": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001",
      "country": "USA"
    },
    "role": "buyer",
    "isVerified": true,
    "createdAt": "2024-01-15T00:00:00.000Z"
  }
}
```

### Update Profile
**Endpoint:** `PUT /api/auth/profile`

**Service:** `authService.updateProfile(profileData)`

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890",
  "address": "123 Main St, New York, NY, 10001, USA"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "Profile updated successfully",
    "user": { /* updated user object */ }
  }
}
```

---

## 📦 Products

### Get All Products
**Endpoint:** `GET /api/products`

**Service:** `productService.getProducts(params)`

**Query Parameters:**
```
?search=laptop          # Search by name/description
&category=electronics   # Filter by category
&minPrice=100          # Minimum price
&maxPrice=1000         # Maximum price
&sort=price_asc        # Sort order
&page=1                # Page number
&limit=20              # Items per page
```

**Headers:**
```
Authorization: Bearer <token> (optional)
```

**Response:**
```json
{
  "success": true,
  "data": {
    "products": [
      {
        "id": "prod-1",
        "name": "Wireless Headphones",
        "description": "High-quality wireless headphones with noise cancellation",
        "price": 199.99,
        "compareAtPrice": 249.99,
        "images": ["https://example.com/image1.jpg"],
        "category": "Electronics",
        "stock": 50,
        "rating": 4.5,
        "reviewCount": 128,
        "isFeatured": true,
        "tags": ["wireless", "audio", "premium"]
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 100,
      "pages": 5
    }
  }
}
```

**Usage in Component:**
```javascript
import { productService } from '../services';

try {
  const response = await productService.getProducts({
    search: searchTerm,
    category: selectedCategory,
    sort: 'price_asc'
  });

  const products = response.data.data.products;
  setProducts(products);
} catch (error) {
  setError('Failed to fetch products');
}
```

**Implementation:**
```javascript
// src/services/productService.js
export const productService = {
  getProducts: (params = {}) => {
    return apiClient.get('/products', { params });
  },

  getProduct: (id) => {
    return apiClient.get(`/products/${id}`);
  },

  searchProducts: (query) => {
    return apiClient.get('/products/search', { params: { q: query } });
  },
};
```

### Get Product by ID
**Endpoint:** `GET /api/products/:id`

**Service:** `productService.getProduct(id)`

**Response:**
```json
{
  "success": true,
  "data": {
    "product": {
      "id": "prod-1",
      "name": "Wireless Headphones",
      "description": "High-quality wireless headphones with active noise cancellation...",
      "price": 199.99,
      "compareAtPrice": 249.99,
      "images": [
        "https://example.com/image1.jpg",
        "https://example.com/image2.jpg"
      ],
      "category": "Electronics",
      "stock": 50,
      "rating": 4.5,
      "reviewCount": 128,
      "isFeatured": true,
      "specifications": {
        "brand": "AudioTech",
        "color": "Black",
        "weight": "250g",
        "batteryLife": "30 hours"
      },
      "tags": ["wireless", "audio", "premium"]
    }
  }
}
```

**Usage in Component:**
```javascript
import { productService } from '../services';
import { useParams } from 'react-router-dom';

const { id } = useParams();

useEffect(() => {
  const fetchProduct = async () => {
    try {
      const response = await productService.getProduct(id);
      setProduct(response.data.data.product);
    } catch (error) {
      setError('Product not found');
    }
  };

  fetchProduct();
}, [id]);
```

---

## 🛒 Cart

### Get Cart
**Endpoint:** `GET /api/cart`

**Service:** `cartService.getCart()`

**Headers:**
```
Authorization: Bearer <token> (required)
```

**Response:**
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "cart-item-1",
        "productId": "prod-1",
        "quantity": 2,
        "product": {
          "id": "prod-1",
          "name": "Wireless Headphones",
          "price": 199.99,
          "images": ["https://example.com/image.jpg"],
          "stock": 50
        },
        "subtotal": 399.98
      }
    ],
    "summary": {
      "subtotal": 399.98,
      "shipping": 10.00,
      "tax": 40.00,
      "total": 449.98,
      "itemCount": 2
    }
  }
}
```

**Usage in Context:**
```javascript
import { cartService } from '../services';

const fetchCart = useCallback(async () => {
  try {
    setLoading(true);
    const response = await cartService.getCart();
    const items = response.data.data.items || [];
    setCartItems(items);
  } catch (err) {
    setError('Failed to fetch cart');
  } finally {
    setLoading(false);
  }
}, []);
```

### Add to Cart
**Endpoint:** `POST /api/cart`

**Service:** `cartService.addToCart(productId, quantity)`

**Headers:**
```
Authorization: Bearer <token> (required)
```

**Request Body:**
```json
{
  "productId": "prod-1",
  "quantity": 1
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "Item added to cart",
    "item": {
      "id": "cart-item-1",
      "productId": "prod-1",
      "quantity": 1
    }
  }
}
```

**Usage in Component:**
```javascript
const handleAddToCart = async () => {
  try {
    await cartService.addToCart(product.id, quantity);
    await fetchCart(); // Refresh cart
    showSuccessMessage('Added to cart!');
  } catch (error) {
    showErrorMessage('Failed to add to cart');
  }
};
```

### Update Cart Item
**Endpoint:** `PUT /api/cart/:productId`

**Service:** `cartService.updateQuantity(productId, quantity)`

**Request Body:**
```json
{
  "quantity": 3
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "Cart updated",
    "item": { /* updated item */ }
  }
}
```

### Remove from Cart
**Endpoint:** `DELETE /api/cart/:productId`

**Service:** `cartService.removeFromCart(productId)`

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "Item removed from cart"
  }
}
```

### Clear Cart
**Endpoint:** `DELETE /api/cart`

**Service:** `cartService.clearCart()`

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "Cart cleared"
  }
}
```

**Implementation:**
```javascript
// src/services/cartService.js
export const cartService = {
  getCart: () => {
    return apiClient.get('/cart');
  },

  addToCart: (productId, quantity = 1) => {
    return apiClient.post('/cart', { productId, quantity });
  },

  updateQuantity: (productId, quantity) => {
    return apiClient.put(`/cart/${productId}`, { quantity });
  },

  removeFromCart: (productId) => {
    return apiClient.delete(`/cart/${productId}`);
  },

  clearCart: () => {
    return apiClient.delete('/cart');
  },
};
```

---

## 📋 Orders

### Create Order
**Endpoint:** `POST /api/orders`

**Service:** `orderService.createOrder(orderData)`

**Request Body:**
```json
{
  "items": [
    {
      "productId": "prod-1",
      "quantity": 2,
      "price": 199.99
    }
  ],
  "shippingAddress": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA"
  },
  "paymentMethod": "credit_card"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "order": {
      "id": "order-1",
      "orderNumber": "ORD-2024-001",
      "status": "pending",
      "items": [ /* order items */ ],
      "total": 449.98,
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  }
}
```

### Get Order History
**Endpoint:** `GET /api/orders`

**Service:** `orderService.getOrders()`

**Response:**
```json
{
  "success": true,
  "data": {
    "orders": [
      {
        "id": "order-1",
        "orderNumber": "ORD-2024-001",
        "status": "delivered",
        "items": [ /* order items */ ],
        "total": 449.98,
        "createdAt": "2024-01-15T10:30:00.000Z"
      }
    ]
  }
}
```

### Get Order by ID
**Endpoint:** `GET /api/orders/:id`

**Service:** `orderService.getOrder(id)`

**Response:**
```json
{
  "success": true,
  "data": {
    "order": {
      "id": "order-1",
      "orderNumber": "ORD-2024-001",
      "status": "delivered",
      "items": [
        {
          "productId": "prod-1",
          "name": "Wireless Headphones",
          "quantity": 2,
          "price": 199.99,
          "subtotal": 399.98
        }
      ],
      "shippingAddress": { /* address */ },
      "paymentMethod": "credit_card",
      "subtotal": 399.98,
      "shipping": 10.00,
      "tax": 40.00,
      "total": 449.98,
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-20T14:00:00.000Z"
    }
  }
}
```

**Implementation:**
```javascript
// src/services/orderService.js
export const orderService = {
  createOrder: (orderData) => {
    return apiClient.post('/orders', orderData);
  },

  getOrders: () => {
    return apiClient.get('/orders');
  },

  getOrder: (id) => {
    return apiClient.get(`/orders/${id}`);
  },
};
```

---

## ⚠️ Error Handling

### Standard Error Response Format

```json
{
  "success": false,
  "error": {
    "message": "Error message here",
    "code": "ERROR_CODE",
    "details": { /* additional error details */ }
  }
}
```

### Common HTTP Status Codes

| Status | Meaning | Action |
|--------|---------|--------|
| 200 | Success | Process response data |
| 201 | Created | Resource created successfully |
| 400 | Bad Request | Validate input and show error |
| 401 | Unauthorized | Redirect to login |
| 403 | Forbidden | Show access denied message |
| 404 | Not Found | Show not found message |
| 500 | Server Error | Show generic error message |

### Error Handling Pattern

```javascript
try {
  const response = await productService.getProducts();
  const products = response.data.data.products;
  setProducts(products);
  setError(null);
} catch (err) {
  console.error('Error fetching products:', err);

  // Extract error message
  const errorMessage = err.response?.data?.message
    || err.message
    || 'Failed to fetch products';

  setError(errorMessage);
  setProducts([]);
}
```

### Network Error Handling

```javascript
if (!error.response) {
  // Network error - no response from server
  setError('Network error. Please check your connection.');
} else if (error.response.status === 401) {
  // Unauthorized - handled by interceptor
  // User will be redirected to login
} else if (error.response.status === 404) {
  // Not found
  setError('Resource not found');
} else {
  // Other errors
  setError(error.response.data?.message || 'An error occurred');
}
```

---

## 💾 Local Storage

The application uses localStorage for persistence:

### Storage Keys (from `src/config/constants.js`)

```javascript
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  CART: 'cart',
};
```

### Stored Data

1. **Authentication Token**
   - Key: `'token'`
   - Value: JWT token string
   - Used for: API authentication

2. **User Data**
   - Key: `'user'`
   - Value: JSON stringified user object
   - Used for: Display user info, check auth status

3. **Shopping Cart** (fallback)
   - Key: `'cart'`
   - Value: JSON stringified cart items array
   - Used for: Cart persistence when offline

### Safe localStorage Usage

```javascript
// Reading with error handling
try {
  const storedUser = localStorage.getItem('user');
  if (storedUser) {
    const user = JSON.parse(storedUser);
    setUser(user);
  }
} catch (error) {
  console.error('Failed to parse user data:', error);
  localStorage.removeItem('user');
}

// Writing
localStorage.setItem('token', token);
localStorage.setItem('user', JSON.stringify(user));

// Removing
localStorage.removeItem('token');
localStorage.removeItem('user');
```

---

## 🧪 Testing the API

### Using the Application

1. **Start the backend server:**
   ```bash
   cd backend
   npm start
   # Server runs on http://localhost:3000
   ```

2. **Start the frontend:**
   ```bash
   cd frontend
   npm run dev
   # App runs on http://localhost:5174
   ```

3. **Test with browser:**
   - Navigate to `http://localhost:5174`
   - Login with: `john.doe@example.com` / `password123`
   - Browse products, add to cart, view profile

### Using curl

```bash
# 1. Login and get token
TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john.doe@example.com","password":"password123"}' \
  | jq -r '.data.token')

# 2. Get all products
curl http://localhost:3000/api/products \
  -H "Authorization: Bearer $TOKEN"

# 3. Get product by ID
curl http://localhost:3000/api/products/prod-1 \
  -H "Authorization: Bearer $TOKEN"

# 4. Get cart
curl http://localhost:3000/api/cart \
  -H "Authorization: Bearer $TOKEN"

# 5. Add to cart
curl -X POST http://localhost:3000/api/cart \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"productId":"prod-1","quantity":2}'

# 6. Get profile
curl http://localhost:3000/api/auth/profile \
  -H "Authorization: Bearer $TOKEN"

# 7. Get orders
curl http://localhost:3000/api/orders \
  -H "Authorization: Bearer $TOKEN"
```

### Using Postman

1. Import the API collection (if available)
2. Set environment variable: `baseUrl = http://localhost:3000/api`
3. Login to get token
4. Set token in Authorization header for protected routes
5. Test all endpoints

### Using Thunder Client (VS Code Extension)

1. Install Thunder Client extension
2. Create new request
3. Set base URL: `http://localhost:3000/api`
4. Add Authorization header: `Bearer <token>`
5. Test endpoints

---

## 📝 Best Practices

### 1. Always Use Service Layer
```javascript
// ❌ Bad - Direct axios call in component
const response = await axios.get('http://localhost:3000/api/products');

// ✅ Good - Use service layer
const response = await productService.getProducts();
```

### 2. Handle Errors Properly
```javascript
// ❌ Bad - No error handling
const products = await productService.getProducts();

// ✅ Good - Proper error handling
try {
  const response = await productService.getProducts();
  setProducts(response.data.data.products);
} catch (error) {
  setError(error.response?.data?.message || 'Failed to fetch products');
}
```

### 3. Use Loading States
```javascript
// ✅ Good - Show loading state
setLoading(true);
try {
  const response = await productService.getProducts();
  setProducts(response.data.data.products);
} catch (error) {
  setError(error.message);
} finally {
  setLoading(false);
}
```

### 4. Validate Input Before API Calls
```javascript
// ✅ Good - Validate before calling API
const emailValidation = validateEmail(email);
if (!emailValidation.isValid) {
  setError(emailValidation.error);
  return;
}

await authService.login(email, password);
```

### 5. Use AbortController for Cleanup
```javascript
// ✅ Good - Cancel requests on unmount
useEffect(() => {
  const controller = new AbortController();

  const fetchData = async () => {
    try {
      const response = await productService.getProducts({
        signal: controller.signal
      });
      setProducts(response.data.data.products);
    } catch (error) {
      if (error.name !== 'AbortError') {
        setError(error.message);
      }
    }
  };

  fetchData();

  return () => controller.abort();
}, []);
```

---

## 🔗 Related Documentation

- [ARCHITECTURE.md](./ARCHITECTURE.md) - Application architecture
- [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) - Feature summary
- [README.md](./README.md) - Getting started guide

---

**Last Updated:** 2024-12-02

