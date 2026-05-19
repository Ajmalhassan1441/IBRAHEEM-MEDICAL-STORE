'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { products } from './data/product';
import { useCart } from './context/CartContext';
import Hero from './components/Hero';
import Features from './components/Features';
import CategoryPills from './components/CategoryPills';
import ProductCard from './components/ProductCard';
import SearchBar from './components/SearchBar';

export default function HomePage() {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [mounted, setMounted] = useState(false);
  const [animatedCount, setAnimatedCount] = useState(0);

  // Filter products based on category
  const filteredProducts = products.filter((product) => {
    if (selectedCategory === 'all') return true;
    
    const categoryMap: { [key: string]: string } = {
      'pain-relief': 'Pain Relief',
      'vitamins': 'Vitamins',
      'allergy': 'Allergy',
      'antibiotic': 'Antibiotic',
      'cough-cold': 'Cough & Cold',
      'baby': 'Baby Care'
    };
    
    return product.category === categoryMap[selectedCategory];
  });

  // Featured products (pehle 8 products)
  const featuredProducts = products.slice(0, 8);

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  // Counting animation for featured products
  useEffect(() => {
    if (mounted) {
      let start = 0;
      const end = featuredProducts.length;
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
  }, [featuredProducts.length, mounted]);

  if (!mounted) {
    return null;
  }

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <Hero />

      {/* Features Section */}
      <Features />

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold border-l-4 border-green-600 pl-3">
            Shop by Category 📂
          </h2>
          <Link href="/medicines" className="text-green-600 hover:underline text-sm transition-transform hover:scale-105">
            View All →
          </Link>
        </div>
        
        {/* Category Pills Component */}
        <CategoryPills onSelect={handleCategorySelect} />
      </section>

      {/* Popular Products Section */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold border-l-4 border-green-600 pl-3">
            ⭐ Popular Products
          </h2>
          <Link href="/medicines" className="text-green-600 hover:underline text-sm transition-transform hover:scale-105">
            View All →
          </Link>
        </div>

        {/* Products Count Animation */}
        <div className="mb-4 text-sm text-gray-500">
          Showing <span className="font-bold text-green-600 text-lg">{animatedCount}</span> popular products
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
          {featuredProducts.map((product, index) => (
            <div
              key={product.id}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <ProductCard 
                product={product} 
                variant="default"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Price Range Filter Section */}
      <section className="max-w-7xl mx-auto px-4 py-6">
        <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-5 text-center transform hover:scale-[1.02] transition-all duration-500">
          <span className="font-semibold text-lg">💰 Price Range:</span>
          <div className="flex flex-wrap gap-3 justify-center mt-3">
            {['Under PKR 100', 'PKR 100-200', 'PKR 200-500', 'Above PKR 500'].map((range, index) => (
              <button 
                key={range} 
                className="px-4 py-1 bg-white dark:bg-gray-700 rounded-full text-sm hover:bg-green-100 dark:hover:bg-green-800 transition-all duration-300 transform hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {range}
              </button>
            ))}
          </div>
          <button className="mt-4 px-6 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition-all duration-300 transform hover:scale-105">
            Apply Filter
          </button>
        </div>
      </section>

      {/* Panadol Extra Spotlight */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-green-700">Panadol Extra</h3>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              For headaches, fever, body pain, toothaches & period pain.
            </p>
            <div className="flex items-center gap-2 mt-3">
              <span className="text-xl font-bold text-green-600">PKR 150</span>
              <span className="text-sm text-gray-400 line-through">PKR 180</span>
              <span className="text-xs text-red-500 animate-pulse">Save PKR 30</span>
            </div>
            <div className="flex gap-3 mt-4">
              <button className="px-6 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition-all duration-300 transform hover:scale-105">
                Add to Cart
              </button>
              <button className="px-6 py-2 border border-green-600 text-green-600 rounded-full hover:bg-green-50 transition-all duration-300 transform hover:scale-105">
                Buy Now
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-3">
              ✅ 1-2 Working Days | Cash on Delivery Available
            </p>
          </div>
          <div className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-xl p-4 transform hover:scale-[1.02] transition-all duration-300">
            <h4 className="font-semibold mb-2">Safe delivery of:</h4>
            <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-300">
              <li className="flex items-center gap-2 group hover:translate-x-2 transition-all duration-300">✔️ Headaches & Migraine</li>
              <li className="flex items-center gap-2 group hover:translate-x-2 transition-all duration-300">✔️ Muscle aches & back pain</li>
              <li className="flex items-center gap-2 group hover:translate-x-2 transition-all duration-300">✔️ Osteoarthritis pain</li>
              <li className="flex items-center gap-2 group hover:translate-x-2 transition-all duration-300">✔️ Cold & Flu symptoms</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-8 text-center text-white transform hover:scale-[1.02] transition-all duration-500">
          <h2 className="text-2xl font-bold mb-2">Subscribe to our Newsletter</h2>
          <p className="mb-4">Get latest updates on new products and special offers</p>
          <div className="flex max-w-md mx-auto gap-2">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-2 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-300 transition-all duration-300"
            />
            <button className="px-6 py-2 bg-white text-green-600 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}