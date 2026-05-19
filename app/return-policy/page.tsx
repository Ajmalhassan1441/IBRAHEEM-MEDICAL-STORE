'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function ReturnPolicyPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="mb-8 text-center">
        <h1 className="text-2xl md:text-3xl font-bold border-l-4 border-green-600 pl-3 inline-block">
          Return Policy 🔄
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-3 max-w-2xl mx-auto">
          Our commitment to your satisfaction - easy and hassle-free returns
        </p>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-8 mb-12 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="text-6xl mb-4">🔄</div>
          <h2 className="text-2xl md:text-3xl font-bold text-green-700 dark:text-green-400 mb-4">
            7-Day Easy Return Policy
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            We want you to be completely satisfied with your purchase. If you're not happy 
            with your order, we offer a hassle-free return policy within 7 days of delivery.
          </p>
        </div>
      </div>

      {/* Return Policy Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Eligibility Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span className="text-2xl">✅</span>
            Return Eligibility
          </h3>
          <ul className="space-y-3">
            <li className="flex gap-3">✓ Items must be returned within 7 days of delivery</li>
            <li className="flex gap-3">✓ Products must be unused and in original packaging</li>
            <li className="flex gap-3">✓ Prescription medicines cannot be returned due to health regulations</li>
            <li className="flex gap-3">✓ Damaged or defective products are eligible for full refund</li>
            <li className="flex gap-3">✓ Original receipt or order invoice must be presented</li>
          </ul>
        </div>

        {/* Non-Returnable Items */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span className="text-2xl">❌</span>
            Non-Returnable Items
          </h3>
          <ul className="space-y-3">
            <li className="flex gap-3">✗ Prescription medicines</li>
            <li className="flex gap-3">✗ Opened or used products</li>
            <li className="flex gap-3">✗ Items with broken seals</li>
            <li className="flex gap-3">✗ Cold chain products (insulin, vaccines)</li>
            <li className="flex gap-3">✗ Personal care items (creams, lotions)</li>
          </ul>
        </div>
      </div>

      {/* Return Process */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-center mb-8">
          <span className="border-l-4 border-green-600 pl-3 inline-block">Return Process 📋</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { step: 1, icon: "📞", title: "Contact Us", desc: "Call or email our customer support within 7 days of delivery" },
            { step: 2, icon: "📝", title: "Fill Form", desc: "Complete the return request form with order details" },
            { step: 3, icon: "📦", title: "Pack Item", desc: "Pack the item in original packaging with all accessories" },
            { step: 4, icon: "🚚", title: "Schedule Pickup", desc: "We'll arrange free pickup from your address" },
            { step: 5, icon: "✅", title: "Quality Check", desc: "Our team inspects the returned item" },
            { step: 6, icon: "💰", title: "Get Refund", desc: "Refund processed within 5-7 business days" }
          ].map((item, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl p-6 text-center shadow-md">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600 text-xl font-bold">
                {item.step}
              </div>
              <div className="text-4xl mb-3">{item.icon}</div>
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Refund Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-6">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span className="text-2xl">💰</span>
            Refund Information
          </h3>
          <ul className="space-y-3">
            <li className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700">
              <span>Refund Processing Time</span>
              <span className="font-semibold">5-7 business days</span>
            </li>
            <li className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700">
              <span>Refund Method</span>
              <span className="font-semibold">Original payment method</span>
            </li>
            <li className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700">
              <span>COD Orders Refund</span>
              <span className="font-semibold">Bank transfer / JazzCash</span>
            </li>
            <li className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700">
              <span>Card Payment Refund</span>
              <span className="font-semibold">Reversed to card</span>
            </li>
            <li className="flex justify-between py-2">
              <span>Return Shipping Cost</span>
              <span className="font-semibold text-green-600">Free</span>
            </li>
          </ul>
        </div>

        {/* Damaged Product */}
        <div className="bg-red-50 dark:bg-red-900/20 rounded-2xl p-6 border border-red-200 dark:border-red-800">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span className="text-2xl">⚠️</span>
            Damaged or Defective Product?
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            If you receive a damaged or defective product, please contact us immediately:
          </p>
          <ul className="space-y-2 mb-4">
            <li className="flex gap-2">📞 Call us: <strong>+923001234567</strong></li>
            <li className="flex gap-2">✉️ Email: <strong>returns@ibraheemstore.com</strong></li>
          </ul>
          <p className="text-sm text-gray-500">
            We will arrange a free replacement or full refund immediately.
          </p>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md mb-12">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span className="text-2xl">❓</span>
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          <div className="border-b border-gray-100 dark:border-gray-700 pb-3">
            <h3 className="font-semibold text-green-600">How long do I have to return an item?</h3>
            <p className="text-sm text-gray-500 mt-1">You have 7 days from the date of delivery to initiate a return.</p>
          </div>
          <div className="border-b border-gray-100 dark:border-gray-700 pb-3">
            <h3 className="font-semibold text-green-600">Who pays for return shipping?</h3>
            <p className="text-sm text-gray-500 mt-1">Return shipping is free for all eligible returns.</p>
          </div>
          <div className="border-b border-gray-100 dark:border-gray-700 pb-3">
            <h3 className="font-semibold text-green-600">How long does it take to get my refund?</h3>
            <p className="text-sm text-gray-500 mt-1">Refunds are processed within 5-7 business days after we receive the returned item.</p>
          </div>
          <div className="border-b border-gray-100 dark:border-gray-700 pb-3">
            <h3 className="font-semibold text-green-600">Can I exchange an item instead of returning?</h3>
            <p className="text-sm text-gray-500 mt-1">Yes, we offer exchanges for eligible items. Contact customer support for assistance.</p>
          </div>
          <div className="pb-3">
            <h3 className="font-semibold text-green-600">What if I received the wrong item?</h3>
            <p className="text-sm text-gray-500 mt-1">Please contact us immediately and we will arrange a pickup and send the correct item.</p>
          </div>
        </div>
      </div>

      {/* Contact Support */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-8 text-center text-white">
        <h2 className="text-2xl font-bold mb-4">Need Help with Return?</h2>
        <p className="mb-6">Our customer support team is here to assist you</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="px-6 py-3 bg-white text-green-600 rounded-full font-semibold hover:bg-gray-100 transition"
          >
            Contact Support
          </Link>
          <Link
            href="/"
            className="px-6 py-3 border border-white rounded-full font-semibold hover:bg-white/10 transition"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}