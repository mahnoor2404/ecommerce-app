import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { db } from "../../firebase";
import { collection, query, where, getDocs } from "firebase/firestore";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const navigate = useNavigate();

  // Get currentUser and cart from context
  const { currentUser, logout } = useAuth();
  const { cart } = useCart();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/signin");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  // Calculate total cart items
  const getTotalItems = () => {
    if (!cart || cart.length === 0) return 0;
    return cart.reduce((total, item) => total + (item.quantity || 1), 0);
  };

  // Handle search functionality
  const handleSearch = async (queryText) => {
    if (!queryText.trim()) {
      setSearchResults([]);
      setShowSearchResults(false);
      return;
    }

    setLoadingSearch(true);
    try {
      const productsRef = collection(db, "products");
      const q = query(
        productsRef,
        where("name", ">=", queryText),
        where("name", "<=", queryText + "\uf8ff")
      );
      
      const querySnapshot = await getDocs(q);
      const results = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      
      setSearchResults(results);
      setShowSearchResults(true);
    } catch (error) {
      console.error("Error searching products:", error);
      setSearchResults([]);
    } finally {
      setLoadingSearch(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setShowSearchResults(false);
      setSearchQuery("");
    }
  };

  const handleProductClick = (productId) => {
    navigate(`/products/${productId}`);
    setShowSearchResults(false);
    setSearchQuery("");
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchQuery.trim()) {
        handleSearch(searchQuery);
      } else {
        setSearchResults([]);
        setShowSearchResults(false);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  // Close search results and profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.search-container')) {
        setShowSearchResults(false);
      }
      if (!event.target.closest('.profile-container')) {
        setShowProfileDropdown(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const totalCartItems = getTotalItems();

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-lg fixed w-full top-0 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
              ShopLuxe
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-4">
            <Link
              to="/"
              className="nav-link px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-amber-100 dark:hover:bg-gray-800 hover:text-amber-600 dark:hover:text-amber-400 transition-all duration-200 flex items-center"
            >
              <span className="mr-2">🏠</span>Home
            </Link>

            <Link
              to="/products"
              className="nav-link px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-amber-100 dark:hover:bg-gray-800 hover:text-amber-600 dark:hover:text-amber-400 transition-all duration-200 flex items-center"
            >
              <span className="mr-2">📦</span>Products
            </Link>

            {currentUser?.role === "admin" && (
              <Link
                to="/admin"
                className="nav-link px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-amber-100 dark:hover:bg-gray-800 hover:text-amber-600 dark:hover:text-amber-400 transition-all duration-200 flex items-center"
              >
                <span className="mr-2">🛡️</span>Admin
              </Link>
            )}
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-6 search-container">
            <form onSubmit={handleSearchSubmit} className="w-full">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products by name..."
                  className="w-full px-4 py-2 pl-10 pr-4 text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-800 rounded-full focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <span className="text-gray-400">🔍</span>
                </div>
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setShowSearchResults(false);
                    }}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <span>✕</span>
                  </button>
                )}
              </div>
            </form>

            {/* Search Results Dropdown */}
            {showSearchResults && (
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-full max-w-md bg-white dark:bg-gray-800 rounded-lg shadow-xl max-h-96 overflow-y-auto z-50">
                {loadingSearch ? (
                  <div className="p-4 text-center">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-amber-600 mx-auto"></div>
                  </div>
                ) : searchResults.length > 0 ? (
                  <>
                    <div className="p-3 border-b border-gray-200 dark:border-gray-700">
                      <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Found {searchResults.length} product{searchResults.length !== 1 ? 's' : ''}
                      </p>
                    </div>
                    {searchResults.map((product) => (
                      <div
                        key={product.id}
                        onClick={() => handleProductClick(product.id)}
                        className="flex items-center p-3 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors border-b border-gray-100 dark:border-gray-700 last:border-b-0"
                      >
                        <div className="w-10 h-10 rounded-md bg-gray-200 dark:bg-gray-700 flex-shrink-0 overflow-hidden mr-3">
                          <img
                            src={product.image || "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=100&q=80"}
                            alt={product.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.src = "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=100&q=80";
                            }}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                            {product.name}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {product.category} • Rs {product.price?.toLocaleString('en-PK') || '0'}
                          </p>
                        </div>
                      </div>
                    ))}
                    <div className="p-3 border-t border-gray-200 dark:border-gray-700">
                      <Link
                        to={`/products?search=${encodeURIComponent(searchQuery)}`}
                        className="text-center block w-full py-2 text-sm font-medium text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300"
                        onClick={() => setShowSearchResults(false)}
                      >
                        View all results →
                      </Link>
                    </div>
                  </>
                ) : searchQuery && !loadingSearch ? (
                  <div className="p-6 text-center">
                    <span className="text-3xl text-gray-300 dark:text-gray-600 mb-3">🔍</span>
                    <p className="text-gray-600 dark:text-gray-400">No products found</p>
                    <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                      Try searching for something else
                    </p>
                  </div>
                ) : null}
              </div>
            )}
          </div>

          {/* Right Side - Icons */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Cart Icon with Count - Using black color */}
            <Link 
              to="/cart" 
              className="relative p-2 text-black dark:text-white hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
              title="Shopping Cart"
            >
              <span className="text-xl">🛒</span>
              {totalCartItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {totalCartItems > 99 ? "99+" : totalCartItems}
                </span>
              )}
            </Link>

            {/* Auth Buttons - Desktop Only */}
            {currentUser ? (
              <div className="hidden md:flex items-center space-x-2 profile-container">
                <div className="relative">
                  <button
                    onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                    className="flex items-center space-x-2 focus:outline-none"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 flex items-center justify-center text-white font-semibold text-sm">
                      {currentUser.email?.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-sm text-gray-700 dark:text-gray-200 font-medium truncate max-w-[120px]">
                      {currentUser.email?.split('@')[0]}
                    </span>
                    <span className={`text-xs ${showProfileDropdown ? 'transform rotate-180' : ''}`}>▼</span>
                  </button>

                  {/* Profile Dropdown */}
                  {showProfileDropdown && (
                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl z-50 py-1">
                      <Link
                        to="/profile"
                        className="block px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-amber-50 dark:hover:bg-gray-700 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                        onClick={() => setShowProfileDropdown(false)}
                      >
                        <span className="mr-2">👤</span>My Profile
                      </Link>
                      <Link
                        to="/orders"
                        className="block px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-amber-50 dark:hover:bg-gray-700 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                        onClick={() => setShowProfileDropdown(false)}
                      >
                        <span className="mr-2">📋</span>Order History
                      </Link>
                      <div className="border-t border-gray-200 dark:border-gray-700 my-1"></div>
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        <span className="mr-2">🚪</span>Logout
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="hidden md:flex items-center space-x-2">
                <Link 
                  to="/signin" 
                  className="px-4 py-2 text-amber-600 dark:text-amber-400 border-2 border-amber-600 dark:border-amber-400 rounded-lg hover:bg-amber-50 dark:hover:bg-gray-800 transition-all text-sm"
                >
                  Sign In
                </Link>
                <Link 
                  to="/signup" 
                  className="px-4 py-2 text-white bg-gradient-to-r from-amber-500 to-orange-500 rounded-lg hover:from-amber-600 hover:to-orange-600 transition-all shadow-md text-sm"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-black dark:text-white hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <span className="text-xl">✕</span>
              ) : (
                <span className="text-xl">☰</span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
          <div className="px-4 pt-2 pb-4 space-y-4">
            {/* Mobile Search Bar */}
            <div className="search-container">
              <form onSubmit={handleSearchSubmit}>
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="w-full px-4 py-2 pl-10 pr-4 text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    <span className="text-gray-400">🔍</span>
                  </div>
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        setShowSearchResults(false);
                      }}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <span>✕</span>
                    </button>
                  )}
                </div>
              </form>

              {/* Mobile Search Results */}
              {showSearchResults && searchResults.length > 0 && (
                <div className="mt-2 bg-gray-100 dark:bg-gray-800 rounded-lg shadow max-h-60 overflow-y-auto">
                  {searchResults.slice(0, 3).map((product) => (
                    <div
                      key={product.id}
                      onClick={() => handleProductClick(product.id)}
                      className="flex items-center p-3 hover:bg-white dark:hover:bg-gray-700 cursor-pointer transition-colors border-b border-gray-200 dark:border-gray-700 last:border-b-0"
                    >
                      <div className="w-10 h-10 rounded-md bg-gray-200 dark:bg-gray-700 flex-shrink-0 overflow-hidden mr-3">
                        <img
                          src={product.image || "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=100&q=80"}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                          {product.name}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Rs {product.price?.toLocaleString('en-PK') || '0'}
                        </p>
                      </div>
                    </div>
                  ))}
                  {searchResults.length > 3 && (
                    <Link
                      to={`/products?search=${encodeURIComponent(searchQuery)}`}
                      className="block p-3 text-center text-sm font-medium text-amber-600 dark:text-amber-400 border-t border-gray-200 dark:border-gray-700"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      View all {searchResults.length} results →
                    </Link>
                  )}
                </div>
              )}
            </div>

            <Link 
              to="/" 
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-amber-100 dark:hover:bg-gray-800 hover:text-amber-600 dark:hover:text-amber-400 transition-all"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="mr-3">🏠</span>Home
            </Link>

            <Link 
              to="/products" 
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-amber-100 dark:hover:bg-gray-800 hover:text-amber-600 dark:hover:text-amber-400 transition-all"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="mr-3">📦</span>Products
            </Link>

            {/* Mobile Cart Link */}
            <Link 
              to="/cart" 
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-amber-100 dark:hover:bg-gray-800 hover:text-amber-600 dark:hover:text-amber-400 transition-all flex items-center justify-between"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="flex items-center">
                <span className="mr-3">🛒</span>Shopping Cart
              </div>
              {totalCartItems > 0 && (
                <span className="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {totalCartItems > 99 ? "99+" : totalCartItems}
                </span>
              )}
            </Link>

            {currentUser?.role === "admin" && (
              <Link 
                to="/admin" 
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-amber-100 dark:hover:bg-gray-800 hover:text-amber-600 dark:hover:text-amber-400 transition-all"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="mr-3">🛡️</span>Admin
              </Link>
            )}

            {/* Mobile Profile Links */}
            {currentUser ? (
              <>
                <div className="px-3 py-2 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 flex items-center justify-center text-white font-semibold text-sm mr-3">
                      {currentUser.email?.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-200 truncate">
                      {currentUser.email}
                    </span>
                  </div>
                </div>
                
                <Link 
                  to="/profile" 
                  className="block px-3 py-2 text-gray-700 dark:text-gray-200 hover:bg-amber-100 dark:hover:bg-gray-800 rounded-md transition-all"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="mr-3">👤</span>My Profile
                </Link>
                
                <Link 
                  to="/orders" 
                  className="block px-3 py-2 text-gray-700 dark:text-gray-200 hover:bg-amber-100 dark:hover:bg-gray-800 rounded-md transition-all"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="mr-3">📋</span>Order History
                </Link>
                
                <button 
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }} 
                  className="block w-full text-left px-3 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-gray-800 rounded-md"
                >
                  <span className="mr-3">🚪</span>Logout
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/signin" 
                  className="block px-3 py-2 text-amber-600 dark:text-amber-400 border-2 border-amber-600 dark:border-amber-400 rounded-md hover:bg-amber-50 dark:hover:bg-gray-800 transition-all text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign In
                </Link>
                <Link 
                  to="/signup" 
                  className="block px-3 py-2 text-white bg-gradient-to-r from-amber-500 to-orange-500 rounded-md hover:from-amber-600 hover:to-orange-600 transition-all shadow-md text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;