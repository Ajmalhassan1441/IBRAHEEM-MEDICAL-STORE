'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Product } from '../types/indas';

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'compact';
}

export default function ProductCard({ product, variant = 'default' }: ProductCardProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
      {/* Product Image */}
      <Link href={`/medicines/${product.id}`}>
        <div className="bg-gray-100 dark:bg-gray-700 rounded-xl h-32 flex items-center justify-center mb-3 cursor-pointer">
          <span className="text-5xl">💊</span>
        </div>
      </Link>

      {/* Product Info */}
      <Link href={`/medicines/${product.id}`}>
        <h3 className={`font-semibold text-gray-800 dark:text-white hover:text-green-600 transition line-clamp-1 ${variant === 'compact' ? 'text-sm' : 'text-base'}`}>
          {product.name}
        </h3>
      </Link>
      
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{product.category}</p>

      {/* Price */}
      <div className="flex items-center gap-2 mt-2">
        <span className={`font-bold text-green-600 ${variant === 'compact' ? 'text-base' : 'text-xl'}`}>
          PKR {product.price}
        </span>
        {product.originalPrice && (
          <span className={`text-gray-400 line-through ${variant === 'compact' ? 'text-xs' : 'text-sm'}`}>
            PKR {product.originalPrice}
          </span>
        )}
      </div>

      {/* Stock Status */}
      <div className="text-xs mt-1">
        {product.inStock ? (
          <span className="text-green-600">✅ In Stock</span>
        ) : (
          <span className="text-red-500">❌ Out of Stock</span>
        )}
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        disabled={!product.inStock}
        className={`w-full mt-3 py-2 rounded-full font-medium text-sm transition ${
          product.inStock
            ? 'bg-green-600 text-white hover:bg-green-700'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        {added ? '✓ Added to Cart' : '🛒 Add to Cart'}
      </button>
    </div>
  );
}