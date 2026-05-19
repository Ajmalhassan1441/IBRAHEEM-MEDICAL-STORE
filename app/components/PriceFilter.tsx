'use client';

import { useState } from 'react';

interface PriceFilterProps {
  onPriceChange?: (min: number, max: number) => void;
}

export default function PriceFilter({ onPriceChange }: PriceFilterProps) {
  const [selectedRange, setSelectedRange] = useState<string>('');

  const priceRanges = [
    { label: 'All', min: 0, max: Infinity },
    { label: 'Under PKR 100', min: 0, max: 100 },
    { label: 'PKR 100 - 200', min: 100, max: 200 },
    { label: 'PKR 200 - 500', min: 200, max: 500 },
    { label: 'PKR 500 - 1000', min: 500, max: 1000 },
    { label: 'Above PKR 1000', min: 1000, max: Infinity }
  ];

  const handleSelect = (range: typeof priceRanges[0]) => {
    setSelectedRange(range.label);
    if (onPriceChange) {
      onPriceChange(range.min, range.max);
    }
  };

  const handleClear = () => {
    setSelectedRange('');
    if (onPriceChange) {
      onPriceChange(0, Infinity);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-gray-800 dark:text-white">💰 Price Range</h3>
        {selectedRange && (
          <button
            onClick={handleClear}
            className="text-xs text-red-500 hover:text-red-600 transition"
          >
            Clear
          </button>
        )}
      </div>
      
      <div className="space-y-2">
        {priceRanges.map((range) => (
          <button
            key={range.label}
            onClick={() => handleSelect(range)}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${
              selectedRange === range.label
                ? 'bg-green-600 text-white'
                : 'bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
            }`}
          >
            {range.label}
          </button>
        ))}
      </div>
    </div>
  );
}