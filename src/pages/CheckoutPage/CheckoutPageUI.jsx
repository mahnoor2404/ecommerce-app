import React from "react";
import { useNavigate } from "react-router-dom";

const CheckoutPageUI = ({
  cart,
  formData,
  loading,
  errors,
  getTotalPrice,
  handleChange,
  handleSubmit,
  handleBackToCart,
  handleContinueShopping
}) => {
  // const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 dark:from-gray-900 dark:via-amber-900 dark:to-gray-900 pt-16 flex items-center justify-center">
        <div className="text-center bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
          <div className="bg-gradient-to-r from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="fas fa-shopping-cart text-3xl text-amber-600 dark:text-amber-400"></i>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Your cart is empty</h2>
          <button
            onClick={handleContinueShopping}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold rounded-full hover:opacity-90 transition-all shadow-lg hover:shadow-xl hover:scale-105 transform"
          >
            <i className="fas fa-store mr-2"></i>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 dark:from-gray-900 dark:via-amber-900 dark:to-gray-900 pt-16 overflow-x-hidden">
      {/* Background shapes */}
      <div className="absolute w-48 h-48 sm:w-64 sm:h-64 bg-amber-300 rounded-full -top-24 -left-24 sm:-top-32 sm:-left-32 opacity-10 animate-float"></div>
      <div className="absolute w-40 h-40 sm:w-56 sm:h-56 bg-orange-300 rounded-full top-1/3 -right-16 sm:-right-20 opacity-10 animate-float delay-200"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Secure <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Checkout</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Complete your purchase with confidence
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Left Column: Shipping & Payment */}
          <div className="lg:col-span-2">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-4 sm:p-6 mb-6">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 flex items-center justify-center mr-3">
                  <i className="fas fa-shipping-fast text-white"></i>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                  Shipping Information
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border ${errors.fullName ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition`}
                      placeholder="Enter your full name"
                    />
                    {errors.fullName && <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border ${errors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition`}
                      placeholder="Enter your email"
                    />
                    {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border ${errors.phone ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition`}
                    placeholder="Enter your phone number"
                  />
                  {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Address *
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows="3"
                    className={`w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border ${errors.address ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition`}
                    placeholder="Enter your full address"
                  />
                  {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border ${errors.city ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition`}
                      placeholder="Enter your city"
                    />
                    {errors.city && <p className="mt-1 text-sm text-red-600">{errors.city}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Postal Code *
                    </label>
                    <input
                      type="text"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border ${errors.postalCode ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition`}
                      placeholder="Enter postal code"
                    />
                    {errors.postalCode && <p className="mt-1 text-sm text-red-600">{errors.postalCode}</p>}
                  </div>
                </div>

                <div className="bg-amber-50/50 dark:bg-amber-900/20 rounded-xl p-4 sm:p-6 mt-6">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 flex items-center justify-center mr-3">
                      <i className="fas fa-credit-card text-white"></i>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                      Payment Method
                    </h3>
                  </div>
                  <div className="space-y-3">
                    <label className="flex items-center p-4 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cod"
                        checked={formData.paymentMethod === "cod"}
                        onChange={handleChange}
                        className="w-5 h-5 text-amber-600"
                      />
                      <div className="ml-3">
                        <span className="font-medium text-gray-900 dark:text-white">Cash on Delivery</span>
                        <p className="text-sm text-gray-500">Pay when you receive your order</p>
                      </div>
                    </label>
                    <label className="flex items-center p-4 border border-gray-300 dark:border-gray-600 rounded-lg cursor-not-allowed opacity-50">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        disabled
                        className="w-5 h-5 text-amber-600"
                      />
                      <div className="ml-3">
                        <span className="font-medium text-gray-900 dark:text-white">Credit/Debit Card</span>
                        <p className="text-sm text-gray-500">Coming soon</p>
                      </div>
                    </label>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-6">
                  <button
                    type="button"
                    onClick={handleBackToCart}
                    className="px-6 py-3 border-2 border-amber-600 text-amber-600 dark:text-amber-400 dark:border-amber-400 rounded-xl font-semibold hover:bg-amber-50 dark:hover:bg-gray-700 transition-all text-center"
                  >
                    <i className="fas fa-arrow-left mr-2"></i>
                    Back to Cart
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-xl hover:opacity-90 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed text-center"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2 mx-auto"></div>
                        Processing Order...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-lock mr-2"></i>
                        Place Order - Rs {getTotalPrice().toLocaleString('en-PK')}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* Security Assurance */}
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-4 sm:p-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                <i className="fas fa-shield-alt text-green-500 mr-2"></i>
                Secure Shopping Guarantee
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-2">
                    <i className="fas fa-lock text-green-600"></i>
                  </div>
                  <p className="text-xs font-medium">SSL Secure</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mx-auto mb-2">
                    <i className="fas fa-shipping-fast text-blue-600"></i>
                  </div>
                  <p className="text-xs font-medium">Fast Delivery</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mx-auto mb-2">
                    <i className="fas fa-undo text-purple-600"></i>
                  </div>
                  <p className="text-xs font-medium">Easy Returns</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mx-auto mb-2">
                    <i className="fas fa-headset text-amber-600"></i>
                  </div>
                  <p className="text-xs font-medium">24/7 Support</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-4 sm:p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                Order Summary
              </h2>
              
              <div className="space-y-4 mb-6">
                <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center border-b border-gray-200 dark:border-gray-700 pb-3">
                      <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={item.image || "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&q=80"}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="ml-3 flex-grow">
                        <p className="text-sm font-medium text-gray-900 dark:text-white line-clamp-1">
                          {item.name}
                        </p>
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-xs text-gray-500">
                            Qty: {item.quantity} × Rs {item.price.toLocaleString('en-PK')}
                          </span>
                          <span className="text-sm font-semibold text-amber-600">
                            Rs {(item.price * item.quantity).toLocaleString('en-PK')}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 pt-4 border-t border-gray-300 dark:border-gray-600">
                  <div className="flex justify-between text-gray-600 dark:text-gray-300">
                    <span>Subtotal</span>
                    <span className="font-medium">Rs {getTotalPrice().toLocaleString('en-PK')}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 dark:text-gray-300">
                    <span>Shipping</span>
                    <span className="font-medium text-green-600 dark:text-green-400">FREE</span>
                  </div>
                  <div className="flex justify-between text-gray-600 dark:text-gray-300">
                    <span>Tax</span>
                    <span className="font-medium">Rs 0</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-gray-900 dark:text-white pt-4 border-t border-gray-300 dark:border-gray-600">
                    <span>Total</span>
                    <span className="text-2xl text-amber-600 dark:text-amber-400">
                      Rs {getTotalPrice().toLocaleString('en-PK')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-amber-50/50 dark:bg-amber-900/20 rounded-xl p-4">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                    <i className="fas fa-gift text-amber-600 mr-2"></i>
                    Order Benefits
                  </h4>
                  <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                    <li className="flex items-center">
                      <i className="fas fa-check text-green-500 mr-2 text-xs"></i>
                      Free shipping on all orders
                    </li>
                    <li className="flex items-center">
                      <i className="fas fa-check text-green-500 mr-2 text-xs"></i>
                      30-day return policy
                    </li>
                    <li className="flex items-center">
                      <i className="fas fa-check text-green-500 mr-2 text-xs"></i>
                      Order tracking updates
                    </li>
                  </ul>
                </div>

                <div className="text-center text-xs text-gray-500 dark:text-gray-400">
                  <p className="flex items-center justify-center">
                    <i className="fas fa-lock mr-2"></i>
                    Your payment information is secure and encrypted
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPageUI;