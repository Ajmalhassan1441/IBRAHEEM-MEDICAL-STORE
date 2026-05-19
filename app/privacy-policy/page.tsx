'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function PrivacyPolicyPage() {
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
          Privacy Policy 🔒
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-3 max-w-2xl mx-auto">
          Your privacy is important to us. Learn how we protect your information.
        </p>
      </div>

      {/* Last Updated */}
      <div className="bg-green-50 dark:bg-green-900/20 rounded-2xl p-4 mb-8 text-center">
        <p className="text-gray-600 dark:text-gray-300">
          Last Updated: <span className="font-semibold">January 1, 2024</span>
        </p>
      </div>

      {/* Introduction */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md mb-8">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span className="text-2xl">📖</span>
          Introduction
        </h2>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          At Ibraheem Medical Store ("we", "us", "our"), we are committed to protecting your 
          privacy and securing your personal information. This Privacy Policy explains how we 
          collect, use, disclose, and safeguard your information when you visit our website 
          and use our services.
        </p>
      </div>

      {/* Information We Collect */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md mb-8">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span className="text-2xl">📋</span>
          Information We Collect
        </h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-green-600 mb-2">Personal Information</h3>
            <ul className="space-y-2 ml-6">
              <li className="flex gap-2">• Name, email address, phone number</li>
              <li className="flex gap-2">• Shipping and billing addresses</li>
              <li className="flex gap-2">• Payment information</li>
              <li className="flex gap-2">• Medical prescription details</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-green-600 mb-2">Usage Data</h3>
            <ul className="space-y-2 ml-6">
              <li className="flex gap-2">• IP address and browser type</li>
              <li className="flex gap-2">• Pages visited and time spent</li>
              <li className="flex gap-2">• Device information</li>
            </ul>
          </div>
        </div>
      </div>

      {/* How We Use Your Information */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md mb-8">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span className="text-2xl">⚙️</span>
          How We Use Your Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex gap-3">
            <span className="text-green-600">✓</span>
            <span>Process and deliver orders</span>
          </div>
          <div className="flex gap-3">
            <span className="text-green-600">✓</span>
            <span>Manage your account</span>
          </div>
          <div className="flex gap-3">
            <span className="text-green-600">✓</span>
            <span>Send order updates and notifications</span>
          </div>
          <div className="flex gap-3">
            <span className="text-green-600">✓</span>
            <span>Improve our services</span>
          </div>
          <div className="flex gap-3">
            <span className="text-green-600">✓</span>
            <span>Process payments and prevent fraud</span>
          </div>
          <div className="flex gap-3">
            <span className="text-green-600">✓</span>
            <span>Comply with legal obligations</span>
          </div>
        </div>
      </div>

      {/* Information Sharing */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md mb-8">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span className="text-2xl">🔄</span>
          Information Sharing
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          We do not sell, trade, or rent your personal information to third parties. We may 
          share your information with:
        </p>
        <ul className="space-y-2 ml-6">
          <li className="flex gap-2">• Delivery partners to ship your orders</li>
          <li className="flex gap-2">• Payment processors to handle transactions</li>
          <li className="flex gap-2">• Service providers who assist our operations</li>
          <li className="flex gap-2">• Law enforcement when required by law</li>
        </ul>
      </div>

      {/* Data Security */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md mb-8">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span className="text-2xl">🔒</span>
          Data Security
        </h2>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          We implement industry-standard security measures to protect your personal information. 
          This includes SSL encryption for data transmission, secure servers, and regular security 
          audits. However, no method of transmission over the internet is 100% secure.
        </p>
      </div>

      {/* Your Rights */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md mb-8">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span className="text-2xl">👤</span>
          Your Rights
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex gap-3">
            <span className="text-green-600">✓</span>
            <span>Access your personal data</span>
          </div>
          <div className="flex gap-3">
            <span className="text-green-600">✓</span>
            <span>Correct inaccurate information</span>
          </div>
          <div className="flex gap-3">
            <span className="text-green-600">✓</span>
            <span>Request data deletion</span>
          </div>
          <div className="flex gap-3">
            <span className="text-green-600">✓</span>
            <span>Opt-out of marketing communications</span>
          </div>
        </div>
      </div>

      {/* Cookies */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md mb-8">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span className="text-2xl">🍪</span>
          Cookies
        </h2>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          We use cookies to enhance your browsing experience, analyze site traffic, and 
          personalize content. You can control cookie settings through your browser preferences.
        </p>
      </div>

      {/* Children's Privacy */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md mb-8">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span className="text-2xl">👶</span>
          Children's Privacy
        </h2>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          Our services are not directed to individuals under 18 years of age. We do not 
          knowingly collect personal information from children. If you believe a child has 
          provided us with personal information, please contact us.
        </p>
      </div>

      {/* Changes to Policy */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md mb-8">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span className="text-2xl">📝</span>
          Changes to This Policy
        </h2>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          We may update this Privacy Policy from time to time. We will notify you of any 
          changes by posting the new policy on this page and updating the "Last Updated" date.
        </p>
      </div>

      {/* Contact Us */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-8 text-center text-white">
        <h2 className="text-2xl font-bold mb-4">Have Questions?</h2>
        <p className="mb-6">If you have any questions about this Privacy Policy, please contact us</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="px-6 py-3 bg-white text-green-600 rounded-full font-semibold hover:bg-gray-100 transition"
          >
            Contact Us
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