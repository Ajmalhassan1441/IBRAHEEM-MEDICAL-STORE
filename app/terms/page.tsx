'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function TermsPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-2xl md:text-3xl font-bold border-l-4 border-green-600 pl-3 inline-block">
          Terms & Conditions 📋
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-3">Please read these terms carefully before using our services</p>
      </div>

      <div className="bg-green-50 dark:bg-green-900/20 rounded-2xl p-4 mb-8 text-center">
        <p className="text-gray-600 dark:text-gray-300">Last Updated: January 1, 2024</p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md mb-8">
        <h2 className="text-xl font-bold mb-4">Acceptance of Terms</h2>
        <p className="text-gray-600 dark:text-gray-300">By accessing and using Ibraheem Medical Store's website and services, you agree to be bound by these Terms & Conditions.</p>
      </div>

      <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-2xl p-6 shadow-md mb-8 border border-yellow-200">
        <h2 className="text-xl font-bold mb-4">Medical Disclaimer</h2>
        <p className="text-gray-600 dark:text-gray-300">The information provided on this website is for informational purposes only and is not intended as a substitute for professional medical advice.</p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md mb-8">
        <h2 className="text-xl font-bold mb-4">Account Registration</h2>
        <ul className="space-y-2 ml-6">
          <li>• You must be at least 18 years old to create an account</li>
          <li>• You are responsible for maintaining account confidentiality</li>
          <li>• You agree to provide accurate information</li>
        </ul>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md mb-8">
        <h2 className="text-xl font-bold mb-4">Orders and Payments</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-2">We accept Cash on Delivery, Credit/Debit Cards, and Bank Transfers.</p>
        <p className="text-gray-600 dark:text-gray-300">All prices are in PKR and include applicable taxes.</p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md mb-8">
        <h2 className="text-xl font-bold mb-4">Shipping and Delivery</h2>
        <ul className="space-y-2 ml-6">
          <li>• Delivery typically takes 1-3 working days</li>
          <li>• Free delivery on orders above PKR 2000</li>
        </ul>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md mb-8">
        <h2 className="text-xl font-bold mb-4">Returns and Refunds</h2>
        <p className="text-gray-600 dark:text-gray-300">Please refer to our Return Policy for detailed information about returns.</p>
      </div>

      <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-8 text-center text-white">
        <h2 className="text-2xl font-bold mb-4">Have Questions?</h2>
        <p className="mb-6">Contact us for any questions about these Terms & Conditions</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/contact" className="px-6 py-3 bg-white text-green-600 rounded-full font-semibold hover:bg-gray-100 transition">Contact Us</Link>
          <Link href="/" className="px-6 py-3 border border-white rounded-full font-semibold hover:bg-white/10 transition">Back to Home</Link>
        </div>
      </div>
    </div>
  );
}