import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Load cart from localStorage on initialization
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('rocket_cart');
      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);
        setCartItems(parsedCart);
      }
    } catch (error) {
      console.error('Error loading cart from localStorage:', error);
      localStorage.removeItem('rocket_cart');
    }
  }, []);

  // Save cart to localStorage whenever cartItems changes
  useEffect(() => {
    try {
      localStorage.setItem('rocket_cart', JSON.stringify(cartItems));
    } catch (error) {
      console.error('Error saving cart to localStorage:', error);
    }
  }, [cartItems]);

  const addToCart = (product, quantity = 1) => {
    try {
      // Validate inputs
      if (!product || !product.id) {
        toast.error('Invalid product');
        return false;
      }

      if (quantity <= 0) {
        toast.error('Invalid quantity');
        return false;
      }

      if (!product.is_active) {
        toast.error(`${product.name} is no longer available`);
        return false;
      }

      if (product.stock_quantity <= 0) {
        toast.error(`${product.name} is out of stock`);
        return false;
      }

      const existingItem = cartItems.find(item => item.product_id === product.id);
      let newQuantity = quantity;

      if (existingItem) {
        newQuantity = existingItem.quantity + quantity;
      }

      // Check stock availability
      if (newQuantity > product.stock_quantity) {
        toast.warning(`Only ${product.stock_quantity} items available for ${product.name}`);
        return false;
      }

      // Check max per order limit
      if (newQuantity > product.max_per_order) {
        toast.warning(`Maximum ${product.max_per_order} items allowed for ${product.name}`);
        return false;
      }

      if (existingItem) {
        // Update existing item
        setCartItems(cartItems.map(item =>
          item.product_id === product.id
            ? { ...item, quantity: newQuantity }
            : item
        ));
      } else {
        // Add new item
        const newItem = {
          product_id: product.id,
          product: {
            id: product.id,
            name: product.name,
            description: product.description,
            price: product.price,
            stock_quantity: product.stock_quantity,
            max_per_order: product.max_per_order,
            category: product.category,
            image_url: product.image_url,
            is_active: product.is_active
          },
          quantity: newQuantity
        };
        setCartItems([...cartItems, newItem]);
      }

      toast.success(`${product.name} added to cart`);
      return true;
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast.error('Failed to add item to cart');
      return false;
    }
  };

  const updateQuantity = (productId, newQuantity) => {
    try {
      if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
      }

      const item = cartItems.find(item => item.product_id === productId);
      if (!item) return;

      // Check stock availability
      if (newQuantity > item.product.stock_quantity) {
        toast.warning(`Only ${item.product.stock_quantity} items available for ${item.product.name}`);
        return;
      }

      // Check max per order limit
      if (newQuantity > item.product.max_per_order) {
        toast.warning(`Maximum ${item.product.max_per_order} items allowed for ${item.product.name}`);
        return;
      }

      setCartItems(cartItems.map(item =>
        item.product_id === productId
          ? { ...item, quantity: newQuantity }
          : item
      ));
    } catch (error) {
      console.error('Error updating quantity:', error);
      toast.error('Failed to update quantity');
    }
  };

  const removeFromCart = (productId) => {
    try {
      setCartItems(cartItems.filter(item => item.product_id !== productId));
      toast.success('Item removed from cart');
    } catch (error) {
      console.error('Error removing from cart:', error);
      toast.error('Failed to remove item');
    }
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('rocket_cart');
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => {
      return total + (item.product.price * item.quantity);
    }, 0);
  };

  const getCartItemCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  const isInCart = (productId) => {
    return cartItems.some(item => item.product_id === productId);
  };

  const getCartItemQuantity = (productId) => {
    const item = cartItems.find(item => item.product_id === productId);
    return item ? item.quantity : 0;
  };

  // Convert cart items to order format
  const getOrderItems = () => {
    return cartItems.map(item => ({
      product_id: item.product_id,
      quantity: item.quantity
    }));
  };

  const value = {
    cartItems,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getCartTotal,
    getCartItemCount,
    isInCart,
    getCartItemQuantity,
    getOrderItems
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};