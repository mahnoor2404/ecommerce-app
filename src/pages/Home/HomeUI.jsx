// C:\Ecommerce-app\ecommerce-app\src\pages\Home\HomeUI.jsx
import React from "react";
import { Link } from "react-router-dom";
import LoginModal from "../../components/LoginModal/LoginModal";
import securePaymentImg from "../../assets/images/100-secure-payment.avif";
import supportImg from "../../assets/images/247-support.webp";
import freeShippingImg from "../../assets/images/free-shipping.png";
import easyReturnImg from "../../assets/images/simple-easy-return.jpg";
import premiumImg from "../../assets/images/premium.avif";

const HomeUI = ({
  // State
  countdown,
  featuredProducts,
  loadingProducts,
  selectedCategory,
  filteredProducts,
  categories,
  showLoginModal,
  selectedProduct,
  quickViewProduct,
  showQuickView,
  
  // Handlers
  handleAddToCart,
  filterByCategory,
  setShowLoginModal,
  getProductImage,
  getProductRating,
  handleNewsletterSubscribe,
  handleSocialMediaClick,
  handleFooterLinkClick,
  onQuickView,
  onCloseQuickView,
  onAddToCartFromQuickView
}) => {
  if (loadingProducts) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16 flex items-center justify-center overflow-x-hidden">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 dark:from-gray-900 dark:via-amber-900 dark:to-gray-900 pt-16 overflow-x-hidden">
      {/* Premium Banner Image - Responsive with controlled height */}
      <div className="relative w-full overflow-hidden">
        <img 
          src={premiumImg} 
          alt="Premium Collection" 
          className="w-full h-[250px] sm:h-[350px] md:h-[400px] lg:h-[500px] object-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <div className="text-center text-white max-w-6xl mx-auto">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-2 sm:mb-4">
              Premium Collection 2026
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl mb-4 sm:mb-6">
              Exclusive Designs • Superior Quality • Unmatched Style
            </p>
          </div>
        </div>
      </div>

      {/* Hero Section - Responsive adjustments */}
      <section className="relative py-8 sm:py-12 md:py-16 lg:py-20 overflow-hidden">
        <div className="absolute w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-64 lg:h-64 bg-amber-300 rounded-full -top-12 -left-12 sm:-top-16 sm:-left-16 md:-top-20 md:-left-20 lg:-top-24 lg:-left-24 opacity-20 animate-float"></div>
        <div className="absolute w-28 h-28 sm:w-32 sm:h-32 md:w-40 md:h-40 lg:w-56 lg:h-56 bg-orange-300 rounded-full top-1/4 -right-8 sm:-right-12 md:-right-16 lg:-right-20 opacity-20 animate-float delay-200"></div>
        <div className="absolute w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-48 lg:h-48 bg-yellow-300 rounded-full bottom-12 left-1/4 opacity-20 animate-float delay-400"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-block mb-3 sm:mb-4 animate-fade-in-up">
                <span className="px-3 py-1 sm:px-4 sm:py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs sm:text-sm font-semibold rounded-full shadow-lg">
                  ✨ Discover Excellence
                </span>
              </div>
              
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-gray-900 dark:text-white mb-3 sm:mb-4 md:mb-6 leading-tight animate-fade-in-up delay-200">
                Discover Your
                <span className="block bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent">
                  Perfect Style
                </span>
              </h1>
              
              <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-300 mb-4 sm:mb-6 md:mb-8 max-w-2xl mx-auto lg:mx-0 animate-fade-in-up delay-400">
                Explore our curated collection of premium products. From fashion to electronics, find everything you need in one place.
              </p>
              
              <div className="flex justify-center lg:justify-start animate-fade-in-up delay-600">
                <Link 
                  to="/products"
                  className="inline-flex items-center px-5 py-2.5 sm:px-6 sm:py-3 md:px-7 md:py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold rounded-full shadow-2xl hover:shadow-amber-500/50 transform hover:scale-105 transition-all text-sm sm:text-base"
                >
                  Shop Now
                  <i className="fas fa-arrow-right ml-2"></i>
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-6 mt-6 sm:mt-8 md:mt-10 lg:mt-12 animate-fade-in-up delay-600">
                <div className="text-center">
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">500+</div>
                  <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">Products</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">50K+</div>
                  <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">4.9★</div>
                  <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">Rating</div>
                </div>
              </div>
            </div>

            <div className="relative mt-6 sm:mt-8 md:mt-10 lg:mt-0 animate-fade-in-right delay-400">
              <div className="relative rounded-xl sm:rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80" 
                  alt="Shopping" 
                  className="w-full h-auto zoom-img"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-amber-900/50 to-transparent"></div>
              </div>
              
              {/* Orders This Week - Responsive positioning */}
              <div className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 md:-bottom-5 md:-left-5 lg:-bottom-6 lg:-left-6 bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl md:rounded-2xl shadow-2xl p-3 sm:p-4 md:p-5 lg:p-6 animate-float">
                <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
                  <div className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-full p-2 sm:p-3 md:p-4">
                    <i className="fas fa-shopping-bag text-white text-base sm:text-lg md:text-xl lg:text-2xl"></i>
                  </div>
                  <div>
                    <div className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-gray-900 dark:text-white">2,500+</div>
                    <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Orders This Week</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section - Responsive grid */}
      <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-white dark:bg-gray-800 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6 sm:mb-8 md:mb-10 lg:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-display font-bold text-gray-900 dark:text-white mb-2 sm:mb-3 md:mb-4">
              Shop by <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Category</span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-600 dark:text-gray-300">Explore our diverse range of premium collections</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={category.route}
                className="category-card card-hover group cursor-pointer rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 relative h-48 sm:h-56 md:h-60 lg:h-64"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{ backgroundImage: `url(${category.backgroundImage})` }}
                >
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-all duration-300"></div>
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-60 group-hover:opacity-40 transition-all duration-300`}
                  ></div>
                </div>

                <div className="relative h-full flex flex-col items-center justify-center p-4 sm:p-5 md:p-6 text-center z-10">
                  <div className="bg-white/20 backdrop-blur-sm w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-18 lg:h-18 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 border-2 border-white/30 group-hover:scale-110 transition-transform duration-300">
                    <i className={`${category.icon} text-lg sm:text-xl md:text-2xl text-white`}></i>
                  </div>

                  <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-white mb-1 sm:mb-2 drop-shadow-lg">
                    {category.name}
                  </h3>
                  <p className="text-white/90 text-xs sm:text-sm md:text-base mb-3 sm:mb-4 drop-shadow-md">
                    {category.description}
                  </p>

                  <span className="inline-flex items-center text-white font-semibold text-xs sm:text-sm md:text-base group-hover:translate-x-2 transition-all duration-300 mt-1 sm:mt-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30">
                    Explore <i className="fas fa-arrow-right ml-2"></i>
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-6 sm:mt-8 md:mt-10 lg:mt-12">
            <Link
              to="/products"  
              className="inline-flex items-center px-5 py-2.5 sm:px-6 sm:py-3 md:px-7 md:py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all text-sm sm:text-base"
            >
              View All Categories
              <i className="fas fa-arrow-right ml-2"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products - Responsive grid */}
      <section id="featured-products" className="py-8 sm:py-12 md:py-16 lg:py-20 bg-gray-50 dark:bg-gray-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6 sm:mb-8 md:mb-10 lg:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-display font-bold text-gray-900 dark:text-white mb-2 sm:mb-3 md:mb-4">
              Featured <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Products</span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-600 dark:text-gray-300 mb-4 sm:mb-5 md:mb-6">
              {selectedCategory === "all" 
                ? "Handpicked bestsellers just for you"
                : `Showing ${selectedCategory === "all" ? "All" : categories.find(c => c.id === selectedCategory)?.name || selectedCategory} products`}
            </p>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-10 sm:py-12 md:py-14 lg:py-16 bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl mx-2 sm:mx-0">
              <div className="bg-gradient-to-r from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-5 md:mb-6">
                <i className="fas fa-search text-2xl sm:text-3xl md:text-4xl text-amber-600 dark:text-amber-400"></i>
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-800 dark:text-white mb-2">
                No Products Found
              </h3>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-4 sm:mb-5 md:mb-6 px-4 sm:px-0">
                {selectedCategory === "all" 
                  ? "No products available at the moment."
                  : `No products found in ${selectedCategory === "all" ? "All" : categories.find(c => c.id === selectedCategory)?.name || selectedCategory}. Try a different category.`}
              </p>
              <button
                onClick={() => filterByCategory("all")}
                className="inline-flex items-center px-5 py-2.5 sm:px-6 sm:py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full font-semibold hover:opacity-90 transition text-sm sm:text-base"
              >
                View All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
              {filteredProducts.slice(0, 4).map((product) => {
                const rating = getProductRating();
                const isOutOfStock = product.stock <= 0;
                
                return (
                  <div key={product.id} className="product-card group bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all">
                    <div className="relative overflow-hidden">
                      {product.stock <= 3 && product.stock > 0 && (
                        <span className="absolute top-2 left-2 sm:top-3 sm:left-3 md:top-4 md:left-4 bg-yellow-500 text-white text-xs font-bold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full z-10">
                          LOW STOCK
                        </span>
                      )}
                      
                      <img 
                        src={getProductImage(product)}
                        alt={product.name}
                        className="w-full h-40 sm:h-44 md:h-48 lg:h-56 object-cover zoom-img"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0iI2YzZjNmMyIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiNjM2MzYzMiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4=';
                        }}
                      />
                      
                      {isOutOfStock && (
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                          <span className="text-white text-base sm:text-lg md:text-xl font-bold bg-red-500 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg">
                            Out of Stock
                          </span>
                        </div>
                      )}
                      
                      <div className="product-overlay p-2 sm:p-3 md:p-4">
                        <button 
                          onClick={() => handleAddToCart(product)}
                          disabled={isOutOfStock}
                          className={`w-full font-semibold py-1.5 sm:py-2 rounded-lg transition-all mb-1.5 sm:mb-2 flex items-center justify-center text-xs sm:text-sm ${
                            isOutOfStock
                              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                              : 'bg-white text-gray-900 hover:bg-gray-100'
                          }`}
                        >
                          <i className="fas fa-shopping-cart mr-1.5 sm:mr-2"></i>
                          {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                        </button>
                        <button
                          onClick={() => onQuickView(product)}
                          className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold py-1.5 sm:py-2 rounded-lg hover:opacity-90 transition-all flex items-center justify-center text-xs sm:text-sm"
                        >
                          <i className="fas fa-eye mr-1.5 sm:mr-2"></i>Quick View
                        </button>
                      </div>
                    </div>
                    
                    <div className="p-3 sm:p-4 md:p-5 lg:p-6">
                      <div className="flex items-center gap-0.5 sm:gap-1 mb-1.5 sm:mb-2">
                        {[...Array(5)].map((_, i) => (
                          <i 
                            key={i}
                            className={`fas fa-star ${i < Math.floor(rating) ? 'text-yellow-400' : rating % 1 > 0 && i === Math.floor(rating) ? 'fa-star-half-alt text-yellow-400' : 'text-gray-300'} text-xs sm:text-sm`}
                          ></i>
                        ))}
                        <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 ml-1.5 sm:ml-2">({rating})</span>
                      </div>
                      
                      <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 dark:text-white mb-1.5 sm:mb-2 group-hover:text-amber-600 transition-colors line-clamp-2">
                        {product.name}
                      </h3>
                      
                      {product.category && (
                        <span className="inline-block bg-amber-50 text-amber-600 text-xs font-semibold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full mb-2 sm:mb-3">
                          {product.category}
                        </span>
                      )}
                      
                      <div className="flex items-center justify-between mt-3 sm:mt-4">
                        <div>
                          <span className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-amber-600">
                            Rs {typeof product.price === 'number' 
                              ? product.price.toLocaleString('en-PK') 
                              : product.price || "0"}
                          </span>
                        </div>
                        <button className="text-red-500 hover:text-red-600 transition-colors">
                          <i className="far fa-heart text-base sm:text-lg md:text-xl"></i>
                        </button>
                      </div>
                      
                      <div className="mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700">
                        <div className="flex justify-between items-center text-xs sm:text-sm">
                          <span className="text-gray-500">Stock:</span>
                          <span className={`font-semibold ${
                            product.stock > 10 ? 'text-green-600' : 
                            product.stock > 0 ? 'text-yellow-600' : 
                            'text-red-600'
                          }`}>
                            {product.stock || 0} available
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Special Offer Section - Responsive countdown */}
      <section className="relative py-8 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 dark:from-gray-900 dark:via-amber-900 dark:to-gray-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl sm:rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-6 sm:p-8 md:p-10 lg:p-12 xl:p-16 text-center">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-gray-900 dark:text-white mb-3 sm:mb-4 md:mb-5 lg:mb-6">
                Limited Time Offer!
              </h2>
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700 dark:text-gray-300 mb-4 sm:mb-5 md:mb-6 lg:mb-8">
                Get up to <span className="font-bold text-2xl sm:text-3xl md:text-4xl bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">50% OFF</span> on selected items
              </p>
              
              <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 mb-6 sm:mb-8 md:mb-10 lg:mb-12">
                <div className="bg-white/20 dark:bg-gray-900/50 backdrop-blur-sm rounded-lg sm:rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-5 lg:p-6 min-w-[70px] sm:min-w-[80px] md:min-w-[90px] lg:min-w-[100px] border border-white/30">
                  <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-amber-600 dark:text-amber-400">{countdown.days}</div>
                  <div className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 mt-1 sm:mt-2">Days</div>
                </div>
                <div className="bg-white/20 dark:bg-gray-900/50 backdrop-blur-sm rounded-lg sm:rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-5 lg:p-6 min-w-[70px] sm:min-w-[80px] md:min-w-[90px] lg:min-w-[100px] border border-white/30">
                  <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-amber-600 dark:text-amber-400">{countdown.hours}</div>
                  <div className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 mt-1 sm:mt-2">Hours</div>
                </div>
                <div className="bg-white/20 dark:bg-gray-900/50 backdrop-blur-sm rounded-lg sm:rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-5 lg:p-6 min-w-[70px] sm:min-w-[80px] md:min-w-[90px] lg:min-w-[100px] border border-white/30">
                  <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-amber-600 dark:text-amber-400">{countdown.minutes}</div>
                  <div className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 mt-1 sm:mt-2">Minutes</div>
                </div>
                <div className="bg-white/20 dark:bg-gray-900/50 backdrop-blur-sm rounded-lg sm:rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-5 lg:p-6 min-w-[70px] sm:min-w-[80px] md:min-w-[90px] lg:min-w-[100px] border border-white/30">
                  <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-amber-600 dark:text-amber-400">{countdown.seconds}</div>
                  <div className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 mt-1 sm:mt-2">Seconds</div>
                </div>
              </div>
              
              <Link 
                to="/products"
                className="inline-flex items-center px-6 py-3 sm:px-7 sm:py-3.5 md:px-8 md:py-4 lg:px-10 lg:py-4.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold text-sm sm:text-base md:text-lg rounded-full shadow-2xl hover:shadow-amber-500/50 hover:scale-105 transform transition-all"
              >
                Shop Sale Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section - Responsive grid */}
      <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-white dark:bg-gray-800 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6 sm:mb-8 md:mb-10 lg:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-display font-bold text-gray-900 dark:text-white mb-2 sm:mb-3 md:mb-4">
              Why Choose <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">ShopLuxe?</span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-600 dark:text-gray-300">
              We deliver excellence in every aspect
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
            {[
              { title: "Free Shipping", desc: "On orders over $50", img: freeShippingImg },
              { title: "Secure Payment", desc: "100% protected transactions", img: securePaymentImg },
              { title: "Easy Returns", desc: "30-day return policy", img: easyReturnImg },
              { title: "24/7 Support", desc: "Always here to help", img: supportImg },
            ].map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center p-4 sm:p-5 md:p-6"
              >
                <div
                  className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 rounded-full bg-cover bg-center mb-3 sm:mb-4 shadow-lg"
                  style={{ backgroundImage: `url(${item.img})` }}
                ></div>

                <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-300">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section - Responsive form */}
      <section className="relative py-8 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 dark:from-gray-900 dark:via-amber-900 dark:to-gray-900 overflow-hidden">
        <div className="absolute w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 bg-amber-300 rounded-full -bottom-24 -left-24 sm:-bottom-28 sm:-left-28 md:-bottom-32 md:-left-32 lg:-bottom-36 lg:-left-36 opacity-10"></div>
        <div className="absolute w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 bg-orange-300 rounded-full top-1/3 -right-16 sm:-right-20 md:-right-24 lg:-right-28 opacity-10"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl sm:rounded-2xl md:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 shadow-2xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 dark:text-white mb-3 sm:mb-4 md:mb-5">
              Subscribe to Our Newsletter
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 dark:text-gray-300 mb-4 sm:mb-5 md:mb-6 lg:mb-8">
              Get exclusive deals, new arrivals, and special offers straight to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-2xl mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="flex-1 px-4 py-3 sm:px-5 sm:py-3.5 md:px-6 md:py-4 rounded-full text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-700 border-2 border-gray-300 dark:border-gray-600 focus:border-amber-500 focus:outline-none transition-all text-sm sm:text-base"
              />
              <button 
                onClick={handleNewsletterSubscribe}
                className="px-5 py-3 sm:px-6 sm:py-3.5 md:px-7 md:py-4 lg:px-8 lg:py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-full hover:opacity-90 transition-all shadow-lg hover:shadow-xl hover:scale-105 transform text-sm sm:text-base"
              >
                Subscribe
                <i className="fas fa-paper-plane ml-2"></i>
              </button>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-3 sm:mt-4">
              <i className="fas fa-lock mr-1.5 sm:mr-2"></i>We respect your privacy. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>

      {/* Footer Section - Responsive */}
      <footer className="bg-gray-900 text-white pt-8 sm:pt-10 md:pt-12 pb-6 sm:pb-8 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 md:gap-8">
            {/* Company Info */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-2">
                <div className="bg-gradient-to-r from-amber-500 to-orange-500 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-lg flex items-center justify-center">
                  <i className="fas fa-store text-white text-sm sm:text-base md:text-lg lg:text-xl"></i>
                </div>
                <span className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                  ShopLuxe
                </span>
              </div>
              <p className="text-xs sm:text-sm md:text-base text-gray-400">
                Your premium destination for quality products. We deliver excellence with every purchase.
              </p>
              <div className="flex space-x-3 sm:space-x-4">
                <button 
                  onClick={() => handleSocialMediaClick("Facebook")}
                  className="bg-gray-800 hover:bg-amber-600 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center transition"
                >
                  <i className="fab fa-facebook-f text-xs sm:text-sm"></i>
                </button>
                <button 
                  onClick={() => handleSocialMediaClick("Twitter")}
                  className="bg-gray-800 hover:bg-amber-600 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center transition"
                >
                  <i className="fab fa-twitter text-xs sm:text-sm"></i>
                </button>
                <button 
                  onClick={() => handleSocialMediaClick("Instagram")}
                  className="bg-gray-800 hover:bg-amber-600 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center transition"
                >
                  <i className="fab fa-instagram text-xs sm:text-sm"></i>
                </button>
                <button 
                  onClick={() => handleSocialMediaClick("LinkedIn")}
                  className="bg-gray-800 hover:bg-amber-600 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center transition"
                >
                  <i className="fab fa-linkedin-in text-xs sm:text-sm"></i>
                </button>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-base sm:text-lg md:text-xl font-bold mb-3 sm:mb-4 md:mb-5 lg:mb-6 text-white">Quick Links</h3>
              <ul className="space-y-2 sm:space-y-2.5">
                <li>
                  <button 
                    onClick={() => handleFooterLinkClick("Home")}
                    className="text-xs sm:text-sm md:text-base text-gray-400 hover:text-amber-400 transition flex items-center w-full text-left"
                  >
                    <i className="fas fa-chevron-right text-xs mr-1.5 sm:mr-2"></i> Home
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleFooterLinkClick("All Products")}
                    className="text-xs sm:text-sm md:text-base text-gray-400 hover:text-amber-400 transition flex items-center w-full text-left"
                  >
                    <i className="fas fa-chevron-right text-xs mr-1.5 sm:mr-2"></i> All Products
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleFooterLinkClick("Categories")}
                    className="text-xs sm:text-sm md:text-base text-gray-400 hover:text-amber-400 transition flex items-center w-full text-left"
                  >
                    <i className="fas fa-chevron-right text-xs mr-1.5 sm:mr-2"></i> Categories
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleFooterLinkClick("About Us")}
                    className="text-xs sm:text-sm md:text-base text-gray-400 hover:text-amber-400 transition flex items-center w-full text-left"
                  >
                    <i className="fas fa-chevron-right text-xs mr-1.5 sm:mr-2"></i> About Us
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleFooterLinkClick("Contact Us")}
                    className="text-xs sm:text-sm md:text-base text-gray-400 hover:text-amber-400 transition flex items-center w-full text-left"
                  >
                    <i className="fas fa-chevron-right text-xs mr-1.5 sm:mr-2"></i> Contact Us
                  </button>
                </li>
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h3 className="text-base sm:text-lg md:text-xl font-bold mb-3 sm:mb-4 md:mb-5 lg:mb-6 text-white">Customer Service</h3>
              <ul className="space-y-2 sm:space-y-2.5">
                <li>
                  <button 
                    onClick={() => handleFooterLinkClick("FAQ")}
                    className="text-xs sm:text-sm md:text-base text-gray-400 hover:text-amber-400 transition flex items-center w-full text-left"
                  >
                    <i className="fas fa-chevron-right text-xs mr-1.5 sm:mr-2"></i> FAQ
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleFooterLinkClick("Shipping Policy")}
                    className="text-xs sm:text-sm md:text-base text-gray-400 hover:text-amber-400 transition flex items-center w-full text-left"
                  >
                    <i className="fas fa-chevron-right text-xs mr-1.5 sm:mr-2"></i> Shipping Policy
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleFooterLinkClick("Return Policy")}
                    className="text-xs sm:text-sm md:text-base text-gray-400 hover:text-amber-400 transition flex items-center w-full text-left"
                  >
                    <i className="fas fa-chevron-right text-xs mr-1.5 sm:mr-2"></i> Return Policy
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleFooterLinkClick("Privacy Policy")}
                    className="text-xs sm:text-sm md:text-base text-gray-400 hover:text-amber-400 transition flex items-center w-full text-left"
                  >
                    <i className="fas fa-chevron-right text-xs mr-1.5 sm:mr-2"></i> Privacy Policy
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleFooterLinkClick("Terms of Service")}
                    className="text-xs sm:text-sm md:text-base text-gray-400 hover:text-amber-400 transition flex items-center w-full text-left"
                  >
                    <i className="fas fa-chevron-right text-xs mr-1.5 sm:mr-2"></i> Terms of Service
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-base sm:text-lg md:text-xl font-bold mb-3 sm:mb-4 md:mb-5 lg:mb-6 text-white">Contact Us</h3>
              <ul className="space-y-3 sm:space-y-4">
                <li className="flex items-start">
                  <i className="fas fa-map-marker-alt text-amber-400 mt-0.5 sm:mt-1 mr-2 sm:mr-3 text-sm sm:text-base"></i>
                  <span className="text-xs sm:text-sm md:text-base text-gray-400">123 Shopping Street,<br />Abbottabad, Pakistan</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-phone text-amber-400 mr-2 sm:mr-3 text-sm sm:text-base"></i>
                  <span className="text-xs sm:text-sm md:text-base text-gray-400">+92 300 1234567</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-envelope text-amber-400 mr-2 sm:mr-3 text-sm sm:text-base"></i>
                  <span className="text-xs sm:text-sm md:text-base text-gray-400">support@shopluxe.com</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-clock text-amber-400 mr-2 sm:mr-3 text-sm sm:text-base"></i>
                  <span className="text-xs sm:text-sm md:text-base text-gray-400">Mon - Sun: 9:00 AM - 11:00 PM</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 sm:mt-10 md:mt-12 pt-6 sm:pt-7 md:pt-8 border-t border-gray-800 text-center">
            <p className="text-xs sm:text-sm text-gray-500">
              © {new Date().getFullYear()} ShopLuxe. All rights reserved. | Designed with <i className="fas fa-heart text-red-500 mx-1"></i> for premium shopping experience
            </p>
            <p className="text-xs text-gray-600 mt-1 sm:mt-2">
              Prices and availability are subject to change. All trademarks are property of their respective owners.
            </p>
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
                      e.target.onerror = null;
                      e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0iI2YzZjNmMyIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiNjM2MzYzMiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4=';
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
    </div>
  );
};

export default HomeUI;