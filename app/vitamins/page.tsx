'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { products } from '../data/product';
import { useCart } from '../context/CartContext';

export default function VitaminsPage() {
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [mounted, setMounted] = useState(false);
  const [animatedCount, setAnimatedCount] = useState(0);

  // Vitamins related products
  let vitaminProducts = products.filter(p => 
    p.category === 'Vitamins' || 
    p.tags.includes('vitamins') || 
    p.tags.includes('multivitamin') ||
    p.tags.includes('supplement')
  );

  // Search filter
  if (searchQuery) {
    vitaminProducts = vitaminProducts.filter(p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  useEffect(() => {
    setMounted(true);
  }, []);

  // Counting animation for product count
  useEffect(() => {
    if (mounted) {
      let start = 0;
      const end = vitaminProducts.length;
      const duration = 500;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setAnimatedCount(end);
          clearInterval(timer);
        } else {
          setAnimatedCount(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [vitaminProducts.length, mounted]);

  if (!mounted) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold border-l-4 border-green-600 pl-3">
          Vitamins & Supplements 💊
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Boost your immunity and stay healthy with our premium vitamins
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="flex max-w-md">
          <input
            type="text"
            placeholder="Search vitamins..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 px-4 py-2 border rounded-l-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 dark:bg-gray-800 dark:border-gray-700 transition-all duration-300"
          />
          <button className="bg-green-600 text-white px-5 py-2 rounded-r-lg hover:bg-green-700 transition transform hover:scale-105">
            Search
          </button>
        </div>
      </div>

      {/* Benefits Banner */}
      <div className="bg-gradient-to-r from-orange-500 to-yellow-500 rounded-2xl p-6 mb-8 text-white transform hover:scale-[1.02] transition-all duration-500">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div>
            <h2 className="text-xl md:text-2xl font-bold">✨ Why take Vitamins?</h2>
            <p className="mt-1">Boost immunity | More energy | Better health</p>
            <p className="text-sm mt-2">🌟 Get 15% off on all vitamins!</p>
          </div>
          <div className="text-6xl mt-3 md:mt-0 animate-bounce">💪</div>
        </div>
      </div>

      {/* Vitamin Categories */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-xl text-center transform hover:scale-105 transition-all duration-300 cursor-pointer">
          <div className="text-3xl mb-2 animate-pulse">💊</div>
          <h3 className="font-semibold">Multivitamins</h3>
          <p className="text-xs text-gray-500">Daily nutrition</p>
        </div>
        <div className="bg-green-50 dark:bg-green-900/30 p-4 rounded-xl text-center transform hover:scale-105 transition-all duration-300 cursor-pointer">
          <div className="text-3xl mb-2 animate-pulse">🍊</div>
          <h3 className="font-semibold">Vitamin C</h3>
          <p className="text-xs text-gray-500">Immunity booster</p>
        </div>
        <div className="bg-yellow-50 dark:bg-yellow-900/30 p-4 rounded-xl text-center transform hover:scale-105 transition-all duration-300 cursor-pointer">
          <div className="text-3xl mb-2 animate-pulse">☀️</div>
          <h3 className="font-semibold">Vitamin D</h3>
          <p className="text-xs text-gray-500">Bone health</p>
        </div>
        <div className="bg-purple-50 dark:bg-purple-900/30 p-4 rounded-xl text-center transform hover:scale-105 transition-all duration-300 cursor-pointer">
          <div className="text-3xl mb-2 animate-pulse">🧠</div>
          <h3 className="font-semibold">Omega-3</h3>
          <p className="text-xs text-gray-500">Brain & heart</p>
        </div>
      </div>

      {/* Results Count with Animation */}
      <div className="mb-4 text-gray-500 animate-fade-in">
        Showing <span className="font-bold text-green-600 text-lg">{animatedCount}</span> vitamin products
      </div>

      {/* Products Grid */}
      {vitaminProducts.length === 0 ? (
        <div className="text-center py-12 animate-fade-in">
          <div className="text-6xl mb-4 animate-bounce">🔍</div>
          <h2 className="text-xl font-semibold mb-2">No vitamins found</h2>
          <p className="text-gray-500">Try searching with different keywords</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {vitaminProducts.map((product, index) => (
            <div
              key={product.id}
              className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-slide-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <Link href={`/medicines/${product.id}`}>
                <div className="bg-gradient-to-br from-green-100 to-yellow-100 dark:from-green-900/50 dark:to-yellow-900/50 rounded-xl h-32 flex items-center justify-center mb-3 cursor-pointer transition-transform duration-300 hover:scale-110">
                  <span className="text-5xl">💊</span>
                </div>
              </Link>

              <Link href={`/medicines/${product.id}`}>
                <h3 className="font-semibold text-lg hover:text-green-600 transition line-clamp-1">
                  {product.name}
                </h3>
              </Link>
              <p className="text-sm text-gray-500 dark:text-gray-400">{product.category}</p>

              <div className="flex items-center gap-2 mt-2">
                <span className="text-xl font-bold text-green-600">PKR {product.price}</span>
                {product.originalPrice && (
                  <span className="text-sm text-gray-400 line-through">
                    PKR {product.originalPrice}
                  </span>
                )}
              </div>

              {/* Discount Badge */}
              {product.originalPrice && (
                <div className="text-xs text-red-500 mt-1 animate-pulse">
                  🔥 Save PKR {product.originalPrice - product.price}
                </div>
              )}

              <button
                onClick={() => addToCart(product, 1)}
                disabled={!product.inStock}
                className={`w-full mt-3 py-2 rounded-full transition-all duration-300 transform hover:scale-105 ${
                  product.inStock
                    ? 'bg-green-600 text-white hover:bg-green-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                🛒 Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}