import React, { createContext, useState, useContext, useEffect } from 'react';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  // Load cart from localStorage or Firebase
  useEffect(() => {
    const loadCart = async () => {
      setLoading(true);
      try {
        if (currentUser) {
          // Load from Firebase for logged-in users
          const cartRef = doc(db, 'carts', currentUser.uid);
          const cartSnap = await getDoc(cartRef);
          if (cartSnap.exists()) {
            setCart(cartSnap.data().items || []);
          }
        } else {
          // Load from localStorage for guest users
          const savedCart = localStorage.getItem('cart');
          if (savedCart) {
            setCart(JSON.parse(savedCart));
          }
        }
      } catch (error) {
        console.error('Error loading cart:', error);
      } finally {
        setLoading(false);
      }
    };

    loadCart();
  }, [currentUser]);

  // Save cart to localStorage or Firebase
  useEffect(() => {
    if (!loading && cart !== null) {
      const saveCart = async () => {
        try {
          if (currentUser) {
            // Save to Firebase for logged-in users
            const cartRef = doc(db, 'carts', currentUser.uid);
            await setDoc(cartRef, { 
              items: cart, 
              updatedAt: new Date() 
            });
          } else {
            // Save to localStorage for guest users
            localStorage.setItem('cart', JSON.stringify(cart));
          }
        } catch (error) {
          console.error('Error saving cart:', error);
        }
      };
      saveCart();
    }
  }, [cart, currentUser, loading]);

  const addToCart = async (product, quantity = 1) => {
    try {
      setCart(prevCart => {
        const existingItem = prevCart.find(item => item.id === product.id);
        
        if (existingItem) {
          // Update quantity if item exists
          const newQuantity = existingItem.quantity + quantity;
          
          // Check stock if available
          if (product.stock && newQuantity > product.stock) {
            // Return unchanged cart - let the UI handle the notification
            return prevCart;
          }
          
          return prevCart.map(item =>
            item.id === product.id
              ? { ...item, quantity: newQuantity }
              : item
          );
        } else {
          // Add new item to cart
          const newItem = {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            category: product.category,
            stock: product.stock || 10,
            quantity: quantity
          };
          
          return [...prevCart, newItem];
        }
      });
      return true;
    } catch (error) {
      console.error('Error adding to cart:', error);
      return false;
    }
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => {
      return prevCart.filter(item => item.id !== productId);
    });
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }
    
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    if (!currentUser) {
      localStorage.removeItem('cart');
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const placeOrder = async (shippingInfo) => {
    if (!currentUser || cart.length === 0) {
      return false;
    }

    try {
      const orderRef = doc(db, 'orders', `${currentUser.uid}_${Date.now()}`);
      const orderData = {
        customerId: currentUser.uid,
        customerEmail: shippingInfo.email || currentUser.email,
        customerName: shippingInfo.fullName,
        customerPhone: shippingInfo.phone,
        customerAddress: shippingInfo.address,
        customerCity: shippingInfo.city,
        customerPostalCode: shippingInfo.postalCode,
        paymentMethod: shippingInfo.paymentMethod || 'cod',
        items: cart.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          image: item.image,
          quantity: item.quantity
        })),
        totalAmount: getTotalPrice(),
        status: 'pending',
        orderDate: new Date().toISOString(),
        createdAt: new Date()
      };

      await setDoc(orderRef, orderData);
      clearCart();
      return true;
    } catch (error) {
      console.error('Error placing order:', error);
      return false;
    }
  };

  return (
    <CartContext.Provider value={{
      cart,
      loading,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getTotalPrice,
      getTotalItems,
      placeOrder
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};