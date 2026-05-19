'use client';

import Link from 'next/link';

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-green-50 to-green-100 dark:from-gray-800 dark:to-gray-900 py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-green-700 dark:text-green-400 mb-4">
          Your Health, Our Priority 💚
        </h2>
        <p className="text-gray-600 dark:text-gray-300 text-lg mb-4">
          100% original medicines delivered to your doorstep
        </p>
        <p className="text-orange-600 dark:text-orange-400 mb-6">
          🎉 Free Delivery on orders above PKR 2000 | Upto 20% OFF on Syrups & Vitamins
        </p>
        <Link
          href="/medicines"
          className="inline-block bg-green-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-green-700 transition transform hover:scale-105"
        >
          Shop Now ✨
        </Link>
      </div>
    </section>
  );
}