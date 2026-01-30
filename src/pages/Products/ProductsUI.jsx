import React from "react";
import { Link } from "react-router-dom";
import LoginModal from "../../components/LoginModal/LoginModal";

const ProductsUI = ({
  loading,
  filteredProducts,
  searchTerm,
  handleSearch,
  clearSearch,
  handleAddToCart,
  showLoginModal,
  setShowLoginModal,
  selectedProduct,
  products,
  quickViewProduct,
  showQuickView,
  onQuickView,
  onCloseQuickView,
  onAddToCartFromQuickView,
  getProductImage
}) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 dark:from-gray-900 dark:via-amber-900 dark:to-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 dark:from-gray-900 dark:via-amber-900 dark:to-gray-900 pt-16 overflow-x-hidden">
      {/* Background shapes */}
      <div className="absolute w-72 h-72 bg-gradient-to-br from-amber-200 to-orange-300 rounded-full -top-40 -left-40 opacity-10 animate-float"></div>
      <div className="absolute w-64 h-64 bg-gradient-to-tr from-yellow-300 to-amber-400 rounded-bl-full rounded-tr-full -bottom-32 -right-32 opacity-10 animate-float delay-200"></div>
      <div className="absolute w-56 h-56 bg-gradient-to-r from-orange-200 to-yellow-200 rounded-3xl top-1/3 left-10 opacity-10 animate-float delay-400"></div>
      {/* Octagon shape */}
      <div className="absolute w-60 h-60 bg-gradient-to-r from-amber-300/30 to-orange-400/30 clip-octagon top-20 right-20 opacity-10"></div>
      {/* Cloud shape */}
      <div className="absolute w-80 h-40 bg-gradient-to-r from-yellow-200/20 to-amber-300/20 clip-cloud bottom-20 left-10 opacity-10"></div>

      {/* Hero Header */}
      <div className="relative bg-gradient-to-r from-amber-600/90 via-orange-600/90 to-amber-600/90 dark:from-amber-900/90 dark:via-orange-900/90 dark:to-amber-900/90 text-white py-12 sm:py-16 md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-block mb-4 animate-fade-in-up">
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm font-semibold rounded-full">
              🛍️ All Products
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in-up delay-200">
            Our Complete <span className="bg-gradient-to-r from-amber-300 to-orange-300 bg-clip-text text-transparent">Collection</span>
          </h1>
          <p className="text-lg sm:text-xl text-amber-100 mb-8 animate-fade-in-up delay-400">
            Browse and discover our premium selection of products
          </p>
          <Link 
            to="/"
            className="inline-flex items-center px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-full font-semibold hover:bg-white/30 transition-all hover:scale-105 transform animate-fade-in-up delay-600"
          >
            <i className="fas fa-arrow-left mr-2"></i>Back to Home
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 relative z-10">
        {/* Search Bar and Stats */}
        <div className="mb-8 p-4 sm:p-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="relative w-full sm:w-96">
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-amber-600">
                <i className="fas fa-search"></i>
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={handleSearch}
                placeholder="Search products by name..."
                className="w-full pl-12 pr-10 py-3 text-gray-700 dark:text-gray-200 bg-gray-50 dark:bg-gray-700/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent border border-gray-300 dark:border-gray-600"
              />
              {searchTerm && (
                <button
                  onClick={clearSearch}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <i className="fas fa-times"></i>
                </button>
              )}
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-center bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-xl p-3 min-w-[120px]">
                <p className="text-sm text-gray-600 dark:text-gray-300">Showing</p>
                <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                  {filteredProducts.length}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500">Products</p>
              </div>
              
              {searchTerm && (
                <button
                  onClick={clearSearch}
                  className="px-4 py-2 text-sm text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 transition-all border border-amber-600 dark:border-amber-400 rounded-xl hover:bg-amber-50 dark:hover:bg-gray-700"
                >
                  Clear Search
                </button>
              )}
            </div>
          </div>
          
          {searchTerm && (
            <div className="mt-4 text-center">
              <p className="text-gray-600 dark:text-gray-400">
                Search results for: <span className="font-semibold text-amber-600 dark:text-amber-400">"{searchTerm}"</span>
              </p>
            </div>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-12 sm:py-16 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20">
            <div className="bg-gradient-to-r from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-search text-4xl text-amber-600 dark:text-amber-400"></i>
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 dark:text-white mb-2">
              {searchTerm ? "No Products Found" : "No Products Available"}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
              {searchTerm 
                ? `No products match "${searchTerm}". Try a different search term.`
                : "Add products to your Firestore database to see them here."}
            </p>
            {searchTerm && (
              <button
                onClick={clearSearch}
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-semibold hover:opacity-90 transition-all shadow-lg hover:shadow-xl hover:scale-105 transform"
              >
                <i className="fas fa-boxes mr-2"></i>
                View All Products
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
              {filteredProducts.map((product) => {
                const imageUrl = getProductImage(product);
                const isOutOfStock = product.stock <= 0 || product.status === 'out_of_stock';

                return (
                  <div
                    key={product.id}
                    className={`group bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border border-white/20 hover:border-amber-200 dark:hover:border-amber-500/30 relative ${isOutOfStock ? 'opacity-80' : ''}`}
                  >
                    {isOutOfStock && (
                      <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-red-500 to-red-600 text-white text-center py-2 font-bold text-sm z-10">
                        <i className="fas fa-times-circle mr-2"></i>
                        OUT OF STOCK
                      </div>
                    )}
                    
                    {!isOutOfStock && product.stock <= 5 && product.stock > 0 && (
                      <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-center py-2 font-bold text-sm z-10">
                        <i className="fas fa-exclamation-triangle mr-2"></i>
                        Only {product.stock} left!
                      </div>
                    )}

                    <div className="relative overflow-hidden">
                      <div className="w-full aspect-square bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-700 dark:to-gray-800 relative">
                        <img
                          src={imageUrl}
                          alt={product.name || "Product"}
                          className="w-full h-full object-scale-down p-4 group-hover:scale-110 transition-transform duration-500"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&q=80";
                          }}
                        />
                        {isOutOfStock && (
                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <span className="text-white text-lg font-bold bg-red-500 px-4 py-2 rounded-lg">
                              Out of Stock
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Quick Actions Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => onQuickView(product)}
                              className="flex-1 bg-white text-gray-900 font-semibold py-2 rounded-lg hover:bg-gray-100 transition-all text-center text-sm"
                            >
                              <i className="fas fa-eye mr-2"></i>Quick View
                            </button>
                            <button 
                              onClick={() => handleAddToCart(product)}
                              disabled={isOutOfStock || !product.stock}
                              className={`flex-1 font-semibold py-2 rounded-lg transition-all text-sm ${isOutOfStock || !product.stock
                                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                : 'bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:opacity-90'
                              }`}
                            >
                              <i className="fas fa-cart-plus mr-2"></i>
                              {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 sm:p-5">
                      {product.category && (
                        <span className="inline-block bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/30 dark:to-orange-900/30 text-amber-600 dark:text-amber-400 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                          {product.category}
                        </span>
                      )}
                      
                      <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 h-14 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                        {product.name || "Unnamed Product"}
                      </h3>
                      
                      <div className="flex items-center gap-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <i 
                            key={i}
                            className={`fas fa-star ${i < 4 ? 'text-yellow-400' : 'text-gray-300'} text-sm`}
                          ></i>
                        ))}
                        <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">(4.0)</span>
                      </div>
                      
                      <div className="mb-4">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-gray-500 dark:text-gray-400">Stock:</span>
                          <span className={`font-semibold ${product.stock > 10 ? 'text-green-600' : product.stock > 0 ? 'text-yellow-600' : 'text-red-600'}`}>
                            {product.stock <= 0 ? 'Out of Stock' : `${product.stock} available`}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Price</p>
                          <p className="text-xl sm:text-2xl font-bold text-amber-600 dark:text-amber-400">
                            Rs {typeof product.price === 'number' 
                              ? product.price.toLocaleString('en-PK') 
                              : product.price || "0"}
                          </p>
                        </div>
                        
                        <button 
                          onClick={() => handleAddToCart(product)}
                          disabled={isOutOfStock || !product.stock}
                          className={`font-semibold py-2 px-4 rounded-xl transition-all ${isOutOfStock || !product.stock
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            : 'bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:opacity-90 hover:scale-105 transform shadow-lg'
                          }`}
                        >
                          {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="text-center mt-10 sm:mt-12">
              <Link 
                to="/"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-semibold hover:opacity-90 transition-all shadow-lg hover:shadow-xl hover:scale-105 transform"
              >
                <i className="fas fa-arrow-left mr-2"></i>
                Back to Home
              </Link>
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-8 sm:pt-10 pb-6 sm:pb-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm mb-2">
              &copy; {new Date().getFullYear()} ShopLuxe. All rights reserved.
            </p>
            <div className="flex justify-center gap-6 mt-4">
              <Link to="/privacy" className="text-xs text-gray-400 hover:text-white transition">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-xs text-gray-400 hover:text-white transition">
                Terms of Service
              </Link>
              <Link to="/contact" className="text-xs text-gray-400 hover:text-white transition">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Quick View Modal */}
      {showQuickView && quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden animate-scale-in">
            <div className="flex flex-col lg:flex-row h-full">
              {/* Product Image */}
              <div className="lg:w-1/2 p-6 flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-800 dark:to-gray-900">
                {quickViewProduct.loading ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
                  </div>
                ) : (
                  <img
                    src={getProductImage(quickViewProduct)}
                    alt={quickViewProduct.name}
                    className="w-full h-full max-h-[400px] object-scale-down rounded-lg"
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&q=80";
                    }}
                  />
                )}
              </div>
              
              {/* Product Details */}
              <div className="lg:w-1/2 p-6 lg:p-8 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <i 
                          key={i}
                          className={`fas fa-star ${i < 4 ? 'text-yellow-400' : 'text-gray-300'} text-sm`}
                        ></i>
                      ))}
                      <span className="text-xs text-gray-600 dark:text-gray-400 ml-2">(4.0)</span>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {quickViewProduct.name}
                    </h2>
                    <span className="inline-block bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 text-sm font-semibold px-3 py-1 rounded-full mb-4">
                      {quickViewProduct.category}
                    </span>
                  </div>
                  <button
                    onClick={onCloseQuickView}
                    className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                  >
                    <i className="fas fa-times text-xl"></i>
                  </button>
                </div>
                
                {/* Product Description */}
                <div className="flex-grow mb-6 overflow-y-auto">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Product Description
                  </h3>
                  {quickViewProduct.loading ? (
                    <div className="space-y-2">
                      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-5/6"></div>
                      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-4/6"></div>
                    </div>
                  ) : (
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {quickViewProduct.description}
                    </p>
                  )}
                  
                  {/* Product Details */}
                  <div className="mt-6 space-y-3">
                    <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                      <span className="text-gray-600 dark:text-gray-400">Price</span>
                      <span className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                        Rs {typeof quickViewProduct.price === 'number' 
                          ? quickViewProduct.price.toLocaleString('en-PK') 
                          : quickViewProduct.price || "0"}
                      </span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                      <span className="text-gray-600 dark:text-gray-400">Stock</span>
                      <span className={`font-semibold ${
                        quickViewProduct.stock > 10 ? 'text-green-600' : 
                        quickViewProduct.stock > 0 ? 'text-yellow-600' : 
                        'text-red-600'
                      }`}>
                        {quickViewProduct.stock <= 0 ? (
                          <span className="text-red-500">Out of Stock</span>
                        ) : (
                          `${quickViewProduct.stock || 0} available`
                        )}
                      </span>
                    </div>
                    {quickViewProduct.brand && (
                      <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                        <span className="text-gray-600 dark:text-gray-400">Brand</span>
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {quickViewProduct.brand}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Action Button - Only Add to Cart */}
                <div className="mt-auto">
                  <button
                    onClick={onAddToCartFromQuickView}
                    disabled={quickViewProduct.stock <= 0}
                    className={`w-full py-3 rounded-xl font-semibold transition ${
                      quickViewProduct.stock <= 0
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:opacity-90 hover:scale-105 transform'
                    }`}
                  >
                    <i className="fas fa-shopping-cart mr-2"></i>
                    {quickViewProduct.stock <= 0 ? 'Out of Stock' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        product={selectedProduct}
      />

      <style jsx>{`
        .clip-octagon {
          clip-path: polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%);
        }
        .clip-cloud {
          clip-path: polygon(0% 40%, 10% 20%, 30% 10%, 50% 20%, 70% 10%, 90% 20%, 100% 40%, 90% 60%, 70% 70%, 50% 60%, 30% 70%, 10% 60%);
        }
      `}</style>
    </div>
  );
};

export default ProductsUI;