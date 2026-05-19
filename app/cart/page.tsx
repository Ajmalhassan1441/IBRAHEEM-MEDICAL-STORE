'use client';

import Link from 'next/link';
import { useCart } from '../context/CartContext';
import { useState, useEffect } from 'react';
import CartSummary from '../components/CartSummary';

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, clearCart, totalItems, totalPrice } = useCart();
  const [discount, setDiscount] = useState(0);
  const [mounted, setMounted] = useState(false);
  
  // Counting animation for total price
  const [animatedTotal, setAnimatedTotal] = useState(0);
  
  const shippingFee = totalPrice > 2000 ? 0 : 150;
  const grandTotal = totalPrice - discount + shippingFee;

  useEffect(() => {
    setMounted(true);
  }, []);

  // Counting animation effect
  useEffect(() => {
    if (mounted) {
      let start = 0;
      const end = grandTotal;
      const duration = 1000;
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

  const handleApplyPromo = (code: string) => {
    if (code === 'SAVE10') {
      setDiscount(totalPrice * 0.1);
      alert('10% discount applied!');
    } else if (code === 'SAVE20') {
      setDiscount(totalPrice * 0.2);
      alert('20% discount applied!');
    } else {
      alert('Invalid promo code');
    }
  };

  if (!mounted) {
    return null;
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 animate-fade-in">
        <div className="text-7xl mb-4 animate-bounce">🛒</div>
        <h1 className="text-2xl font-bold mb-2">Your Cart is Empty</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          Looks like you haven't added any items to your cart yet.
        </p>
        <Link
          href="/medicines"
          className="bg-green-600 text-white px-6 py-3 rounded-full hover:bg-green-700 transition transform hover:scale-105"
        >
          Continue Shopping 🛍️
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in">
      <h1 className="text-2xl md:text-3xl font-bold mb-8 border-l-4 border-green-600 pl-3">
        Your Cart 🛒
      </h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items - Left Side */}
        <div className="flex-1">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden">
            {/* Header */}
            <div className="hidden md:grid grid-cols-12 gap-4 p-4 bg-gray-100 dark:bg-gray-700 font-semibold">
              <div className="col-span-5">Product</div>
              <div className="col-span-2 text-center">Price</div>
              <div className="col-span-3 text-center">Quantity</div>
              <div className="col-span-2 text-center">Total</div>
            </div>

            {/* Cart Items */}
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {cart.map((item, index) => (
                <div
                  key={item.product.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 items-center hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300 hover:-translate-x-1"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Product Info */}
                  <div className="col-span-5 flex gap-3">
                    <div className="bg-gray-100 dark:bg-gray-700 rounded-xl w-16 h-16 flex items-center justify-center transition-transform duration-300 hover:scale-110">
                      <span className="text-3xl animate-pulse">💊</span>
                    </div>
                    <div>
                      <h3 className="font-semibold">{item.product.name}</h3>
                      <p className="text-sm text-gray-500">{item.product.category}</p>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-red-500 text-sm hover:underline mt-1 transition hover:text-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="col-span-2 text-center">
                    <span className="font-semibold">PKR {item.product.price}</span>
                  </div>

                  {/* Quantity */}
                  <div className="col-span-3 flex items-center justify-center gap-3">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition hover:scale-110"
                    >
                      -
                    </button>
                    <span className="font-semibold w-8 text-center animate-fade-in">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition hover:scale-110"
                    >
                      +
                    </button>
                  </div>

                  {/* Total */}
                  <div className="col-span-2 text-center">
                    <span className="font-bold text-green-600">
                      PKR {item.product.price * item.quantity}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Clear Cart Button */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={clearCart}
                className="text-red-500 hover:text-red-700 transition hover:scale-105 transform"
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>

        {/* Order Summary - Right Side */}
        <div className="lg:w-96">
          <CartSummary
            subtotal={totalPrice}
            shippingFee={shippingFee}
            totalItems={totalItems}
            discount={discount}
            onApplyPromo={handleApplyPromo}
          />
          
          {/* Animated Total Display */}
          <div className="mt-4 p-4 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Grand Total</p>
            <p className="text-2xl font-bold text-green-600">
              PKR {animatedTotal.toLocaleString()}
            </p>
            <div className="w-full bg-gray-200 rounded-full h-1 mt-2 overflow-hidden">
              <div 
                className="bg-green-600 h-1 rounded-full transition-all duration-1000"
                style={{ width: `${(animatedTotal / (grandTotal + 1)) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}