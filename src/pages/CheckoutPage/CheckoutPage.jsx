import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";
import CheckoutPageUI from "./CheckoutPageUI";

const CheckoutPage = () => {
  const { cart, getTotalPrice, placeOrder, clearCart } = useCart();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    fullName: currentUser?.displayName || "",
    email: currentUser?.email || "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    paymentMethod: "cod"
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!currentUser) {
      toast.error("Please login to checkout");
      navigate("/signin");
      return;
    }
    if (cart.length === 0) {
      toast.error("Your cart is empty");
      navigate("/cart");
    }
  }, [currentUser, cart, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.address.trim()) newErrors.address = "Address is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.postalCode.trim()) newErrors.postalCode = "Postal code is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    const shippingInfo = { ...formData, orderDate: new Date().toISOString() };
    const success = await placeOrder(shippingInfo);
    setLoading(false);

    if (success) {
      toast.success("Order placed successfully! Thank you for your purchase.", {
        id: 'order-success',
        duration: 5000,
      });
      navigate("/");
    } else {
      toast.error("Failed to place order. Please try again.");
    }
  };

  const handleBackToCart = () => {
    navigate("/cart");
  };

  const handleContinueShopping = () => {
    navigate("/products");
  };

  // Props for UI component
  const uiProps = {
    cart,
    formData,
    loading,
    errors,
    getTotalPrice,
    handleChange,
    handleSubmit,
    handleBackToCart,
    handleContinueShopping
  };

  return <CheckoutPageUI {...uiProps} />;
};

export default CheckoutPage;