'use client';

import { useState } from 'react';
import Link from 'next/link';
import { products } from '../data/product';
import { useCart } from '../context/CartContext';

export default function BabyCarePage() {
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState('');

  // Baby care related products
  let babyProducts = products.filter(p => 
    p.tags.includes('baby') || 
    p.tags.includes('kids') ||
    p.name.toLowerCase().includes('baby') ||
    p.name.toLowerCase().includes('drop') ||
    p.category === 'Baby Care'
  );

  // Search filter
  if (searchQuery) {
    babyProducts = babyProducts.filter(p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold border-l-4 border-green-600 pl-3">
          Baby Care 👶
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Safe and gentle products for your little ones
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="flex max-w-md">
          <input
            type="text"
            placeholder="Search baby products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 px-4 py-2 border rounded-l-lg focus:outline-none focus:border-green-500 dark:bg-gray-800 dark:border-gray-700"
          />
          <button className="bg-green-600 text-white px-5 py-2 rounded-r-lg hover:bg-green-700">
            Search
          </button>
        </div>
      </div>

      {/* Baby Care Categories */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-pink-50 dark:bg-pink-900/30 p-4 rounded-xl text-center">
          <div className="text-3xl mb-2">🍼</div>
          <h3 className="font-semibold">Feeding</h3>
          <p className="text-xs text-gray-500">Bottles & accessories</p>
        </div>
        <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-xl text-center">
          <div className="text-3xl mb-2">🧸</div>
          <h3 className="font-semibold">Toys</h3>
          <p className="text-xs text-gray-500">Educational toys</p>
        </div>
        <div className="bg-purple-50 dark:bg-purple-900/30 p-4 rounded-xl text-center">
          <div className="text-3xl mb-2">🛁</div>
          <h3 className="font-semibold">Bath & Skincare</h3>
          <p className="text-xs text-gray-500">Gentle care products</p>
        </div>
        <div className="bg-green-50 dark:bg-green-900/30 p-4 rounded-xl text-center">
          <div className="text-3xl mb-2">💊</div>
          <h3 className="font-semibold">Baby Medicines</h3>
          <p className="text-xs text-gray-500">Safe formulations</p>
        </div>
      </div>

      {/* Safety Banner */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-6 mb-8 text-white">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div>
            <h2 className="text-xl md:text-2xl font-bold">👶 Safe & Gentle</h2>
            <p className="mt-1">All products are pediatrician approved</p>
            <p className="text-sm mt-2">✨ Free shipping on orders above PKR 2000</p>
          </div>
          <div className="text-5xl mt-3 md:mt-0">🍼</div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-4 text-gray-500">
        Showing {babyProducts.length} baby care products
      </div>

      {/* Products Grid */}
      {babyProducts.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-xl font-semibold mb-2">No baby products found</h2>
          <p className="text-gray-500">Try searching with different keywords</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {babyProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-md hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <Link href={`/medicines/${product.id}`}>
                <div className="bg-gradient-to-br from-blue-100 to-pink-100 dark:from-blue-900/50 dark:to-pink-900/50 rounded-xl h-32 flex items-center justify-center mb-3 cursor-pointer">
                  <span className="text-5xl">👶</span>
                </div>
              </Link>

              <Link href={`/medicines/${product.id}`}>
                <h3 className="font-semibold text-lg hover:text-green-600 transition">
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

              <div className="text-xs text-green-600 mt-1">
                ✅ Safe for children
              </div>

              <button
                onClick={() => addToCart(product, 1)}
                disabled={!product.inStock}
                className={`w-full mt-3 py-2 rounded-full transition ${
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

      {/* Baby Care Tips */}
      <div className="mt-12 p-6 bg-blue-50 dark:bg-gray-800 rounded-2xl">
        <h2 className="text-xl font-bold mb-4">💡 Baby Care Tips</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex gap-3">
            <span className="text-2xl">💉</span>
            <div>
              <h3 className="font-semibold">Vaccination</h3>
              <p className="text-sm text-gray-500">Keep up with vaccine schedule</p>
            </div>
          </div>
          <div className="flex gap-3">
            <span className="text-2xl">🍼</span>
            <div>
              <h3 className="font-semibold">Proper Feeding</h3>
              <p className="text-sm text-gray-500">Breastfeeding is best for immunity</p>
            </div>
          </div>
          <div className="flex gap-3">
            <span className="text-2xl">🛌</span>
            <div>
              <h3 className="font-semibold">Sleep Routine</h3>
              <p className="text-sm text-gray-500">Establish regular sleep patterns</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}