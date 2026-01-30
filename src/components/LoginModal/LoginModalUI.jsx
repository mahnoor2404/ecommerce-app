import React, { useState } from "react";

const LoginModalUI = ({ isOpen, onClose, isLogin, setIsLogin, loading, handleLogin, handleSignup, product }) => {
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "", password: "", confirmPassword: ""
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (isLogin) handleLogin(formData);
    else handleSignup(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {isLogin ? "Login to Continue" : "Create Account"}
        </h2>
        {product && <p className="text-gray-600 mb-4">{isLogin ? "Login to add" : "Sign up to add"} <strong>{product.name}</strong> to your cart</p>}

        <form onSubmit={onSubmit} className="space-y-3">
          {!isLogin && (
            <div className="grid grid-cols-2 gap-2">
              <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} className="border p-2 rounded w-full" />
              <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} className="border p-2 rounded w-full" />
            </div>
          )}

          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} className="border p-2 rounded w-full" />
          <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} className="border p-2 rounded w-full" />
          {!isLogin && <input type="password" name="confirmPassword" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange} className="border p-2 rounded w-full" />}

          <button type="submit" disabled={loading} className={`w-full py-2 rounded text-white ${loading ? "bg-gray-400" : "bg-purple-600 hover:bg-purple-700"}`}>
            {loading ? (isLogin ? "Logging in..." : "Creating Account...") : (isLogin ? "Login" : "Sign Up")}
          </button>
        </form>

        <p className="text-center mt-2">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button onClick={() => setIsLogin(!isLogin)} className="text-purple-600 hover:text-purple-700">
            {isLogin ? "Sign up" : "Login"} here
          </button>
        </p>

        <button onClick={onClose} className="absolute top-2 right-2 text-gray-600 hover:text-gray-800">X</button>
      </div>
    </div>
  );
};

export default LoginModalUI;
