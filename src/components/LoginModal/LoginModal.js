import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

const LoginModal = ({ isOpen, onClose, product }) => {
  const { login, signup } = useAuth();
  const { addToCart } = useCart();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm();

  if (!isOpen) return null;

  const onLogin = async (data) => {
    setLoading(true);
    try {
      await login(data.email, data.password);
      if (product) {
        const success = await addToCart(product, 1);
        if (success) toast.success(`Added ${product.name} to cart!`);
      }
      onClose();
    } catch {
      toast.error("Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const onSignup = async (data) => {
    if (data.password !== data.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }
    setLoading(true);
    try {
      const fullName = `${data.firstName} ${data.lastName}`;
      await signup(data.email, data.password, fullName);
      if (product) {
        const success = await addToCart(product, 1);
        if (success) toast.success(`Added ${product.name} to cart!`);
      }
      onClose();
    } catch {
      toast.error("Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
        <div className="p-6 border-b flex flex-col">
          <h2 className="text-2xl font-bold text-gray-800">
            {isLogin ? "Login to Continue" : "Create Account"}
          </h2>
          {product && <p className="text-gray-600 mt-2">{isLogin ? "Login to add" : "Sign up to add"} <span className="font-semibold">{product.name}</span> to your cart</p>}
        </div>

        <div className="p-6">
          {isLogin ? (
            <form onSubmit={handleSubmit(onLogin)} className="space-y-4">
              <input
                type="email"
                {...register("email", { required: "Email required" })}
                placeholder="Email"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-300"
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}

              <input
                type="password"
                {...register("password", { required: "Password required" })}
                placeholder="Password"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-300"
              />
              {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}

              <button type="submit" disabled={loading} className={`w-full py-3 rounded-lg font-semibold ${loading ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-purple-600 text-white hover:bg-purple-700'}`}>
                {loading ? "Logging in..." : "Login"}
              </button>
              <p className="text-center mt-2">
                Don't have an account? <button type="button" onClick={() => setIsLogin(false)} className="text-purple-600 hover:text-purple-700">Sign up here</button>
              </p>
            </form>
          ) : (
            <form onSubmit={handleSubmit(onSignup)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" {...register("firstName", { required: "First name required" })} placeholder="First Name" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-300" />
                <input type="text" {...register("lastName", { required: "Last name required" })} placeholder="Last Name" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-300" />
              </div>
              <input type="email" {...register("email", { required: "Email required" })} placeholder="Email" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-300" />
              <input type="password" {...register("password", { required: "Password required" })} placeholder="Password" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-300" />
              <input type="password" {...register("confirmPassword", { required: "Confirm password required" })} placeholder="Confirm Password" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-300" />

              <button type="submit" disabled={loading} className={`w-full py-3 rounded-lg font-semibold ${loading ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-purple-600 text-white hover:bg-purple-700'}`}>
                {loading ? "Creating account..." : "Create Account"}
              </button>
              <p className="text-center mt-2">
                Already have an account? <button type="button" onClick={() => setIsLogin(true)} className="text-purple-600 hover:text-purple-700">Login here</button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
