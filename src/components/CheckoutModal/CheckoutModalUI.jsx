import React from "react";

const CheckoutModalUI = ({
  isOpen, onClose, isLogin, setIsLogin, loading,
  loginData, handleLoginChange, handleLogin,
  shippingData, handleShippingChange, errors, handlePlaceOrder,
  cart, getTotalPrice
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">
            {isLogin ? "Login to Checkout" : "Shipping Information"}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 font-bold text-xl">×</button>
        </div>

        {/* Form */}
        <div className="p-6 space-y-4">
          {isLogin ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="email"
                name="email"
                value={loginData.email}
                onChange={handleLoginChange}
                placeholder="Email"
                className="w-full p-3 border rounded-lg"
              />
              <input
                type="password"
                name="password"
                value={loginData.password}
                onChange={handleLoginChange}
                placeholder="Password"
                className="w-full p-3 border rounded-lg"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition"
              >
                {loading ? "Logging in..." : "Login"}
              </button>
              <button
                type="button"
                onClick={() => setIsLogin(false)}
                className="w-full text-purple-600 hover:text-purple-800 font-semibold"
              >
                Switch to Shipping
              </button>
            </form>
          ) : (
            <form onSubmit={handlePlaceOrder} className="space-y-4">
              <input
                type="text"
                name="fullName"
                value={shippingData.fullName}
                onChange={handleShippingChange}
                placeholder="Full Name"
                className="w-full p-3 border rounded-lg"
              />
              {errors.fullName && <p className="text-red-500 text-sm">{errors.fullName}</p>}

              <input
                type="text"
                name="phone"
                value={shippingData.phone}
                onChange={handleShippingChange}
                placeholder="Phone Number"
                className="w-full p-3 border rounded-lg"
              />
              {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}

              <input
                type="text"
                name="address"
                value={shippingData.address}
                onChange={handleShippingChange}
                placeholder="Address"
                className="w-full p-3 border rounded-lg"
              />
              {errors.address && <p className="text-red-500 text-sm">{errors.address}</p>}

              <input
                type="text"
                name="city"
                value={shippingData.city}
                onChange={handleShippingChange}
                placeholder="City"
                className="w-full p-3 border rounded-lg"
              />
              {errors.city && <p className="text-red-500 text-sm">{errors.city}</p>}

              <input
                type="text"
                name="postalCode"
                value={shippingData.postalCode}
                onChange={handleShippingChange}
                placeholder="Postal Code"
                className="w-full p-3 border rounded-lg"
              />
              {errors.postalCode && <p className="text-red-500 text-sm">{errors.postalCode}</p>}

              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
              >
                {loading ? "Processing..." : `Place Order - Rs ${getTotalPrice().toLocaleString('en-PK')}`}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckoutModalUI;
