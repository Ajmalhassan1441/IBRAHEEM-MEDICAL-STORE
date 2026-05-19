'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { totalItems } = useCart();
  const [search, setSearch] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      window.location.href = `/medicines?search=${search}`;
    }
  };

  return (
    <header className="bg-white dark:bg-gray-900 shadow-md">
      {/* Top Bar */}
      <div className="bg-green-700 text-white text-center py-2 text-sm">
        Free Delivery on orders above PKR 2000 | Call: +923001234567
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          {/* Logo */}
          <Link href="/" className="flex flex-col">
            <h1 className="text-2xl font-bold text-green-700 dark:text-green-400">
              IBRAHEEM
            </h1>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              MEDICAL STORE
            </span>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex flex-1 max-w-md">
            <input
              type="text"
              placeholder="Search medicines, healthcare products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-4 py-2 rounded-l-full border border-r-0 border-gray-300 dark:border-gray-600 focus:outline-none focus:border-green-500 dark:bg-gray-800 dark:text-white"
            />
            <button
              type="submit"
              className="bg-green-700 text-white px-5 py-2 rounded-r-full hover:bg-green-800 transition"
            >
              Search
            </button>
          </form>

          {/* Cart & Theme Toggle */}
          <div className="flex items-center gap-5">
            <Link href="/cart" className="relative">
              <span className="text-xl">🛒</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5">
                  {totalItems}
                </span>
              )}
            </Link>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            >
              {theme === 'day' ? '🌙' : '☀️'}
            </button>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-wrap gap-4 md:gap-6 mt-4 border-t border-gray-200 dark:border-gray-700 pt-3">
          <Link href="/" className="text-gray-600 dark:text-gray-400 hover:text-green-700 dark:hover:text-green-400 transition">
            Home
          </Link>
          <Link href="/medicines" className="text-gray-600 dark:text-gray-400 hover:text-green-700 dark:hover:text-green-400 transition">
            Medicines
          </Link>
          <Link href="/health-care" className="text-gray-600 dark:text-gray-400 hover:text-green-700 dark:hover:text-green-400 transition">
            Health Care
          </Link>
          <Link href="/vitamins" className="text-gray-600 dark:text-gray-400 hover:text-green-700 dark:hover:text-green-400 transition">
            Vitamins
          </Link>
          <Link href="/baby-care" className="text-gray-600 dark:text-gray-400 hover:text-green-700 dark:hover:text-green-400 transition">
            Baby Care
          </Link>
          <Link href="/contact" className="text-gray-600 dark:text-gray-400 hover:text-green-700 dark:hover:text-green-400 transition">
            Contact Us
          </Link>
        </nav>
      </div>
    </header>
  );
}