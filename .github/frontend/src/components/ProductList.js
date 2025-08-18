import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Rocket, Package, Search, AlertCircle, ShoppingCart, Check, Plus, Minus } from 'lucide-react';
import { toast } from 'react-toastify';
import { useCart } from './CartContext';

// Create axios instance with base URL configuration
const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000'
});

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const { addToCart, isInCart, getCartItemQuantity, updateQuantity } = useCart();

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get('/api/products');
      
      if (response.data && Array.isArray(response.data)) {
        setProducts(response.data);
      } else {
        console.error('Invalid products data:', response.data);
        setProducts([]);
        toast.error('Invalid product data received');
      }
    } catch (error) {
      console.error('Failed to fetch products:', error);
      setError('Failed to load products');
      setProducts([]);
      
      if (error.response) {
        toast.error(`Failed to fetch products: ${error.response.data?.error || error.response.statusText}`);
      } else if (error.request) {
        toast.error('Unable to connect to server. Please check your connection.');
      } else {
        toast.error('Failed to fetch products');
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await api.get('/api/products/categories');
      
      if (response.data && Array.isArray(response.data)) {
        setCategories(response.data);
      } else {
        console.error('Invalid categories data:', response.data);
        setCategories([]);
      }
    } catch (error) {
      console.error('Failed to fetch categories:', error);
      setCategories([]);
      // Don't show toast for categories as it's not critical
    }
  };

  const searchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const params = new URLSearchParams();
      if (searchTerm && searchTerm.trim()) {
        params.append('q', searchTerm.trim());
      }
      if (selectedCategory) {
        params.append('category', selectedCategory);
      }
      
      const endpoint = params.toString() ? `/api/products/search?${params}` : '/api/products';
      const response = await api.get(endpoint);
      
      if (response.data && Array.isArray(response.data)) {
        setProducts(response.data);
      } else {
        console.error('Invalid search results:', response.data);
        setProducts([]);
        toast.error('Invalid search results received');
      }
    } catch (error) {
      console.error('Failed to search products:', error);
      setError('Failed to search products');
      
      if (error.response) {
        toast.error(`Search failed: ${error.response.data?.error || error.response.statusText}`);
      } else if (error.request) {
        toast.error('Unable to connect to server for search');
      } else {
        toast.error('Failed to search products');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    searchProducts();
  };

  const resetSearch = () => {
    setSearchTerm('');
    setSelectedCategory('');
    fetchProducts();
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'small_rocket':
      case 'large_rocket':
        return <Rocket className="w-5 h-5" />;
      default:
        return <Package className="w-5 h-5" />;
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'small_rocket':
        return 'bg-green-100 text-green-800';
      case 'large_rocket':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  const formatPrice = (price) => {
    try {
      return parseFloat(price).toFixed(2);
    } catch {
      return '0.00';
    }
  };

  const handleAddToCart = (product) => {
    addToCart(product, 1);
  };

  const handleQuantityChange = (product, newQuantity) => {
    updateQuantity(product.id, newQuantity);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
          <div className="flex items-center">
            <AlertCircle className="w-6 h-6 text-red-600 mr-3" />
            <div>
              <h3 className="text-lg font-medium text-red-800">Error Loading Products</h3>
              <p className="text-red-600 mt-1">{error}</p>
              <button
                onClick={fetchProducts}
                className="mt-3 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Products</h2>
        
        {/* Search and Filter */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {category.replace('_', ' ').toUpperCase()}
                </option>
              ))}
            </select>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
            <button
              type="button"
              onClick={resetSearch}
              disabled={loading}
              className="px-6 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Reset
            </button>
          </form>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(product => {
          const inCart = isInCart(product.id);
          const cartQuantity = getCartItemQuantity(product.id);
          
          return (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center relative">
                {product.image_url ? (
                  <img 
                    src={product.image_url} 
                    alt={product.name} 
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                ) : null}
                <div className={`${product.image_url ? 'hidden' : 'flex'} items-center justify-center h-full w-full`}>
                  <Rocket className="w-16 h-16 text-white" />
                </div>
                
                {/* Cart indicator */}
                {inCart && (
                  <div className="absolute top-2 right-2 bg-green-500 text-white rounded-full p-2">
                    <Check className="w-4 h-4" />
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-semibold text-gray-900 truncate">{product.name || 'Unnamed Product'}</h3>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(product.category || 'accessories')}`}>
                    {getCategoryIcon(product.category)}
                    <span className="ml-1">{(product.category || 'accessories').replace('_', ' ')}</span>
                  </span>
                </div>
                
                <p className="text-gray-600 mb-4 line-clamp-2">{product.description || 'No description available'}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-blue-600">${formatPrice(product.price)}</span>
                  <span className="text-sm text-gray-500">
                    Stock: {product.stock_quantity || 0}
                  </span>
                </div>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span>Max per order: {product.max_per_order || 1}</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    (product.stock_quantity || 0) > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {(product.stock_quantity || 0) > 0 ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>
                
                {/* Cart Controls */}
                {inCart ? (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => handleQuantityChange(product, cartQuantity - 1)}
                        disabled={cartQuantity <= 1}
                        className="p-2 bg-gray-200 rounded-md hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-medium text-lg w-8 text-center">{cartQuantity}</span>
                      <button
                        onClick={() => handleQuantityChange(product, cartQuantity + 1)}
                        disabled={cartQuantity >= product.max_per_order || cartQuantity >= product.stock_quantity}
                        className="p-2 bg-gray-200 rounded-md hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center text-green-600">
                      <ShoppingCart className="w-4 h-4 mr-1" />
                      <span className="text-sm font-medium">In Cart</span>
                    </div>
                  </div>
                ) : (
                  <button
                    disabled={(product.stock_quantity || 0) === 0}
                    className={`w-full py-2 px-4 rounded-md font-medium transition-colors flex items-center justify-center ${
                      (product.stock_quantity || 0) > 0
                        ? 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                    onClick={() => handleAddToCart(product)}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    {(product.stock_quantity || 0) > 0 ? 'Add to Cart' : 'Out of Stock'}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {products.length === 0 && !loading && !error && (
        <div className="text-center py-12">
          <Rocket className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
          <p className="text-gray-500">Try adjusting your search criteria or check back later</p>
          <button
            onClick={resetSearch}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            View All Products
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductList;