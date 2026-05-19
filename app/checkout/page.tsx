'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '../context/CartContext';
import CheckoutForm from '../components/CheckoutForm';
import { CheckoutFormData } from '../components/CheckoutForm';

export default function CheckoutPage() {
  const { cart, totalPrice, clearCart } = useCart();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [animatedTotal, setAnimatedTotal] = useState(0);
  const [mounted, setMounted] = useState(false);

  const shippingFee = totalPrice > 2000 ? 0 : 150;
  const grandTotal = totalPrice + shippingFee;

  useEffect(() => {
    setMounted(true);
  }, []);

  // Counting animation for total price
  useEffect(() => {
    if (mounted && grandTotal > 0) {
      let start = 0;
      const end = grandTotal;
      const duration = 800;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setAnimatedTotal(end);
          clearInterval(timer);
        } else {
          setAnimatedTotal(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [grandTotal, mounted]);

  const handleSubmit = async (formData: CheckoutFormData) => {
    setIsSubmitting(true);
    
    // Simulate order processing
    setTimeout(() => {
      const order = {
        id: 'ORD' + Date.now(),
        date: new Date().toISOString(),
        items: cart,
        total: grandTotal,
        customer: formData,
        status: 'pending'
      };
      
      const orders = JSON.parse(localStorage.getItem('orders') || '[]');
      orders.push(order);
      localStorage.setItem('orders', JSON.stringify(orders));
      
      clearCart();
      setIsSubmitting(false);
      setOrderPlaced(true);
      
      setTimeout(() => {
        router.push(`/order-confirmation?id=${order.id}`);
      }, 3000);
    }, 2000);
  };

  if (!mounted) {
    return null;
  }

  // Empty cart check
  if (cart.length === 0 && !orderPlaced) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center animate-fade-in">
        <div className="text-7xl mb-4 animate-bounce">🛒</div>
        <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
        <p className="text-gray-500 mb-6">Please add items to your cart before checkout</p>
        <Link 
          href="/medicines" 
          className="bg-green-600 text-white px-6 py-3 rounded-full hover:bg-green-700 transition transform hover:scale-105 inline-block"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center animate-fade-in">
        <div className="text-7xl mb-4 animate-bounce">✅</div>
        <h1 className="text-2xl font-bold text-green-600 mb-2">Order Placed Successfully!</h1>
        <p className="text-gray-500 mb-4">Thank you for shopping with Ibraheem Medical Store</p>
        <p className="text-gray-500 mb-6">Redirecting to order details...</p>
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in">
      <h1 className="text-2xl md:text-3xl font-bold mb-8 border-l-4 border-green-600 pl-3">
        Checkout 📝
      </h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Side - Form */}
        <div className="flex-1">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-300">
            <CheckoutForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
          </div>
        </div>

        {/* Right Side - Order Summary */}
        <div className="lg:w-96">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md sticky top-24 hover:shadow-lg transition-all duration-300">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            
            {/* Order Items */}
            <div className="max-h-64 overflow-y-auto mb-4 space-y-3">
              {cart.map((item, index) => (
                <div 
                  key={item.product.id} 
                  className="flex justify-between text-sm animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <span>
                    {item.product.name} 
                    <span className="text-gray-500"> x{item.quantity}</span>
                  </span>
                  <span className="font-semibold">PKR {item.product.price * item.quantity}</span>
                </div>
              ))}
            </div>
            
            <div className="border-t pt-3 space-y-2">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>PKR {totalPrice}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{shippingFee === 0 ? 'Free' : `PKR ${shippingFee}`}</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-2 border-t">
                <span>Total</span>
                <span className="text-green-600 text-xl font-bold">
                  PKR {animatedTotal.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Animated Progress Bar */}
            <div className="mt-4">
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
                <div 
                  className="bg-green-600 h-1.5 rounded-full transition-all duration-1000"
                  style={{ width: `${(animatedTotal / (grandTotal + 1)) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="mt-6 pt-4 border-t">
              <div className="flex items-center justify-center gap-4 text-xs text-gray-500">
                <div className="flex items-center gap-1">
                  <span>🔒</span>
                  <span>Secure Payment</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>✅</span>
                  <span>COD Available</span>
                </div>
              </div>
              
              <div className="flex justify-center gap-3 mt-3">
                <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded">Visa</span>
                <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded">MasterCard</span>
                <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded">COD</span>
                <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded">EasyPaisa</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}