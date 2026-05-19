'use client';

import { useState } from 'react';
import Link from 'next/link';

interface CartSummaryProps {
  subtotal: number;
  shippingFee: number;
  totalItems: number;
  discount?: number;
  onApplyPromo?: (code: string) => void;
}

export default function CartSummary({ 
  subtotal, 
  shippingFee, 
  totalItems, 
  discount = 0,
  onApplyPromo 
}: CartSummaryProps) {
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');
  const [isApplying, setIsApplying] = useState(false);

  const grandTotal = subtotal + shippingFee - discount;

  const handleApplyPromo = () => {
    if (onApplyPromo && promoInput.trim()) {
      setIsApplying(true);
      onApplyPromo(promoInput);
      setAppliedPromo(promoInput);
      setPromoInput('');
      setTimeout(() => setIsApplying(false), 500);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 sticky top-24">
      <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
        Order Summary
      </h2>

      {/* Items Count */}
      <div className="flex justify-between py-3 text-gray-600 dark:text-gray-400">
        <span>Items ({totalItems})</span>
        <span>PKR {subtotal.toLocaleString()}</span>
      </div>

      {/* Shipping */}
      <div className="flex justify-between py-3 border-t border-gray-100 dark:border-gray-700 text-gray-600 dark:text-gray-400">
        <span>Shipping</span>
        <div>
          {shippingFee === 0 ? (
            <span className="text-green-600 font-medium">Free</span>
          ) : (
            <span>PKR {shippingFee.toLocaleString()}</span>
          )}
        </div>
      </div>

      {/* Free Shipping Threshold */}
      {shippingFee > 0 && (
        <div className="mt-2 mb-3">
          <div className="text-xs text-gray-500 mb-1">
            Add PKR {(2000 - subtotal).toLocaleString()} more for Free Shipping
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div 
              className="bg-green-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.min((subtotal / 2000) * 100, 100)}%` }}
            />
          </div>
        </div>
      )}

      {/* Discount */}
      {discount > 0 && (
        <div className="flex justify-between py-3 border-t border-gray-100 dark:border-gray-700 text-green-600">
          <span>Discount</span>
          <span>- PKR {discount.toLocaleString()}</span>
        </div>
      )}

      {/* Promo Code */}
      {onApplyPromo && (
        <div className="py-3 border-t border-gray-100 dark:border-gray-700">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Promo code"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              className="flex-1 px-3 py-2 text-sm border rounded-lg focus:outline-none focus:border-green-500 dark:bg-gray-700 dark:border-gray-600"
            />
            <button
              onClick={handleApplyPromo}
              disabled={isApplying || !promoInput.trim()}
              className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50 transition"
            >
              {isApplying ? '...' : 'Apply'}
            </button>
          </div>
          {appliedPromo && (
            <p className="text-xs text-green-600 mt-1">
              ✓ Promo code "{appliedPromo}" applied
            </p>
          )}
          <p className="text-xs text-gray-400 mt-2">
            Try: SAVE10 (10% off) | SAVE20 (20% off)
          </p>
        </div>
      )}

      {/* Total */}
      <div className="flex justify-between py-4 mt-2 border-t border-gray-200 dark:border-gray-700">
        <span className="text-lg font-bold text-gray-800 dark:text-white">Total</span>
        <span className="text-xl font-bold text-green-600">PKR {grandTotal.toLocaleString()}</span>
      </div>

      {/* Checkout Button */}
      <Link
        href="/checkout"
        className="w-full bg-green-600 text-white py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-green-700 transition mt-2"
      >
        Proceed to Checkout →
      </Link>

      {/* Payment Methods */}
      <div className="flex justify-center gap-3 mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
        <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded">Visa</span>
        <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded">MasterCard</span>
        <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded">COD</span>
        <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded">EasyPaisa</span>
      </div>
    </div>
  );
}