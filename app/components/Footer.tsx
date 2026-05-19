'use client';

import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div>
            <h2 className="text-2xl font-bold text-green-500 mb-4">IBRAHEEM</h2>
            <p className="text-sm text-gray-400">
              Your trusted online medical store. We provide 100% original medicines delivered to your doorstep.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-green-500 transition">Home</Link></li>
              <li><Link href="/medicines" className="hover:text-green-500 transition">Medicines</Link></li>
              <li><Link href="/health-care" className="hover:text-green-500 transition">Health Care</Link></li>
              <li><Link href="/vitamins" className="hover:text-green-500 transition">Vitamins & Supplements</Link></li>
              <li><Link href="/baby-care" className="hover:text-green-500 transition">Baby Care</Link></li>
              <li><Link href="/contact" className="hover:text-green-500 transition">Contact Us</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-green-500 transition">About Us</Link></li>
              <li><Link href="/track-order" className="hover:text-green-500 transition">Track Order</Link></li>
              <li><Link href="/return-policy" className="hover:text-green-500 transition">Return Policy</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-green-500 transition">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-green-500 transition">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3">
                <span className="text-green-500">📍</span>
                <span>123, Health Street, Lahore, Pakistan</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-500">📞</span>
                <span>+923001234567 / +9230071234567</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-500">✉️</span>
                <span>info@ibraheemstore.com</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-500">🕒</span>
                <span>Mon-Sat: 9AM - 9PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <div>
            &copy; {currentYear} Ibraheem Medical Store. All Rights Reserved.
          </div>
          
          {/* Payment Methods */}
          <div className="flex gap-3">
            <span className="px-2 py-1 bg-gray-800 rounded text-xs">Visa</span>
            <span className="px-2 py-1 bg-gray-800 rounded text-xs">MasterCard</span>
            <span className="px-2 py-1 bg-gray-800 rounded text-xs">COD</span>
            <span className="px-2 py-1 bg-gray-800 rounded text-xs">EasyPaisa</span>
            <span className="px-2 py-1 bg-gray-800 rounded text-xs">JazzCash</span>
          </div>
        </div>
      </div>
    </footer>
  );
}