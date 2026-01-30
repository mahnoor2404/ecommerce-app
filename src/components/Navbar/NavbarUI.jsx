import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Navbar = ({ currentUser, getTotalItems, handleLogout }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  // Load theme preference from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
    const newTheme = document.documentElement.classList.contains("dark") ? "dark" : "light";
    setIsDark(newTheme === "dark");
    localStorage.setItem("theme", newTheme);
  };

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-lg fixed w-full top-0 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
              ShopLuxe
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-4">
            <Link
              to="/"
              className="nav-link px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-purple-100 dark:hover:bg-gray-800 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-200 flex items-center"
            >
              <i className="fas fa-home mr-2"></i>Home
            </Link>

            {/* Categories Dropdown */}
            <div className="relative group">
              <button className="nav-link px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-purple-100 dark:hover:bg-gray-800 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-200 flex items-center">
                <i className="fas fa-th-large mr-2"></i>Categories
                <i className="fas fa-chevron-down ml-1 text-xs"></i>
              </button>
              <div className="absolute left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform group-hover:translate-y-0 -translate-y-2">
                <Link to="/category/fashion" className="block px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-purple-50 dark:hover:bg-gray-700 hover:text-purple-600 dark:hover:text-purple-400 rounded-t-lg transition-colors">
                  <i className="fas fa-tshirt mr-2"></i>Fashion
                </Link>
                <Link to="/category/electronics" className="block px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-purple-50 dark:hover:bg-gray-700 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                  <i className="fas fa-laptop mr-2"></i>Electronics
                </Link>
                <Link to="/category/home" className="block px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-purple-50 dark:hover:bg-gray-700 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                  <i className="fas fa-home mr-2"></i>Home & Living
                </Link>
                <Link to="/category/accessories" className="block px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-purple-50 dark:hover:bg-gray-700 hover:text-purple-600 dark:hover:text-purple-400 rounded-b-lg transition-colors">
                  <i className="fas fa-gem mr-2"></i>Accessories
                </Link>
              </div>
            </div>

            <Link
              to="/products"
              className="nav-link px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-purple-100 dark:hover:bg-gray-800 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-200 flex items-center"
            >
              <i className="fas fa-box mr-2"></i>Products
            </Link>

            {currentUser?.role === "admin" && (
              <Link
                to="/admin"
                className="nav-link px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-purple-100 dark:hover:bg-gray-800 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-200 flex items-center"
              >
                <i className="fas fa-user-shield mr-2"></i>Admin
              </Link>
            )}
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Cart */}
            <Link to="/cart" className="relative p-2 text-gray-700 dark:text-gray-200 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
              <i className="fas fa-shopping-cart text-xl"></i>
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {getTotalItems()}
                </span>
              )}
            </Link>

            {/* Theme Toggle */}
            <button onClick={toggleTheme} className="p-2 text-gray-700 dark:text-gray-200 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
              <i className={`fas ${isDark ? "fa-sun" : "fa-moon"} text-xl`}></i>
            </button>

            {/* Auth Buttons */}
            {currentUser ? (
              <div className="hidden md:flex items-center space-x-2">
                <span className="text-gray-700 dark:text-gray-200 font-medium">{currentUser.email}</span>
                <button onClick={handleLogout} className="px-4 py-2 text-white bg-red-500 rounded-lg hover:bg-red-600 transition-all">Logout</button>
              </div>
            ) : (
              <div className="hidden md:flex items-center space-x-2">
                <Link to="/signin" className="px-4 py-2 text-purple-600 dark:text-purple-400 border-2 border-purple-600 dark:border-purple-400 rounded-lg hover:bg-purple-50 dark:hover:bg-gray-800 transition-all">
                  Sign In
                </Link>
                <Link to="/signup" className="px-4 py-2 text-white bg-gradient-to-r from-purple-600 to-blue-500 rounded-lg hover:from-purple-700 hover:to-blue-600 transition-all shadow-md">
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-gray-700 dark:text-gray-200 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <i className={`fas ${mobileMenuOpen ? "fa-times" : "fa-bars"} text-xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
          <div className="px-4 pt-2 pb-4 space-y-1">
            <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-purple-100 dark:hover:bg-gray-800 hover:text-purple-600 dark:hover:text-purple-400 transition-all">Home</Link>

            {/* Mobile Categories */}
            <div>
              <button
                className="w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-purple-100 dark:hover:bg-gray-800 hover:text-purple-600 dark:hover:text-purple-400 transition-all flex justify-between items-center"
                onClick={() => setMobileCategoriesOpen(!mobileCategoriesOpen)}
              >
                <span>Categories</span>
                <i className={`fas ${mobileCategoriesOpen ? "fa-chevron-up" : "fa-chevron-down"} text-sm`}></i>
              </button>
              {mobileCategoriesOpen && (
                <div className="pl-6 mt-1 space-y-1">
                  <Link to="/category/fashion" className="block px-3 py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400">Fashion</Link>
                  <Link to="/category/electronics" className="block px-3 py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400">Electronics</Link>
                  <Link to="/category/home" className="block px-3 py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400">Home & Living</Link>
                  <Link to="/category/accessories" className="block px-3 py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400">Accessories</Link>
                </div>
              )}
            </div>

            <Link to="/products" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-purple-100 dark:hover:bg-gray-800 hover:text-purple-600 dark:hover:text-purple-400 transition-all">Products</Link>

            {currentUser?.role === "admin" && (
              <Link to="/admin" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-purple-100 dark:hover:bg-gray-800 hover:text-purple-600 dark:hover:text-purple-400 transition-all">Admin</Link>
            )}

            {currentUser ? (
              <button onClick={handleLogout} className="block w-full text-left px-3 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-gray-800 rounded-md">Logout</button>
            ) : (
              <>
                <Link to="/signin" className="block px-3 py-2 text-purple-600 dark:text-purple-400 rounded-md border-2 border-purple-600 dark:border-purple-400 hover:bg-purple-50 dark:hover:bg-gray-800 transition-all">Sign In</Link>
                <Link to="/signup" className="block px-3 py-2 text-white bg-gradient-to-r from-purple-600 to-blue-500 rounded-md hover:from-purple-700 hover:to-blue-600 transition-all shadow-md">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
