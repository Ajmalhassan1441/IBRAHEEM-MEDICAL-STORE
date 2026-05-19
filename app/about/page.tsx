'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AboutPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in">
      {/* Page Header */}
      <div className="mb-8 text-center">
        <h1 className="text-2xl md:text-3xl font-bold border-l-4 border-green-600 pl-3 inline-block">
          About Us 📖
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-3 max-w-2xl mx-auto">
          Learn more about Ibraheem Medical Store - your trusted partner in healthcare
        </p>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-8 mb-12 text-center transform hover:scale-[1.02] transition-all duration-500">
        <div className="max-w-3xl mx-auto">
          <div className="text-6xl mb-4 animate-bounce">🩺</div>
          <h2 className="text-2xl md:text-3xl font-bold text-green-700 dark:text-green-400 mb-4">
            Welcome to Ibraheem Medical Store
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Your health is our priority. We are committed to providing 100% original medicines 
            and healthcare products delivered right to your doorstep. With years of experience 
            in the pharmaceutical industry, we understand the importance of authentic medication.
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        {[
          { id: 1, icon: "👥", value: '50,000+', label: 'Happy Customers', color: 'bg-blue-100 dark:bg-blue-900/30' },
          { id: 2, icon: "🏆", value: '100%', label: 'Original Products', color: 'bg-green-100 dark:bg-green-900/30' },
          { id: 3, icon: "🚚", value: '24/7', label: 'Fast Delivery', color: 'bg-purple-100 dark:bg-purple-900/30' },
          { id: 4, icon: "⏰", value: '10+', label: 'Years Experience', color: 'bg-orange-100 dark:bg-orange-900/30' }
        ].map((stat, index) => (
          <div
            key={stat.id}
            className={`${stat.color} rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-slide-up`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="text-4xl mb-3">{stat.icon}</div>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Our Story Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span className="text-2xl">📖</span>
            Our Story
          </h3>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            Ibraheem Medical Store was founded with a simple mission: to make quality healthcare 
            accessible to everyone. Starting as a small local pharmacy, we have grown into a 
            trusted online medical store serving thousands of satisfied customers across Pakistan.
          </p>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Our journey began with a commitment to authenticity and customer care, values that 
            continue to guide us today. We believe that everyone deserves access to genuine 
            medicines without compromise.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span className="text-2xl">🎯</span>
            Our Mission
          </h3>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            To provide convenient access to authentic healthcare products with fast, reliable 
            delivery, ensuring that every customer receives the best possible care and service.
          </p>
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2 mt-6">
            <span className="text-2xl">👁️</span>
            Our Vision
          </h3>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            To become Pakistan's most trusted online medical store, setting new standards for 
            quality, authenticity, and customer service in the healthcare industry.
          </p>
        </div>
      </div>

      {/* Our Values Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-center mb-8">
          <span className="border-l-4 border-green-600 pl-3 inline-block">Our Core Values 💚</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
          {[
            { icon: "❤️", title: 'Customer First', description: 'We prioritize our customers health and satisfaction above everything else.' },
            { icon: "🛡️", title: '100% Authentic', description: 'All products are verified and sourced directly from manufacturers.' },
            { icon: "⭐", title: 'Quality Assurance', description: 'Strict quality control measures at every step.' },
            { icon: "✅", title: 'Trust & Transparency', description: 'Complete transparency in pricing and product information.' }
          ].map((value, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-4xl mb-3">{value.icon}</div>
              <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-8 mb-12">
        <h2 className="text-2xl font-bold text-center mb-8">Why Choose Us? 🌟</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: "✅", title: "100% Authentic Products", desc: "All medicines are genuine and sourced from authorized distributors" },
            { icon: "🚚", title: "Fast & Reliable Delivery", desc: "Free delivery on orders above PKR 2000" },
            { icon: "🔒", title: "Secure Payment", desc: "Multiple payment options with cash on delivery" },
            { icon: "📞", title: "24/7 Customer Support", desc: "We're always here to help you" },
            { icon: "💊", title: "Wide Product Range", desc: "Thousands of medicines and healthcare products" },
            { icon: "🔄", title: "Easy Returns", desc: "7-day return policy for your peace of mind" }
          ].map((item, index) => (
            <div key={index} className="flex gap-3 group cursor-pointer">
              <div className="text-green-600 text-2xl group-hover:animate-bounce">{item.icon}</div>
              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-8 text-center text-white transform hover:scale-[1.02] transition-all duration-500">
        <h2 className="text-2xl font-bold mb-4">Ready to Experience Better Healthcare?</h2>
        <p className="mb-6">Shop with confidence and get your medicines delivered to your doorstep</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/medicines"
            className="px-6 py-3 bg-white text-green-600 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
          >
            Shop Now
          </Link>
          <Link
            href="/contact"
            className="px-6 py-3 border border-white rounded-full font-semibold hover:bg-white/10 transition-all duration-300 transform hover:scale-105"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}