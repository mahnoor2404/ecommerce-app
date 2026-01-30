// C:\Ecommerce-app\ecommerce-app\src\pages\CartPage\CartPageUI.jsx
import React from "react";
import { Link } from "react-router-dom";
import CheckoutModal from "../../components/CheckoutModal/CheckoutModal";

const CartPageUI = ({
  cart,
  loading,
  getTotalPrice,
  removingItemId,
  showCheckoutModal,
  onQuantityChange,
  onRemoveItem,
  onClearCart,
  onCheckoutClick,
  onCloseModal
}) => {
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 dark:from-gray-900 dark:via-amber-900 dark:to-gray-900 pt-16 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Loading cart...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 dark:from-gray-900 dark:via-amber-900 dark:to-gray-900 pt-16 overflow-x-hidden">
      {/* Background shapes */}
      <div className="absolute w-48 h-48 sm:w-64 sm:h-64 bg-amber-300 rounded-full -top-24 -left-24 sm:-top-32 sm:-left-32 opacity-10 animate-float"></div>
      <div className="absolute w-40 h-40 sm:w-56 sm:h-56 bg-orange-300 rounded-full top-1/3 -right-16 sm:-right-20 opacity-10 animate-float delay-200"></div>
      <div className="absolute w-32 h-32 sm:w-48 sm:h-48 bg-yellow-300 rounded-full bottom-12 left-1/4 opacity-10 animate-float delay-400"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-3">
            Your <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Shopping Cart</span>
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
            Review and manage your cart items
          </p>
        </div>
        
        {cart.length === 0 ? (
          <div className="text-center py-12 sm:py-16 md:py-20 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20">
            <div className="bg-gradient-to-r from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-shopping-cart text-3xl text-amber-600 dark:text-amber-400"></i>
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 dark:text-white mb-3">
              Your cart is empty
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-md mx-auto">
              Add some amazing products to your cart and they'll appear here
            </p>
            <Link 
              to="/products"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold rounded-full hover:opacity-90 transition-all shadow-lg hover:shadow-xl hover:scale-105 transform text-sm sm:text-base"
            >
              <i className="fas fa-store mr-2"></i>
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-4 sm:p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                    {cart.length} {cart.length === 1 ? 'Item' : 'Items'} in Cart
                  </h2>
                  <button 
                    onClick={onClearCart}
                    className="text-red-600 hover:text-red-700 text-sm font-semibold hover:bg-red-50 dark:hover:bg-red-900/20 px-3 py-1.5 rounded-lg transition-all"
                    disabled={removingItemId !== null}
                  >
                    <i className="fas fa-trash-alt mr-1.5"></i>
                    Clear Cart
                  </button>
                </div>

                <div className="space-y-4 sm:space-y-6">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-start bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm rounded-xl p-4 border border-gray-200 dark:border-gray-700">
                      <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={item.image || "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&q=80"}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src = "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&q=80";
                          }}
                        />
                      </div>

                      <div className="ml-4 flex-grow">
                        <div className="flex justify-between items-start">
                          <div className="flex-grow">
                            <h3 className="font-semibold text-gray-900 dark:text-white text-base sm:text-lg line-clamp-2">
                              {item.name}
                            </h3>
                            <p className="text-amber-600 dark:text-amber-400 text-xs sm:text-sm mt-1">
                              {item.category}
                            </p>
                            <p className="text-lg sm:text-xl font-bold text-amber-600 dark:text-amber-400 mt-2">
                              Rs {item.price.toLocaleString('en-PK')}
                            </p>
                            {item.stock && (
                              <div className="mt-1">
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                  Stock: <span className={item.stock < 10 ? 'text-yellow-600' : 'text-green-600'}>
                                    {item.stock} available
                                  </span>
                                </p>
                                {item.stock <= 10 && (
                                  <p className={`text-xs mt-1 ${item.stock < 3 ? 'text-red-600' : 'text-yellow-600'}`}>
                                    Only {item.stock} left in stock!
                                  </p>
                                )}
                              </div>
                            )}
                          </div>
                          
                          <button 
                            onClick={() => onRemoveItem(item.id)}
                            className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors disabled:opacity-50"
                            disabled={removingItemId === item.id}
                          >
                            <i className="fas fa-times text-sm"></i>
                          </button>
                        </div>

                        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                          <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg">
                            <button 
                              onClick={() => onQuantityChange(item.id, -1)}
                              className="w-8 h-8 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 rounded-l-lg"
                              disabled={item.quantity <= 1 || removingItemId === item.id}
                            >
                              <i className="fas fa-minus text-xs"></i>
                            </button>
                            <span className="w-8 h-8 flex items-center justify-center text-gray-900 dark:text-white font-medium">
                              {item.quantity}
                            </span>
                            <button 
                              onClick={() => onQuantityChange(item.id, 1)}
                              className="w-8 h-8 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 rounded-r-lg"
                              disabled={(item.stock && item.quantity >= item.stock) || removingItemId === item.id}
                            >
                              <i className="fas fa-plus text-xs"></i>
                            </button>
                          </div>
                          <span className="text-lg font-bold text-gray-900 dark:text-white">
                            Rs {(item.price * item.quantity).toLocaleString('en-PK')}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-4 sm:p-6 sticky top-24">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Order Summary
                </h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
                    <span className="text-gray-600 dark:text-gray-300">Subtotal</span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      Rs {getTotalPrice().toLocaleString('en-PK')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
                    <span className="text-gray-600 dark:text-gray-300">Shipping</span>
                    <span className="font-semibold text-green-600 dark:text-green-400">FREE</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
                    <span className="text-gray-600 dark:text-gray-300">Tax</span>
                    <span className="font-semibold text-gray-900 dark:text-white">Rs 0</span>
                  </div>
                  <div className="pt-4 border-t border-gray-300 dark:border-gray-600">
                    <div className="flex justify-between items-center text-lg font-bold">
                      <span className="text-gray-900 dark:text-white">Total</span>
                      <span className="text-2xl text-amber-600 dark:text-amber-400">
                        Rs {getTotalPrice().toLocaleString('en-PK')}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={onCheckoutClick}
                  className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-xl hover:opacity-90 transition-all shadow-lg hover:shadow-xl hover:scale-105 transform mb-4 flex items-center justify-center"
                >
                  <i className="fas fa-lock mr-2"></i>
                  Proceed to Checkout
                </button>

                <Link 
                  to="/products"
                  className="block w-full text-center py-3 border-2 border-amber-600 text-amber-600 dark:text-amber-400 dark:border-amber-400 rounded-xl font-semibold hover:bg-amber-50 dark:hover:bg-gray-700 transition-all flex items-center justify-center"
                >
                  <i className="fas fa-shopping-bag mr-2"></i>
                  Continue Shopping
                </Link>

                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                    <i className="fas fa-shield-alt mr-2 text-amber-600"></i>
                    Secure Shopping
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center text-xs text-gray-600 dark:text-gray-400">
                      <i className="fas fa-lock text-green-500 mr-2"></i>
                      <span>SSL Secure</span>
                    </div>
                    <div className="flex items-center text-xs text-gray-600 dark:text-gray-400">
                      <i className="fas fa-shipping-fast text-blue-500 mr-2"></i>
                      <span>Fast Delivery</span>
                    </div>
                    <div className="flex items-center text-xs text-gray-600 dark:text-gray-400">
                      <i className="fas fa-undo text-purple-500 mr-2"></i>
                      <span>Easy Returns</span>
                    </div>
                    <div className="flex items-center text-xs text-gray-600 dark:text-gray-400">
                      <i className="fas fa-headset text-amber-500 mr-2"></i>
                      <span>24/7 Support</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <CheckoutModal
        isOpen={showCheckoutModal}
        onClose={onCloseModal}
      />
    </div>
  );
};

export default CartPageUI;