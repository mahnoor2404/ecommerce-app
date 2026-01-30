// C:\Ecommerce-app\ecommerce-app\src\pages\CartPage\CartPage.jsx
import React, { useState } from "react";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import toast from 'react-hot-toast';
import CartPageUI from "./CartPageUI";

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, getTotalPrice, clearCart, loading } = useCart();
  const { currentUser } = useAuth();
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [removingItemId, setRemovingItemId] = useState(null);

  const handleQuantityChange = (productId, change) => {
    const item = cart.find(item => item.id === productId);
    if (item) {
      const newQuantity = item.quantity + change;
      if (newQuantity > 0) {
        // Check if stock is available before increasing quantity
        if (change > 0 && item.stock && newQuantity > item.stock) {
          toast.error(`Only ${item.stock} items available in stock.`);
          return;
        }
        updateQuantity(productId, newQuantity);
      } else {
        // Remove item when quantity becomes 0
        handleRemoveItem(productId);
      }
    }
  };

  const handleRemoveItem = async (productId) => {
    // Prevent duplicate removal
    if (removingItemId === productId) return;
    
    setRemovingItemId(productId);
    
    const item = cart.find(item => item.id === productId);
    if (item) {
      removeFromCart(productId);
      // Show only one notification with a unique ID
      toast.success(`Removed ${item.name} from cart`, {
        id: `remove-${productId}`,
        duration: 2000,
      });
    }
    
    // Reset after a short delay
    setTimeout(() => setRemovingItemId(null), 1000);
  };

  const handleClearCart = () => {
    if (cart.length === 0) return;
    
    const confirmClear = window.confirm("Are you sure you want to clear your cart?");
    if (confirmClear) {
      clearCart();
      toast.success('Cart cleared successfully', {
        id: 'clear-cart',
        duration: 2000,
      });
    }
  };

  const handleCheckoutClick = () => {
    if (!currentUser) {
      toast.error('Please sign in to checkout', {
        id: 'auth-checkout',
        duration: 3000,
      });
      setShowCheckoutModal(true);
    } else if (cart.length === 0) {
      toast.error('Your cart is empty', {
        id: 'empty-cart',
        duration: 3000,
      });
    } else {
      setShowCheckoutModal(true);
    }
  };

  // Props to pass to UI component
  const uiProps = {
    cart,
    loading,
    getTotalPrice,
    removingItemId,
    showCheckoutModal,
    onQuantityChange: handleQuantityChange,
    onRemoveItem: handleRemoveItem,
    onClearCart: handleClearCart,
    onCheckoutClick: handleCheckoutClick,
    onCloseModal: () => setShowCheckoutModal(false)
  };

  return <CartPageUI {...uiProps} />;
};

export default CartPage;