import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Minus, Trash2, ShoppingCart, Gift, Truck } from 'lucide-react';
import { toast } from 'react-toastify';
import { useCart } from './CartContext';
import { useCallback } from 'react';

const OrderForm = () => {
  const [products, setProducts] = useState([]);
  const [customer, setCustomer] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    address: ''
  });
  const [orderTotals, setOrderTotals] = useState({
    subtotal: 0,
    delivery_fee: 0,
    discount_amount: 0,
    total_amount: 0,
    discount_applied: false,
    free_delivery: false
  });
  const [pricingRules, setPricingRules] = useState({
    free_delivery_threshold: 50,
    discount_threshold: 100,
    discount_amount: 10,
    standard_delivery_fee: 5.99
  });
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

const { cartItems, updateQuantity, removeFromCart, clearCart, getOrderItems, addToCart } = useCart();

  useEffect(() => {
    fetchProducts();
    fetchPricingRules();
  }, []);

  useEffect(() => {
    if (cartItems.length > 0) {
      calculateOrderTotals();
    } else {
      setOrderTotals({
        subtotal: 0,
        delivery_fee: 0,
        discount_amount: 0,
        total_amount: 0,
        discount_applied: false,
        free_delivery: false
      });
    }
  }, [cartItems]);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('/api/products');
      setProducts(response.data.filter(p => p.stock_quantity > 0));
    } catch (error) {
      toast.error('Failed to fetch products');
    }
  };

  const fetchPricingRules = async () => {
    try {
      const response = await axios.get('/api/orders/pricing-rules');
      setPricingRules(response.data);
    } catch (error) {
      console.error('Failed to fetch pricing rules');
    }
  };

const calculateOrderTotals = useCallback(async () => {
  try {
    const orderItems = getOrderItems();
    
    if (!orderItems.length) {
      setOrderTotals({
        subtotal: 0,
        delivery_fee: 0,
        discount_amount: 0,
        total_amount: 0,
        discount_applied: false,
        free_delivery: false
      });
      return;
    }

    const response = await axios.post('/api/orders/calculate', { order_items: orderItems });
    setOrderTotals(response.data);
  } catch (error) {
    console.error('Failed to calculate order totals');
    toast.error('Failed to calculate totals');
    
    // Fallback calculation
    const subtotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const freeDelivery = subtotal >= pricingRules.free_delivery_threshold;
    const discountApplied = subtotal >= pricingRules.discount_threshold;
    
    setOrderTotals({
      subtotal,
      delivery_fee: freeDelivery ? 0 : pricingRules.standard_delivery_fee,
      discount_amount: discountApplied ? pricingRules.discount_amount : 0,
      total_amount: subtotal + 
                   (freeDelivery ? 0 : pricingRules.standard_delivery_fee) - 
                   (discountApplied ? pricingRules.discount_amount : 0),
      discount_applied: discountApplied,
      free_delivery: freeDelivery
    });
  }
}, [cartItems, getOrderItems, pricingRules, setOrderTotals]);

// Single useEffect for cart changes
useEffect(() => {
  if (cartItems.length > 0) {
    calculateOrderTotals();
  } else {
    setOrderTotals({
      subtotal: 0,
      delivery_fee: 0,
      discount_amount: 0,
      total_amount: 0,
      discount_applied: false,
      free_delivery: false
    });
  }
}, [cartItems, calculateOrderTotals]);
const addToOrder = (product) => {
  const existingItem = cartItems.find(item => item.product_id === product.id);
  
  if (existingItem) {
    if (existingItem.quantity < product.max_per_order && existingItem.quantity < product.stock_quantity) {
      updateQuantity(product.id, existingItem.quantity + 1);
    } else {
      toast.warning(`Maximum ${product.max_per_order} items allowed for ${product.name}`);
    }
  } else {
    addToCart(product, 1); // ✅ Now using the destructured function
  }
};

  const handleQuantityUpdate = (productId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(productId);
      return;
    }
    updateQuantity(productId, newQuantity);
  };

  const validatePhoneNumber = (phone) => {
    // Remove any spaces or dashes
    const cleanPhone = phone.replace(/[\s-]/g, '');
    // Check if it's exactly 10 digits (NZ mobile numbers)
    return /^\d{9,11}$/.test(cleanPhone);
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value;
    // Only allow digits, spaces, and dashes
    const filteredValue = value.replace(/[^\d\s-]/g, '');
    setCustomer({...customer, phone: filteredValue});
  };

  const validateOrder = async () => {
    try {
      const response = await axios.post('/api/orders/validate', {
        order_items: getOrderItems()
      });
      return response.data.valid;
    } catch (error) {
      if (error.response?.data?.errors) {
        error.response.data.errors.forEach(err => toast.error(err));
      } else {
        toast.error('Failed to validate order');
      }
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (cartItems.length === 0) {
      toast.error('Please add at least one item to your order');
      return;
    }
    
    if (!customer.first_name || !customer.last_name || !customer.email || !customer.phone) {
      toast.error('Please fill in all required customer information');
      return;
    }

    if (!validatePhoneNumber(customer.phone)) {
      toast.error('Please enter a valid 10-digit phone number');
      return;
    }
    
    setLoading(true);
    
    try {
      const isValid = await validateOrder();
      if (!isValid) {
        setLoading(false);
        return;
      }
      
      const orderData = {
        customer: {
          ...customer,
          phone: `+64${customer.phone.replace(/[\s-]/g, '')}` // Format with +64 prefix
        },
        order_items: getOrderItems(),
        notes: notes
      };
      
      const response = await axios.post('/api/orders', orderData);
      
      toast.success(`Order ${response.data.order_number} created successfully!`);
      
      // Reset form and clear cart
      clearCart();
      setCustomer({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        address: ''
      });
      setNotes('');
      
      // Refresh products to update stock
      fetchProducts();
      
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to create order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Create Order</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Selection */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4">Select Products</h3>
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {products.map(product => (
              <div key={product.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium">{product.name}</h4>
                  <p className="text-sm text-gray-600">${product.price}</p>
                  <p className="text-xs text-gray-500">Stock: {product.stock_quantity}</p>
                </div>
                <button
                  onClick={() => addToOrder(product)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
        
        {/* Order Summary */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4">Order Summary</h3>
          
          {cartItems.length === 0 ? (
            <div className="text-center py-8">
              <ShoppingCart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No items in order</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map(item => (
                <div key={item.product_id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium">{item.product.name}</h4>
                    <p className="text-sm text-gray-600">${item.product.price} each</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleQuantityUpdate(item.product_id, item.quantity - 1)}
                      className="p-1 bg-gray-200 rounded-md hover:bg-gray-300"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => handleQuantityUpdate(item.product_id, item.quantity + 1)}
                      className="p-1 bg-gray-200 rounded-md hover:bg-gray-300"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => removeFromCart(item.product_id)}
                      className="p-1 bg-red-200 text-red-600 rounded-md hover:bg-red-300"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="ml-4 text-right">
                    <p className="font-medium">${(item.product.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
              
              <div className="pt-4 border-t border-gray-200">
                <div className="flex justify-between mb-2">
                  <span>Subtotal:</span>
                  <span>${orderTotals.subtotal.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between mb-2">
                  <span className="flex items-center">
                    <Truck className="w-4 h-4 mr-1" />
                    Delivery Fee:
                    {orderTotals.free_delivery && (
                      <span className="ml-2 text-green-600 text-sm">(FREE)</span>
                    )}
                  </span>
                  <span className={orderTotals.free_delivery ? 'line-through text-gray-400' : ''}>
                    ${orderTotals.delivery_fee.toFixed(2)}
                  </span>
                </div>
                
                {orderTotals.discount_applied && (
                  <div className="flex justify-between mb-2 text-green-600">
                    <span className="flex items-center">
                      <Gift className="w-4 h-4 mr-1" />
                      Discount:
                    </span>
                    <span>-${orderTotals.discount_amount.toFixed(2)}</span>
                  </div>
                )}
                
                <div className="flex justify-between font-bold text-lg pt-2 border-t border-gray-200">
                  <span>Total:</span>
                  <span>${orderTotals.total_amount.toFixed(2)}</span>
                </div>
                
                {/* Promotional Messages */}
                {orderTotals.subtotal > 0 && (
                  <div className="mt-4 text-sm">
                    {!orderTotals.free_delivery && orderTotals.subtotal < pricingRules.free_delivery_threshold && (
                      <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
                        <p className="text-blue-700">
                          Add ${(pricingRules.free_delivery_threshold - orderTotals.subtotal).toFixed(2)} more for free delivery!
                        </p>
                      </div>
                    )}
                    
                    {!orderTotals.discount_applied && orderTotals.subtotal < pricingRules.discount_threshold && (
                      <div className="bg-green-50 border border-green-200 rounded-md p-3 mt-2">
                        <p className="text-green-700">
                          Add ${(pricingRules.discount_threshold - orderTotals.subtotal).toFixed(2)} more for ${pricingRules.discount_amount} discount!
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Customer Information Form */}
      <form onSubmit={handleSubmit} className="mt-8 bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold mb-4">Customer Information</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
            <input
              type="text"
              required
              value={customer.first_name}
              onChange={(e) => setCustomer({...customer, first_name: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
            <input
              type="text"
              required
              value={customer.last_name}
              onChange={(e) => setCustomer({...customer, last_name: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
            <input
              type="email"
              required
              value={customer.email}
              onChange={(e) => setCustomer({...customer, email: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-500 sm:text-sm">+64</span>
              </div>
              <input
                type="tel"
                required
                value={customer.phone}
                onChange={handlePhoneChange}
                placeholder="1234567890"
                maxLength="11"
                className="w-full pl-12 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">Enter 9 to 11 -digit phone number (without +64)</p>
          </div>
        </div>
        
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
          <textarea
            value={customer.address}
            onChange={(e) => setCustomer({...customer, address: e.target.value})}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Any special instructions or notes..."
          />
        </div>
        
        <button
          type="submit"
          disabled={loading || cartItems.length === 0}
          className={`w-full py-3 px-4 rounded-md font-medium transition-colors ${
            loading || cartItems.length === 0
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
          }`}
        >
          {loading ? 'Creating Order...' : 'Create Order'}
        </button>
      </form>
    </div>
  );
};

export default OrderForm;