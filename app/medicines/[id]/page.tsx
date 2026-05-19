'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  ShoppingCart, 
  Heart, 
  Share2, 
  ChevronLeft, 
  Check, 
  Truck, 
  Shield, 
  Clock, 
  Star,
  Minus,
  Plus
} from 'lucide-react';
import { products, getProductById } from '../../data/product';
import { useCart } from '../../context/CartContext';
import { Product } from '../../types/indas';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart, isInCart } = useCart();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<string>('description');
  const [isWishlisted, setIsWishlisted] = useState<boolean>(false);
  const [addedToCart, setAddedToCart] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [mounted, setMounted] = useState(false);
  const [animatedPrice, setAnimatedPrice] = useState(0);

  // Fetch product by ID
  useEffect(() => {
    const id = params?.id as string;
    if (id) {
      const foundProduct = getProductById(id);
      if (foundProduct) {
        setProduct(foundProduct);
      }
      setLoading(false);
    }
  }, [params?.id]);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Counting animation for price
  useEffect(() => {
    if (mounted && product) {
      let start = 0;
      const end = product.price;
      const duration = 800;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setAnimatedPrice(end);
          clearInterval(timer);
        } else {
          setAnimatedPrice(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [product, mounted]);

  // Related products (same category)
  const relatedProducts: Product[] = product 
    ? products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)
    : [];

  const discountPercentage = product?.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleQuantityChange = (type: 'increase' | 'decrease') => {
    if (type === 'increase') {
      setQuantity(prev => prev + 1);
    } else {
      setQuantity(prev => (prev > 1 ? prev - 1 : 1));
    }
  };

  const handleAddToCart = () => {
    if (product && product.inStock) {
      addToCart(product, quantity);
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    }
  };

  const handleBuyNow = () => {
    if (product && product.inStock) {
      addToCart(product, quantity);
      router.push('/checkout');
    }
  };

  if (!mounted || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-500 animate-pulse">Loading product...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center animate-fade-in">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">🔍</div>
          <h1 className="text-2xl font-bold mb-2">Product Not Found</h1>
          <p className="text-gray-500 mb-6">The product you're looking for doesn't exist.</p>
          <Link href="/medicines" className="bg-green-600 text-white px-6 py-3 rounded-full hover:bg-green-700 transition transform hover:scale-105 inline-block">
            Back to Medicines
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in">
      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-green-600 mb-6 transition transform hover:-translate-x-1"
      >
        <ChevronLeft className="w-5 h-5" />
        Back
      </button>

      {/* Product Main Section */}
      <div className="flex flex-col lg:flex-row gap-8 mb-12">
        {/* Product Image */}
        <div className="lg:w-1/2">
          <div className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8 flex items-center justify-center transform hover:scale-105 transition-all duration-500">
            <div className="relative">
              <span className="text-8xl md:text-9xl animate-pulse">💊</span>
              {discountPercentage > 0 && (
                <div className="absolute -top-2 -right-2 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full animate-bounce">
                  -{discountPercentage}%
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="lg:w-1/2">
          {/* Category */}
          <div className="inline-block bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 px-3 py-1 rounded-full text-sm mb-3">
            {product.category}
          </div>

          {/* Title */}
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-2">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-sm text-gray-500">(128 reviews)</span>
            <span className="text-green-600 text-sm">★★★★★ 4.8</span>
          </div>

          {/* Price with Animation */}
          <div className="mb-4">
            <span className="text-3xl font-bold text-green-600">
              PKR {animatedPrice.toLocaleString()}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-lg text-gray-400 line-through ml-2">PKR {product.originalPrice}</span>
                <span className="text-green-600 text-sm ml-2">You save PKR {product.originalPrice - product.price}</span>
              </>
            )}
          </div>

          {/* Stock Status */}
          <div className="mb-4">
            {product.inStock ? (
              <div className="flex items-center gap-2 text-green-600">
                <Check className="w-5 h-5" />
                <span className="animate-pulse">In Stock</span>
              </div>
            ) : (
              <div className="text-red-500">Out of Stock</div>
            )}
          </div>

          {/* Description Short */}
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            {product.description}
          </p>

          {/* Quantity Selector */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-gray-700 dark:text-gray-300">Quantity:</span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleQuantityChange('decrease')}
                className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 flex items-center justify-center transition transform hover:scale-110"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-semibold text-lg w-8 text-center animate-fade-in">
                {quantity}
              </span>
              <button
                onClick={() => handleQuantityChange('increase')}
                className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 flex items-center justify-center transition transform hover:scale-110"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <span className="text-sm text-gray-500">Available: 100+</span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 mb-6">
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`flex-1 py-3 rounded-full font-semibold flex items-center justify-center gap-2 transition-all duration-300 transform hover:scale-105 ${
                product.inStock
                  ? 'bg-green-600 text-white hover:bg-green-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {addedToCart ? (
                <>
                  <Check className="w-5 h-5" />
                  Added to Cart
                </>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </>
              )}
            </button>
            
            <button
              onClick={handleBuyNow}
              disabled={!product.inStock}
              className={`flex-1 py-3 rounded-full font-semibold flex items-center justify-center gap-2 transition-all duration-300 transform hover:scale-105 ${
                product.inStock
                  ? 'bg-orange-600 text-white hover:bg-orange-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Buy Now
            </button>

            <button
              onClick={() => setIsWishlisted(!isWishlisted)}
              className="p-3 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition transform hover:scale-110"
            >
              <Heart className={`w-5 h-5 transition-all duration-300 ${isWishlisted ? 'fill-red-500 text-red-500 scale-110' : 'text-gray-600'}`} />
            </button>

            <button className="p-3 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition transform hover:scale-110">
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          {/* Delivery Info */}
          <div className="border-t border-gray-200 dark:border-gray-700 pt-4 space-y-3">
            <div className="flex items-center gap-3 text-sm group cursor-pointer">
              <Truck className="w-5 h-5 text-green-600 group-hover:animate-bounce" />
              <span>Delivery in {product.deliveryDays} working days</span>
            </div>
            <div className="flex items-center gap-3 text-sm group cursor-pointer">
              <Shield className="w-5 h-5 text-green-600 group-hover:animate-pulse" />
              <span>100% Authentic Product</span>
            </div>
            <div className="flex items-center gap-3 text-sm group cursor-pointer">
              <Clock className="w-5 h-5 text-green-600 group-hover:animate-spin" />
              <span>Order before 5PM for next day delivery</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="mb-12">
        <div className="flex border-b border-gray-200 dark:border-gray-700">
          {['description', 'details', 'reviews'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-medium transition-all duration-300 transform hover:scale-105 ${
                activeTab === tab
                  ? 'text-green-600 border-b-2 border-green-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="py-6 animate-fade-in">
          {activeTab === 'description' && (
            <div className="prose dark:prose-invert max-w-none">
              <p>{product.description}</p>
              <p className="mt-4">
                {product.name} is a trusted medicine used for {product.category.toLowerCase()}. 
                It provides effective relief and is recommended by healthcare professionals.
              </p>
              <h3 className="text-lg font-semibold mt-4">Key Benefits:</h3>
              <ul className="list-disc pl-5 mt-2">
                <li>Fast acting formula</li>
                <li>Trusted by doctors</li>
                <li>100% original medicine</li>
                <li>Affordable price</li>
              </ul>
            </div>
          )}

          {activeTab === 'details' && (
            <div className="space-y-3">
              <div className="flex py-2 border-b transform hover:translate-x-2 transition-all duration-300">
                <span className="w-32 font-semibold">Product Name:</span>
                <span>{product.name}</span>
              </div>
              <div className="flex py-2 border-b transform hover:translate-x-2 transition-all duration-300">
                <span className="w-32 font-semibold">Category:</span>
                <span>{product.category}</span>
              </div>
              <div className="flex py-2 border-b transform hover:translate-x-2 transition-all duration-300">
                <span className="w-32 font-semibold">Price:</span>
                <span>PKR {product.price}</span>
              </div>
              <div className="flex py-2 border-b transform hover:translate-x-2 transition-all duration-300">
                <span className="w-32 font-semibold">Delivery:</span>
                <span>{product.deliveryDays} working days</span>
              </div>
              <div className="flex py-2 border-b transform hover:translate-x-2 transition-all duration-300">
                <span className="w-32 font-semibold">Stock Status:</span>
                <span className="text-green-600">{product.inStock ? 'In Stock' : 'Out of Stock'}</span>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="text-center py-8">
              <div className="text-5xl mb-2 animate-bounce">⭐⭐⭐⭐⭐</div>
              <div className="text-2xl font-bold">4.8 out of 5</div>
              <p className="text-gray-500">Based on 128 reviews</p>
              <button className="mt-4 px-6 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition transform hover:scale-105">
                Write a Review
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Related Products</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {relatedProducts.map((relatedProduct, index) => (
              <Link key={relatedProduct.id} href={`/medicines/${relatedProduct.id}`}>
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="bg-gray-100 dark:bg-gray-700 rounded-xl h-32 flex items-center justify-center mb-3 transition-transform duration-300 hover:scale-110">
                    <span className="text-4xl">💊</span>
                  </div>
                  <h3 className="font-semibold hover:text-green-600 transition">{relatedProduct.name}</h3>
                  <p className="text-sm text-gray-500">{relatedProduct.category}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-bold text-green-600">PKR {relatedProduct.price}</span>
                    <span className="text-green-600">View →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}