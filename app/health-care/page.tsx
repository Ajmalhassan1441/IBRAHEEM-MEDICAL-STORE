'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { products } from '../data/product';
import { useCart } from '../context/CartContext';

export default function HealthCarePage() {
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [mounted, setMounted] = useState(false);

  // Health care related categories
  const healthCareCategories = [
    'Pain Relief',
    'Fever',
    'Cough & Cold',
    'Respiratory',
    'Allergy',
    'First Aid'
  ];

  // Filter products for health care
  let healthProducts = products.filter(p => 
    healthCareCategories.includes(p.category) || 
    p.tags.includes('health') || 
    p.tags.includes('wellness') ||
    p.tags.includes('medical')
  );

  // Search filter
  if (searchQuery) {
    healthProducts = healthProducts.filter(p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // Category filter state
  const [selectedCat, setSelectedCat] = useState('All');
  
  let filteredProducts = [...healthProducts];
  
  if (selectedCat !== 'All') {
    filteredProducts = filteredProducts.filter(p => p.category === selectedCat);
  }

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const categoriesList = ['All', 'Pain Relief', 'Fever', 'Cough & Cold', 'Allergy', 'Respiratory', 'First Aid'];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold border-l-4 border-green-600 pl-3">
          Health Care 🏥
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Your trusted source for quality healthcare products
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="flex max-w-md">
          <input
            type="text"
            placeholder="Search health products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 px-4 py-2 border rounded-l-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 dark:bg-gray-800 dark:border-gray-700 transition-all duration-300"
          />
          <button className="bg-green-600 text-white px-5 py-2 rounded-r-lg hover:bg-green-700 transition transform hover:scale-105">
            Search
          </button>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-3 mb-8">
        {categoriesList.map((cat, index) => (
          <button
            key={cat}
            onClick={() => setSelectedCat(cat)}
            className={`px-4 py-2 rounded-full transition-all duration-300 transform hover:scale-105 animate-slide-up ${
              selectedCat === cat
                ? 'bg-green-600 text-white shadow-md'
                : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Featured Banner */}
      <div className="bg-gradient-to-r from-green-500 to-green-700 rounded-2xl p-6 mb-8 text-white transform hover:scale-105 transition-all duration-500">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div>
            <h2 className="text-xl md:text-2xl font-bold">Special Offer!</h2>
            <p className="mt-1">Get upto 20% off on all health care products</p>
            <p className="text-sm mt-2">Use code: HEALTH20</p>
          </div>
          <div className="text-6xl mt-3 md:mt-0 animate-bounce">🏥</div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-4 text-gray-500 animate-fade-in">
        Showing {filteredProducts.length} health care products
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12 animate-fade-in">
          <div className="text-6xl mb-4 animate-bounce">🔍</div>
          <h2 className="text-xl font-semibold mb-2">No products found</h2>
          <p className="text-gray-500">Try searching with different keywords</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-slide-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <Link href={`/medicines/${product.id}`}>
                <div className="bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-900/50 dark:to-blue-900/50 rounded-xl h-32 flex items-center justify-center mb-3 cursor-pointer transition-transform duration-300 hover:scale-110">
                  <span className="text-5xl">
                    {product.category === 'Pain Relief' ? '💊' :
                     product.category === 'Cough & Cold' ? '🍯' :
                     product.category === 'Allergy' ? '🤧' :
                     product.category === 'First Aid' ? '🩹' : '🏥'}
                  </span>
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

              <div className="text-xs text-gray-500 mt-1">
                🚚 Delivery in {product.deliveryDays} days
              </div>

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

      {/* Health Tips Section */}
      <div className="mt-12 p-6 bg-green-50 dark:bg-gray-800 rounded-2xl transform hover:scale-[1.02] transition-all duration-500">
        <h2 className="text-xl font-bold mb-4">💡 Health Tips</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex gap-3 group cursor-pointer">
            <span className="text-2xl group-hover:animate-bounce">💧</span>
            <div>
              <h3 className="font-semibold">Stay Hydrated</h3>
              <p className="text-sm text-gray-500">Drink at least 8 glasses of water daily</p>
            </div>
          </div>
          <div className="flex gap-3 group cursor-pointer">
            <span className="text-2xl group-hover:animate-bounce">😴</span>
            <div>
              <h3 className="font-semibold">Sleep Well</h3>
              <p className="text-sm text-gray-500">Get 7-8 hours of quality sleep</p>
            </div>
          </div>
          <div className="flex gap-3 group cursor-pointer">
            <span className="text-2xl group-hover:animate-bounce">🥗</span>
            <div>
              <h3 className="font-semibold">Eat Healthy</h3>
              <p className="text-sm text-gray-500">Include fruits and vegetables in diet</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}