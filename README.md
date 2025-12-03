# 🛒 E-Commerce React Application

A modern, full-featured e-commerce frontend application built with React 18, Vite, TailwindCSS, and Context API for state management.

[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0.5-646CFF.svg)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4.17-38B2AC.svg)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Architecture](#-architecture)
- [API Integration](#-api-integration)
- [Performance Optimizations](#-performance-optimizations)
- [Security](#-security)
- [Documentation](#-documentation)
- [Testing](#-testing)
- [Contributing](#-contributing)

---

## ✨ Features

### 🔐 Authentication
- JWT token-based authentication
- Persistent login sessions with localStorage
- Protected routes with automatic redirects
- Secure token management with interceptors
- Graceful error handling for expired tokens

### 🛍️ Product Catalog
- Browse products with responsive grid layout
- Advanced search and filtering
- Category-based navigation
- Product detail pages with full information
- Stock availability indicators
- Discount badges and featured products

### 🛒 Shopping Cart
- Full CRUD operations for cart management
- Real-time cart updates via API
- Quantity management with validation
- Cart persistence across sessions
- Visual cart badge with item count
- Order summary with tax and shipping calculations

### 👤 User Profile
- View and edit profile information
- Address management
- Order history tracking
- Account settings

### 🎨 UI/UX
- Modern, clean design with TailwindCSS
- Fully responsive (mobile, tablet, desktop)
- Loading states for all async operations
- User-friendly error messages
- Smooth transitions and animations
- Accessible components (WCAG compliant)

---

## 🚀 Tech Stack

### Core
- **React 18.3.1** - UI library with hooks and concurrent features
- **Vite 6.0.5** - Lightning-fast build tool and dev server
- **React Router DOM 7.1.1** - Client-side routing

### Styling
- **TailwindCSS 3.4.17** - Utility-first CSS framework
- **PostCSS** - CSS transformations
- **Autoprefixer** - Automatic vendor prefixing

### State Management
- **React Context API** - Global state management
- **Custom Hooks** - Reusable stateful logic

### HTTP Client
- **Axios 1.7.9** - Promise-based HTTP client with interceptors

### Development Tools
- **ESLint** - Code linting
- **Vite Dev Server** - Hot module replacement (HMR)

---

## 🏁 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- Backend API running on `http://localhost:3000`

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment** (optional)
   Create a `.env` file if you need custom configuration:
   ```env
   VITE_API_BASE_URL=http://localhost:3000/api
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   Navigate to `http://localhost:5174` (or `http://localhost:5173`)

### Test Credentials
```
Email: john.doe@example.com
Password: password123
```

---

## 📁 Project Structure

```
frontend/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Images, fonts, etc.
│   ├── components/        # Reusable components
│   │   ├── ui/           # UI primitives (Button, Input, Card, Badge)
│   │   ├── Cart.jsx      # Shopping cart component
│   │   ├── ErrorBoundary.jsx  # Error boundary wrapper
│   │   ├── ErrorMessage.jsx   # Error display component
│   │   ├── Loading.jsx        # Loading spinner
│   │   ├── Navbar.jsx         # Navigation bar
│   │   ├── ProductCard.jsx    # Product card component
│   │   └── ProtectedRoute.jsx # Route protection HOC
│   ├── config/            # Configuration files
│   │   └── constants.js   # App-wide constants
│   ├── context/           # React Context providers
│   │   ├── AuthContext.jsx    # Authentication state
│   │   └── CartContext.jsx    # Shopping cart state
│   ├── hooks/             # Custom React hooks
│   │   ├── useDebounce.js     # Debounce hook
│   │   ├── useFetch.js        # Data fetching hook
│   │   └── useLocalStorage.js # localStorage hook
│   ├── pages/             # Page components
│   │   ├── Home.jsx           # Landing page
│   │   ├── Login.jsx          # Login page
│   │   ├── Products.jsx       # Product listing
│   │   ├── ProductDetail.jsx  # Product details
│   │   ├── Profile.jsx        # User profile
│   │   └── OrderHistory.jsx   # Order history
│   ├── routes/            # Route configuration
│   │   ├── routes.jsx         # Route definitions
│   │   └── index.jsx          # Route renderer
│   ├── services/          # API service layer
│   │   ├── apiClient.js       # Axios instance with interceptors
│   │   ├── authService.js     # Authentication API calls
│   │   ├── productService.js  # Product API calls
│   │   ├── cartService.js     # Cart API calls
│   │   └── orderService.js    # Order API calls
│   ├── utils/             # Utility functions
│   │   ├── formatters.js      # Data formatting utilities
│   │   ├── validators.js      # Input validation functions
│   │   └── helpers.js         # General helper functions
│   ├── App.jsx            # Root component
│   ├── main.jsx           # Application entry point
│   └── index.css          # Global styles
├── .eslintrc.js           # ESLint configuration
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
├── postcss.config.js      # PostCSS configuration
├── tailwind.config.js     # TailwindCSS configuration
└── vite.config.js         # Vite configuration
```

---

## 🏗️ Architecture

This application follows a **modular, layered architecture** with clear separation of concerns:

### Layers
1. **Presentation Layer** - React components and pages
2. **State Management Layer** - Context API providers
3. **Business Logic Layer** - Custom hooks and utilities
4. **Data Access Layer** - API services
5. **Configuration Layer** - Constants and config files

### Key Patterns
- **Component Composition** - Small, reusable components
- **Container/Presentational** - Separation of logic and UI
- **Custom Hooks** - Reusable stateful logic
- **Service Layer** - Centralized API calls
- **Error Boundaries** - Graceful error handling

For detailed architecture diagrams, see [ARCHITECTURE.md](./ARCHITECTURE.md)

---

## 🔌 API Integration

### Base Configuration
- **Backend URL**: `http://localhost:3000/api`
- **Authentication**: JWT Bearer tokens
- **HTTP Client**: Axios with interceptors

### Key Features
- Automatic token injection in request headers
- Centralized error handling
- Request/response interceptors
- Network error detection
- 401 redirect to login

### Available Services
- **authService** - Login, logout, profile management
- **productService** - Product listing, search, details
- **cartService** - Cart CRUD operations
- **orderService** - Order creation and history

For detailed API documentation, see [API_GUIDE.md](./API_GUIDE.md)

---

## ⚡ Performance Optimizations

### React Optimizations
- **useMemo** - Memoize expensive calculations (12+ instances)
- **useCallback** - Memoize function references (35+ instances)
- **React.memo** - Prevent unnecessary re-renders (3+ components)
- **Code Splitting** - Lazy loading for routes (future enhancement)

### Network Optimizations
- Axios interceptors for efficient token management
- Request deduplication (future enhancement)
- Response caching (future enhancement)

### Bundle Optimizations
- Vite's automatic code splitting
- Tree shaking for unused code
- Minification in production builds

---

## 🔒 Security

### Implemented Security Measures
- ✅ JWT token-based authentication
- ✅ Protected routes with authentication checks
- ✅ Automatic token expiration handling
- ✅ XSS protection via React's built-in escaping
- ✅ Input validation on all forms
- ✅ Secure token storage in localStorage
- ✅ HTTPS ready (configure in production)

### Security Considerations
- ⚠️ localStorage is vulnerable to XSS attacks
- 💡 Consider httpOnly cookies for production
- 💡 Implement CSRF protection for state-changing operations
- 💡 Add rate limiting on API calls
- 💡 Implement Content Security Policy (CSP)

---

## 📚 Documentation

Comprehensive documentation is available:

- **[README.md](./README.md)** - This file, project overview
- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Architecture diagrams and patterns
- **[API_GUIDE.md](./API_GUIDE.md)** - API integration guide
- **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - Feature implementation summary
- **[src/README.md](./src/README.md)** - Source code structure guide

---

## 🧪 Testing

### Current Status
- ⚠️ No automated tests currently implemented

### Recommended Testing Strategy

#### Unit Tests
```bash
# Install testing dependencies
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom

# Run tests
npm run test
```

#### Test Coverage Goals
- [ ] Utility functions (validators, formatters, helpers)
- [ ] Custom hooks (useFetch, useDebounce, useLocalStorage)
- [ ] Components (Button, Input, ProductCard, etc.)
- [ ] Context providers (AuthContext, CartContext)
- [ ] API services (authService, productService, etc.)

#### E2E Tests
```bash
# Install Playwright or Cypress
npm install --save-dev @playwright/test

# Run E2E tests
npm run test:e2e
```

---

## 🛠️ Available Scripts

```bash
# Development
npm run dev          # Start dev server with HMR

# Build
npm run build        # Build for production
npm run preview      # Preview production build

# Linting
npm run lint         # Run ESLint

# Testing (future)
npm run test         # Run unit tests
npm run test:e2e     # Run E2E tests
npm run test:coverage # Generate coverage report
```

---

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Deployment Options

#### Vercel
```bash
npm install -g vercel
vercel
```

#### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

#### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 5174
CMD ["npm", "run", "preview"]
```

---

## 🐛 Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Kill process on port 5174
npx kill-port 5174

# Or start on different port
npm run dev -- --port 5175
```

#### Module Not Found
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### Build Errors
```bash
# Clear Vite cache
rm -rf node_modules/.vite
npm run dev
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style
- Follow ESLint rules
- Use meaningful variable names
- Add comments for complex logic
- Write reusable components
- Keep components small and focused

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Authors

- **Development Team** - Initial work and ongoing maintenance

---

## 🙏 Acknowledgments

- React team for the amazing library
- Vite team for the blazing-fast build tool
- TailwindCSS team for the utility-first CSS framework
- All open-source contributors

---

## 📞 Support

For support, please:
- Open an issue on GitHub
- Contact the development team
- Check the documentation files

---

**Built with ❤️ using React, Vite, and TailwindCSS**

