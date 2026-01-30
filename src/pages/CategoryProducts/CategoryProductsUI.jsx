// C:\Ecommerce-app\ecommerce-app\src\pages\CategoryProducts\CategoryProductsUI.jsx
import React from "react";
import { Link } from "react-router-dom";
import LoginModal from "../../components/LoginModal/LoginModal";

const CategoryProductsUI = ({
  loading,
  products,
  categoryName,
  sortOption,
  showLoginModal,
  selectedProduct,
  quickViewProduct,
  showQuickView,
  onSortChange,
  onAddToCart,
  onQuickView,
  onCloseQuickView,
  onAddToCartFromQuickView,
  onCloseModal,
  getProductImage
}) => {
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 dark:from-gray-900 dark:via-amber-900 dark:to-gray-900 pt-16 flex items-center justify-center relative">
        {/* SVG Background */}
        <div className="absolute inset-0 w-full h-full -z-10 overflow-hidden">
          <svg 
            viewBox="0 0 1920 1080" 
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full"
          >
            <path d="M 0,150 Q 300,80 600,120 T 1200,100 T 1920,150 L 1920,0 L 0,0 Z" fill="#ffe4b5" opacity="0.6"/>
            <path d="M 0,300 Q 150,250 200,350 Q 250,450 150,550 Q 50,650 0,600 Z" fill="#ffefd5" opacity="0.5"/>
            <path d="M 500,400 Q 650,300 800,380 Q 950,460 900,600 Q 850,740 700,720 Q 550,700 500,600 Q 450,500 500,400 Z" fill="#fff3cd" opacity="0.6"/>
            <path d="M 1920,200 Q 1700,250 1600,300 T 1500,500 Q 1550,650 1650,700 Q 1750,750 1920,700 Z" fill="#ffe8cc" opacity="0.5"/>
            <path d="M 0,1080 L 0,900 Q 200,850 400,900 T 800,920 T 1200,880 T 1600,920 Q 1800,940 1920,900 L 1920,1080 Z" fill="#ffebcd" opacity="0.6"/>
            <path d="M 100,800 Q 250,750 350,820 Q 450,890 380,980 Q 310,1070 200,1000 Q 90,930 100,800 Z" fill="#ffe5b4" opacity="0.5"/>
            <path d="M 1400,150 Q 1550,100 1650,180 Q 1750,260 1700,350 Q 1650,440 1550,400 Q 1450,360 1400,280 Q 1350,200 1400,150 Z" fill="#fff8dc" opacity="0.6"/>
            <path d="M 300,500 Q 400,450 500,520 Q 600,590 530,680 Q 460,770 360,700 Q 260,630 300,500 Z" fill="#ffd699" opacity="0.4"/>
            <path d="M 1200,450 Q 1300,420 1380,480 Q 1460,540 1400,620 Q 1340,700 1250,650 Q 1160,600 1200,450 Z" fill="#fff4e6" opacity="0.5"/>
            <path d="M 600,600 Q 750,550 900,610 Q 1050,670 950,750 Q 850,830 700,780 Q 550,730 600,600 Z" fill="#ffe0b3" opacity="0.4"/>
            <path d="M 800,100 Q 950,60 1050,130 Q 1150,200 1080,280 Q 1010,360 900,320 Q 790,280 800,100 Z" fill="#ffedcc" opacity="0.5"/>
            <path d="M 1400,850 Q 1500,800 1600,860 Q 1700,920 1650,1000 Q 1600,1080 1500,1050 Q 1400,1020 1400,850 Z" fill="#fff9e6" opacity="0.5"/>
          </svg>
        </div>
        
        {/* Your existing circular shapes */}
        <div className="absolute w-48 h-48 sm:w-64 sm:h-64 bg-gradient-to-br from-amber-200 to-orange-300 rounded-full -top-24 -left-24 sm:-top-32 sm:-left-32 opacity-10 animate-float"></div>
        <div className="absolute w-40 h-40 sm:w-56 sm:h-56 bg-gradient-to-tr from-yellow-300 to-amber-400 rounded-full top-1/3 -right-16 sm:-right-20 opacity-10 animate-float delay-200"></div>
        
        <div className="text-center relative z-10">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Loading {categoryName} products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 dark:from-gray-900 dark:via-amber-900 dark:to-gray-900 pt-16 overflow-x-hidden relative">
      {/* SVG Background */}
      <div className="absolute inset-0 w-full h-full -z-10 overflow-hidden">
        <svg 
          viewBox="0 0 1920 1080" 
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full"
        >
          <path d="M 0,150 Q 300,80 600,120 T 1200,100 T 1920,150 L 1920,0 L 0,0 Z" fill="#ffe4b5" opacity="0.6"/>
          <path d="M 0,300 Q 150,250 200,350 Q 250,450 150,550 Q 50,650 0,600 Z" fill="#ffefd5" opacity="0.5"/>
          <path d="M 500,400 Q 650,300 800,380 Q 950,460 900,600 Q 850,740 700,720 Q 550,700 500,600 Q 450,500 500,400 Z" fill="#fff3cd" opacity="0.6"/>
          <path d="M 1920,200 Q 1700,250 1600,300 T 1500,500 Q 1550,650 1650,700 Q 1750,750 1920,700 Z" fill="#ffe8cc" opacity="0.5"/>
          <path d="M 0,1080 L 0,900 Q 200,850 400,900 T 800,920 T 1200,880 T 1600,920 Q 1800,940 1920,900 L 1920,1080 Z" fill="#ffebcd" opacity="0.6"/>
          <path d="M 100,800 Q 250,750 350,820 Q 450,890 380,980 Q 310,1070 200,1000 Q 90,930 100,800 Z" fill="#ffe5b4" opacity="0.5"/>
          <path d="M 1400,150 Q 1550,100 1650,180 Q 1750,260 1700,350 Q 1650,440 1550,400 Q 1450,360 1400,280 Q 1350,200 1400,150 Z" fill="#fff8dc" opacity="0.6"/>
          <path d="M 300,500 Q 400,450 500,520 Q 600,590 530,680 Q 460,770 360,700 Q 260,630 300,500 Z" fill="#ffd699" opacity="0.4"/>
          <path d="M 1200,450 Q 1300,420 1380,480 Q 1460,540 1400,620 Q 1340,700 1250,650 Q 1160,600 1200,450 Z" fill="#fff4e6" opacity="0.5"/>
          <path d="M 600,600 Q 750,550 900,610 Q 1050,670 950,750 Q 850,830 700,780 Q 550,730 600,600 Z" fill="#ffe0b3" opacity="0.4"/>
          <path d="M 800,100 Q 950,60 1050,130 Q 1150,200 1080,280 Q 1010,360 900,320 Q 790,280 800,100 Z" fill="#ffedcc" opacity="0.5"/>
          <path d="M 1400,850 Q 1500,800 1600,860 Q 1700,920 1650,1000 Q 1600,1080 1500,1050 Q 1400,1020 1400,850 Z" fill="#fff9e6" opacity="0.5"/>
        </svg>
      </div>
      
      {/* Your existing circular shapes */}
      <div className="absolute w-48 h-48 sm:w-64 sm:h-64 bg-gradient-to-br from-amber-200 to-orange-300 rounded-full -top-24 -left-24 sm:-top-32 sm:-left-32 opacity-10 animate-float"></div>
      <div className="absolute w-40 h-40 sm:w-56 sm:h-56 bg-gradient-to-tr from-yellow-300 to-amber-400 rounded-full top-1/3 -right-16 sm:-right-20 opacity-10 animate-float delay-200"></div>

      {/* Category Header */}
      <div className="relative bg-gradient-to-r from-amber-600/90 via-orange-600/90 to-amber-600/90 dark:from-amber-900/90 dark:via-orange-900/90 dark:to-amber-900/90 text-white py-12 sm:py-16 md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-block mb-4 animate-fade-in-up">
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm font-semibold rounded-full">
              📦 Category
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in-up delay-200">
            {categoryName} <span className="bg-gradient-to-r from-amber-300 to-orange-300 bg-clip-text text-transparent">Collection</span>
          </h1>
          <p className="text-lg sm:text-xl text-amber-100 mb-8 animate-fade-in-up delay-400">
            Browse our premium {categoryName.toLowerCase()} collection
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6 animate-fade-in-up delay-600">
            <Link
              to="/"
              className="inline-flex items-center justify-center bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full font-semibold hover:bg-white/30 transition-all hover:scale-105 transform"
            >
              <i className="fas fa-arrow-left mr-2"></i>Back to Home
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center justify-center bg-transparent border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-amber-600 transition-all hover:scale-105 transform"
            >
              <i className="fas fa-store mr-2"></i>View All Products
            </Link>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        {/* Stats Bar */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 p-4 sm:p-6 mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {products.length} Products Found
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mt-1">
                in {categoryName}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link
                to="/products"
                className="inline-flex items-center text-amber-600 dark:text-amber-400 font-semibold hover:text-amber-700 dark:hover:text-amber-300 transition hover:underline text-sm sm:text-base"
              >
                <i className="fas fa-store mr-2"></i>
                View All Products
              </Link>
              <div className="flex items-center space-x-2 text-sm">
                <span className="text-gray-500 dark:text-gray-400">Sort by:</span>
                <select 
                  value={sortOption}
                  onChange={onSortChange}
                  className="bg-transparent border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-amber-500 text-amber-600 dark:text-amber-400"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low-to-high">Price: Low to High</option>
                  <option value="price-high-to-low">Price: High to Low</option>
                  <option value="name-a-z">Name: A to Z</option>
                  <option value="name-z-a">Name: Z to A</option>
                  <option value="stock-high-to-low">Stock: High to Low</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-12 sm:py-16 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20">
            <div className="bg-gradient-to-r from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-search text-4xl text-amber-600 dark:text-amber-400"></i>
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 dark:text-white mb-3">
              No Products Found
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
              {categoryName !== "Unknown Category"
                ? `We couldn't find any products in the "${categoryName}" category. Try browsing our other collections.`
                : "Category not specified."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full font-semibold hover:opacity-90 transition-all"
              >
                <i className="fas fa-home mr-2"></i>
                Go Back Home
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-full font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition"
              >
                <i className="fas fa-boxes mr-2"></i>
                Browse All Products
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
              {products.map((product) => {
                const isOutOfStock = product.stock <= 0;
                const imageUrl = getProductImage(product);

                return (
                  <div
                    key={product.id}
                    className="group bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border border-white/20 hover:border-amber-200 dark:hover:border-amber-500/30"
                  >
                    <div className="relative overflow-hidden">
                      <div className="w-full aspect-square bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-700 dark:to-gray-800 relative">
                        <img
                          src={imageUrl}
                          alt={product.name}
                          className="w-full h-full object-scale-down p-4 group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&q=80";
                          }}
                        />
                      </div>
                      
                      {isOutOfStock && (
                        <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-red-500 to-red-600 text-white text-center py-2 font-bold text-sm z-10">
                          <i className="fas fa-times-circle mr-2"></i>
                          OUT OF STOCK
                        </div>
                      )}
                      
                      {!isOutOfStock && product.stock <= 5 && (
                        <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-center py-2 font-bold text-sm z-10">
                          <i className="fas fa-exclamation-triangle mr-2"></i>
                          Only {product.stock} left!
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      
                      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => onQuickView(product)}
                            className="px-4 py-2 bg-white text-amber-600 rounded-full font-semibold hover:bg-amber-50 transition flex items-center"
                          >
                            <i className="fas fa-eye mr-2"></i>
                            Quick View
                          </button>
                          <button 
                            onClick={() => onAddToCart(product)}
                            disabled={isOutOfStock}
                            className={`px-4 py-2 rounded-full font-semibold transition flex items-center ${
                              isOutOfStock
                                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                : 'bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:opacity-90'
                            }`}
                          >
                            <i className="fas fa-shopping-cart mr-2"></i>
                            {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 sm:p-5">
                      <div className="flex items-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <i 
                            key={i}
                            className={`fas fa-star ${i < 4 ? 'text-yellow-400' : 'text-gray-300'} text-sm`}
                          ></i>
                        ))}
                        <span className="text-xs text-gray-600 dark:text-gray-400 ml-2">(4.0)</span>
                      </div>
                      
                      <h3 className="font-bold text-gray-900 dark:text-white text-base sm:text-lg line-clamp-2 h-14 mb-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition">
                        {product.name}
                      </h3>
                      
                      <div className="mb-3">
                        <span className="inline-block bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 text-xs font-semibold px-3 py-1 rounded-full">
                          {product.category}
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-xs text-gray-500 dark:text-gray-400">Price</p>
                          <p className="text-xl sm:text-2xl font-bold text-amber-600 dark:text-amber-400">
                            Rs {typeof product.price === 'number' 
                              ? product.price.toLocaleString('en-PK') 
                              : product.price || "0"}
                          </p>
                        </div>
                        
                        <div className="text-right">
                          <p className="text-xs text-gray-500 dark:text-gray-400">Stock</p>
                          <p className={`text-sm font-semibold ${
                            product.stock > 10 ? 'text-green-600' : 
                            product.stock > 0 ? 'text-yellow-600' : 
                            'text-red-600'
                          }`}>
                            {product.stock <= 0 ? (
                              <span className="text-red-500">Out of Stock</span>
                            ) : (
                              `${product.stock || 0} available`
                            )}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Back to Categories */}
            <div className="text-center mt-10 sm:mt-12">
              <Link 
                to="/"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full font-semibold hover:opacity-90 transition-all shadow-lg hover:shadow-xl hover:scale-105 transform"
              >
                <i className="fas fa-arrow-left mr-2"></i>
                Back to Categories
              </Link>
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-8 sm:pt-10 pb-6 sm:pb-8 mt-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} ShopLuxe. All rights reserved.</p>
          <p className="text-gray-500 mt-2">Premium Shopping Experience</p>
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
        onClose={onCloseModal}
        product={selectedProduct}
      />
    </div>
  );
};

export default CategoryProductsUI;