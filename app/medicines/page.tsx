'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { products, getProductsBySearch, getProductsByPriceRange } from '../data/product';
import { useCart } from '../context/CartContext';

export default function MedicinesPage() {
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState('All');
  const [sortBy, setSortBy] = useState('popularity');
  const [mounted, setMounted] = useState(false);
  const [animatedCount, setAnimatedCount] = useState(0);

  // Get unique categories
  const categories = ['All', ...new Set(products.map(p => p.category))];

  useEffect(() => {
    setMounted(true);
  }, []);

  // Filter products
  let filteredProducts = [...products];

  // Search filter
  if (searchQuery) {
    filteredProducts = getProductsBySearch(searchQuery);
  }

  // Category filter
  if (selectedCategory !== 'All') {
    filteredProducts = filteredProducts.filter(p => p.category === selectedCategory);
  }

  // Price range filter
  if (priceRange !== 'All') {
    switch (priceRange) {
      case 'Under PKR 100':
        filteredProducts = getProductsByPriceRange(0, 100);
        break;
      case 'PKR 100-200':
        filteredProducts = getProductsByPriceRange(100, 200);
        break;
      case 'PKR 200-500':
        filteredProducts = getProductsByPriceRange(200, 500);
        break;
      case 'Above PKR 500':
        filteredProducts = getProductsByPriceRange(500, 100000);
        break;
    }
  }

  // Sort products
  switch (sortBy) {
    case 'price-low':
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case 'name':
      filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      break;
  }

  // Counting animation for product count
  useEffect(() => {
    if (mounted) {
      let start = 0;
      const end = filteredProducts.length;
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
  }, [filteredProducts.length, mounted]);

  if (!mounted) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in">
      {/* Page Header */}
      <h1 className="text-2xl md:text-3xl font-bold mb-6 border-l-4 border-green-600 pl-3">
        All Medicines 💊
      </h1>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="flex max-w-md">
          <input
            type="text"
            placeholder="Search medicines..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 px-4 py-2 border rounded-l-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 dark:bg-gray-800 dark:border-gray-700 transition-all duration-300"
          />
          <button className="bg-green-600 text-white px-5 py-2 rounded-r-lg hover:bg-green-700 transition transform hover:scale-105">
            Search
          </button>
        </div>
      </div>

      {/* Filters Row */}
      <div className="flex flex-wrap gap-4 mb-8 p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl animate-slide-up">
        {/* Category Filter */}
        <div className="flex-1 min-w-[150px]">
          <label className="block text-sm font-medium mb-1">Category</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-green-500 dark:bg-gray-700 dark:border-gray-600 transition-all duration-300"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Price Range Filter */}
        <div className="flex-1 min-w-[150px]">
          <label className="block text-sm font-medium mb-1">Price Range</label>
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-green-500 dark:bg-gray-700 dark:border-gray-600 transition-all duration-300"
          >
            <option value="All">All</option>
            <option value="Under PKR 100">Under PKR 100</option>
            <option value="PKR 100-200">PKR 100 - 200</option>
            <option value="PKR 200-500">PKR 200 - 500</option>
            <option value="Above PKR 500">Above PKR 500</option>
          </select>
        </div>

        {/* Sort By */}
        <div className="flex-1 min-w-[150px]">
          <label className="block text-sm font-medium mb-1">Sort By</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-green-500 dark:bg-gray-700 dark:border-gray-600 transition-all duration-300"
          >
            <option value="popularity">Popularity</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>
      </div>

      {/* Results Count with Animation */}
      <div className="mb-4 text-gray-500 animate-fade-in">
        Showing <span className="font-bold text-green-600 text-lg">{animatedCount}</span> products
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
              style={{ animationDelay: `${index * 0.02}s` }}
            >
              {/* Product Image */}
              <Link href={`/medicines/${product.id}`}>
                <div className="bg-gray-100 dark:bg-gray-700 rounded-xl h-32 flex items-center justify-center mb-3 cursor-pointer transition-transform duration-300 hover:scale-110">
                  <span className="text-5xl">💊</span>
                </div>
              </Link>

              {/* Product Info */}
              <Link href={`/medicines/${product.id}`}>
                <h3 className="font-semibold text-lg hover:text-green-600 transition line-clamp-1">
                  {product.name}
                </h3>
              </Link>
              <p className="text-sm text-gray-500 dark:text-gray-400">{product.category}</p>

              {/* Price */}
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xl font-bold text-green-600">PKR {product.price}</span>
                {product.originalPrice && (
                  <span className="text-sm text-gray-400 line-through">
                    PKR {product.originalPrice}
                  </span>
                )}
              </div>

              {/* In Stock */}
              <div className="text-xs mt-1">
                {product.inStock ? (
                  <span className="text-green-600 animate-pulse">✅ In Stock</span>
                ) : (
                  <span className="text-red-500">❌ Out of Stock</span>
                )}
              </div>

              {/* Add to Cart Button */}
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