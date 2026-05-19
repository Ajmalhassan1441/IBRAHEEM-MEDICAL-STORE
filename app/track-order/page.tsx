'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface OrderStatus {
  id: string;
  status: 'pending' | 'confirmed' | 'shipped' | 'out-for-delivery' | 'delivered' | 'cancelled';
  date: string;
  estimatedDelivery?: string;
  items: Array<{
    id: string;
    name: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  trackingNumber?: string;
  shippingAddress: {
    fullName: string;
    address: string;
    city: string;
    phone: string;
  };
}

// Sample order data (in real app, fetch from API)
const sampleOrders: Record<string, OrderStatus> = {
  'ORD123456': {
    id: 'ORD123456',
    status: 'shipped',
    date: '2024-01-15',
    estimatedDelivery: '2024-01-18',
    items: [
      { id: '1', name: 'Brufen 400mg', quantity: 2, price: 180 },
      { id: '2', name: 'Panadol Extra', quantity: 1, price: 150 }
    ],
    total: 510,
    trackingNumber: 'TRK987654321',
    shippingAddress: {
      fullName: 'John Doe',
      address: '123, Health Street',
      city: 'Lahore',
      phone: '+923001234567'
    }
  },
  'ORD789012': {
    id: 'ORD789012',
    status: 'delivered',
    date: '2024-01-10',
    estimatedDelivery: '2024-01-12',
    items: [
      { id: '3', name: 'Cevoit Vitamin C', quantity: 1, price: 120 },
      { id: '5', name: 'Calpol 500mg', quantity: 1, price: 120 }
    ],
    total: 240,
    trackingNumber: 'TRK123456789',
    shippingAddress: {
      fullName: 'Jane Doe',
      address: '456, Wellness Road',
      city: 'Karachi',
      phone: '+923007123456'
    }
  }
};

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState('');
  const [order, setOrder] = useState<OrderStatus | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [mounted, setMounted] = useState(false);

  const statusSteps = [
    { key: 'pending', label: 'Order Placed', icon: '📦', description: 'Your order has been received' },
    { key: 'confirmed', label: 'Confirmed', icon: '✅', description: 'Your order has been confirmed' },
    { key: 'shipped', label: 'Shipped', icon: '🚚', description: 'Your order has been shipped' },
    { key: 'out-for-delivery', label: 'Out for Delivery', icon: '📍', description: 'Your order is out for delivery' },
    { key: 'delivered', label: 'Delivered', icon: '🏠', description: 'Your order has been delivered' }
  ];

  const statusOrder = ['pending', 'confirmed', 'shipped', 'out-for-delivery', 'delivered'];
  const currentStepIndex = order ? statusOrder.indexOf(order.status) : -1;

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleTrackOrder = () => {
    if (!orderId.trim()) {
      setError('Please enter an order ID');
      return;
    }

    setIsLoading(true);
    setError('');
    
    // Simulate API call
    setTimeout(() => {
      const foundOrder = sampleOrders[orderId.toUpperCase()];
      if (foundOrder) {
        setOrder(foundOrder);
      } else {
        setError('Order not found. Please check your order ID.');
        setOrder(null);
      }
      setIsLoading(false);
    }, 1500);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500';
      case 'confirmed': return 'bg-blue-500';
      case 'shipped': return 'bg-purple-500';
      case 'out-for-delivery': return 'bg-orange-500';
      case 'delivered': return 'bg-green-500';
      case 'cancelled': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusBadge = (status: string) => {
    const labels: Record<string, string> = {
      pending: 'Pending',
      confirmed: 'Confirmed',
      shipped: 'Shipped',
      'out-for-delivery': 'Out for Delivery',
      delivered: 'Delivered',
      cancelled: 'Cancelled'
    };
    return labels[status] || status;
  };

  if (!mounted) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
      {/* Page Header */}
      <div className="text-center mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-2">
          Track Your Order 📦
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          Enter your order ID to track your delivery status
        </p>
      </div>

      {/* Search Form */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 mb-8 transform hover:shadow-lg transition-all duration-300">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <input
              type="text"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleTrackOrder()}
              placeholder="Enter Order ID (e.g., ORD123456)"
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 dark:bg-gray-700 dark:border-gray-600 transition-all duration-300"
            />
          </div>
          <button
            onClick={handleTrackOrder}
            disabled={isLoading}
            className="px-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:transform-none flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                Tracking...
              </>
            ) : (
              <>
                <span>🔍</span>
                Track Order
              </>
            )}
          </button>
        </div>
        {error && (
          <p className="text-red-500 text-sm mt-3 animate-shake">{error}</p>
        )}
        <p className="text-xs text-gray-400 mt-3">
          Example: ORD123456 or ORD789012 (You can find this in your order confirmation email)
        </p>
      </div>

      {/* Order Details */}
      {order && (
        <div className="space-y-6 animate-slide-up">
          {/* Order Header */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 transform hover:shadow-lg transition-all duration-300">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-xl font-bold text-gray-800 dark:text-white">
                  Order #{order.id}
                </h2>
                <p className="text-sm text-gray-500">
                  Placed on: {new Date(order.date).toLocaleDateString()}
                </p>
              </div>
              <div className={`px-4 py-2 rounded-full text-white text-sm font-medium ${getStatusColor(order.status)} animate-pulse`}>
                {getStatusBadge(order.status)}
              </div>
            </div>
          </div>

          {/* Tracking Timeline */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 transform hover:shadow-lg transition-all duration-300">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-6">Order Status</h3>
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-5 top-8 bottom-8 w-0.5 bg-gray-200 dark:bg-gray-700"></div>
              
              {/* Steps */}
              <div className="space-y-6 relative">
                {statusSteps.map((step, index) => {
                  const isCompleted = index <= currentStepIndex;
                  const isCurrent = index === currentStepIndex;
                  
                  return (
                    <div key={step.key} className="flex gap-4 group cursor-pointer">
                      <div className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${isCompleted ? 'bg-green-600 text-white scale-110' : 'bg-gray-200 dark:bg-gray-700 text-gray-400'} group-hover:scale-110`}>
                        <span className="text-xl">{step.icon}</span>
                      </div>
                      <div className="flex-1 pb-6">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                          <h4 className={`font-semibold transition-all duration-300 ${isCompleted ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400'}`}>
                            {step.label}
                          </h4>
                          {isCurrent && (
                            <span className="inline-block px-2 py-0.5 bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-400 text-xs rounded-full animate-pulse">
                              Current
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-500 mt-1">{step.description}</p>
                        {isCurrent && order.estimatedDelivery && (
                          <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                            <span>⏰</span>
                            Estimated delivery: {new Date(order.estimatedDelivery).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Tracking Number */}
          {order.trackingNumber && (
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 transform hover:shadow-lg transition-all duration-300">
              <h3 className="font-semibold text-gray-800 dark:text-white mb-3">Tracking Information</h3>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <p className="text-sm text-gray-500">Tracking Number</p>
                  <p className="font-mono text-lg font-semibold text-green-600">{order.trackingNumber}</p>
                </div>
                <button className="px-4 py-2 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/20 transition-all duration-300 transform hover:scale-105">
                  Track with Courier →
                </button>
              </div>
            </div>
          )}

          {/* Order Items */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 transform hover:shadow-lg transition-all duration-300">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <span>🛒</span>
              Order Items
            </h3>
            <div className="space-y-3">
              {order.items.map((item, index) => (
                <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700 last:border-0 group hover:translate-x-2 transition-all duration-300" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-semibold">PKR {item.price * item.quantity}</p>
                </div>
              ))}
            </div>
            <div className="flex justify-between pt-4 mt-2 border-t border-gray-200 dark:border-gray-700">
              <span className="font-bold">Total</span>
              <span className="font-bold text-green-600 text-xl">PKR {order.total}</span>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 transform hover:shadow-lg transition-all duration-300">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <span>📍</span>
              Shipping Address
            </h3>
            <div className="space-y-2">
              <p className="font-medium">{order.shippingAddress.fullName}</p>
              <p className="text-gray-600 dark:text-gray-400">{order.shippingAddress.address}</p>
              <p className="text-gray-600 dark:text-gray-400">{order.shippingAddress.city}</p>
              <p className="text-gray-600 dark:text-gray-400 flex items-center gap-2">
                <span>📞</span>
                {order.shippingAddress.phone}
              </p>
            </div>
          </div>

          {/* Need Help */}
          <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-2xl p-6 text-center transform hover:scale-[1.02] transition-all duration-500">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-2">Need Help?</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Having trouble tracking your order? Contact our support team
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition-all duration-300 transform hover:scale-105"
              >
                <span>📞</span>
                Contact Support
              </Link>
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 px-6 py-2 border border-green-600 text-green-600 rounded-full hover:bg-green-50 dark:hover:bg-green-900/20 transition-all duration-300 transform hover:scale-105"
              >
                <span>🏠</span>
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* No Order State */}
      {!order && !isLoading && !error && (
        <div className="text-center py-12 animate-fade-in">
          <div className="text-6xl mb-4 animate-bounce">🔍</div>
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
            Enter your Order ID to track
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            You can find your order ID in the confirmation email or SMS
          </p>
        </div>
      )}
    </div>
  );
}