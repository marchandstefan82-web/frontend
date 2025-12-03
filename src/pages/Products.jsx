import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { getProducts, getCategories } from '../services/api';
import ProductCard from '../components/ProductCard';
import ErrorMessage from '../components/ErrorMessage';
import Loading from '../components/Loading';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  // Memoize fetch functions to prevent unnecessary re-renders
  const fetchCategories = useCallback(async () => {
    try {
      const response = await getCategories();
      if (response.data.success) {
        setCategories(response.data.data.categories || []);
      }
    } catch (err) {
      console.error('Failed to load categories:', err);
      // Don't show error to user for categories - it's not critical
    }
  }, []);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      // Build query parameters based on filters
      const params = {};
      if (searchTerm) params.search = searchTerm;
      if (selectedCategory) params.category = selectedCategory;
      if (sortBy) params.sort = sortBy;
      if (minPrice) params.minPrice = minPrice;
      if (maxPrice) params.maxPrice = maxPrice;

      const response = await getProducts(params);

      if (response.data.success) {
        setProducts(response.data.data.products);
      } else {
        setError('Failed to load products');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load products. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [searchTerm, selectedCategory, sortBy, minPrice, maxPrice]);

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, [fetchCategories, fetchProducts]);

  // Clear all filters - memoized to prevent re-creation
  const handleClearFilters = useCallback(() => {
    setSearchTerm('');
    setSelectedCategory('');
    setSortBy('');
    setMinPrice('');
    setMaxPrice('');
  }, []);

  // Memoize active filters check
  const hasActiveFilters = useMemo(() => {
    return !!(searchTerm || selectedCategory || sortBy || minPrice || maxPrice);
  }, [searchTerm, selectedCategory, sortBy, minPrice, maxPrice]);

  // Memoize selected category name
  const selectedCategoryName = useMemo(() => {
    return categories.find(c => c.id === selectedCategory)?.name;
  }, [categories, selectedCategory]);

  // Memoize event handlers
  const handleSearchChange = useCallback((e) => {
    setSearchTerm(e.target.value);
  }, []);

  const handleCategoryChange = useCallback((e) => {
    setSelectedCategory(e.target.value);
  }, []);

  const handleSortChange = useCallback((e) => {
    setSortBy(e.target.value);
  }, []);

  const handleMinPriceChange = useCallback((e) => {
    setMinPrice(e.target.value);
  }, []);

  const handleMaxPriceChange = useCallback((e) => {
    setMaxPrice(e.target.value);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Discover Products</h1>
          <p className="text-gray-600">Browse our curated collection of premium products</p>
        </div>

        {/* Search and Filter Section */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search products by name or description..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="input-field pl-12 text-base"
            />
          </div>

          {/* Filters Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={selectedCategory}
                onChange={handleCategoryChange}
                className="input-field"
              >
                <option value="">All Categories</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort By */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={handleSortChange}
                className="input-field"
              >
                <option value="">Default</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest First</option>
              </select>
            </div>

            {/* Price Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Min Price</label>
              <input
                type="number"
                placeholder="$0"
                value={minPrice}
                onChange={handleMinPriceChange}
                className="input-field"
                min="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Max Price</label>
              <input
                type="number"
                placeholder="Any"
                value={maxPrice}
                onChange={handleMaxPriceChange}
                className="input-field"
                min="0"
              />
            </div>
          </div>

          {/* Active Filters & Clear Button */}
          {hasActiveFilters && (
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex flex-wrap gap-2">
                {searchTerm && (
                  <span className="badge badge-info">
                    Search: {searchTerm}
                  </span>
                )}
                {selectedCategory && (
                  <span className="badge badge-info">
                    Category: {selectedCategoryName}
                  </span>
                )}
                {sortBy && (
                  <span className="badge badge-info">
                    Sorted
                  </span>
                )}
                {(minPrice || maxPrice) && (
                  <span className="badge badge-info">
                    ${minPrice || '0'} - ${maxPrice || '∞'}
                  </span>
                )}
              </div>
              <button onClick={handleClearFilters} className="btn-secondary text-sm">
                Clear All
              </button>
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && <ErrorMessage message={error} onRetry={fetchProducts} />}

        {/* Loading State */}
        {loading ? (
          <Loading message="Loading products..." />
        ) : products.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <svg className="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your filters or search terms</p>
            {hasActiveFilters && (
              <button onClick={handleClearFilters} className="btn-primary">
                Clear All Filters
              </button>
            )}
          </div>
        ) : (
          <ProductsDisplay products={products} />
        )}
      </div>
    </div>
  );
};

// Memoized component to prevent unnecessary re-renders of product grid
const ProductsDisplay = React.memo(({ products }) => (
  <>
    {/* Products Count */}
    <div className="flex items-center justify-between mb-6">
      <p className="text-sm text-gray-600">
        Showing <span className="font-semibold text-gray-900">{products.length}</span> product{products.length !== 1 ? 's' : ''}
      </p>
    </div>

    {/* Products Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  </>
));

ProductsDisplay.displayName = 'ProductsDisplay';

export default Products;

