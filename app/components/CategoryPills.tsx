'use client';

import { useState } from 'react';

interface CategoryPillsProps {
  onSelect?: (category: string) => void;
}

export default function CategoryPills({ onSelect }: CategoryPillsProps) {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Medicines', icon: '💊' },
    { id: 'pain-relief', name: 'Pain Relief', icon: '🩹' },
    { id: 'vitamins', name: 'Vitamins', icon: '💪' },
    { id: 'allergy', name: 'Allergy', icon: '🤧' },
    { id: 'antibiotic', name: 'Antibiotic', icon: '💊' },
    { id: 'cough-cold', name: 'Cough & Cold', icon: '🤒' },
    { id: 'diabetes', name: 'Diabetes', icon: '🩸' },
    { id: 'bp', name: 'Blood Pressure', icon: '❤️' },
    { id: 'stomach', name: 'Stomach Care', icon: '🤢' },
    { id: 'skin', name: 'Skin Care', icon: '🧴' },
    { id: 'baby', name: 'Baby Care', icon: '👶' },
    { id: 'herbal', name: 'Herbal', icon: '🌿' }
  ];

  const handleClick = (categoryId: string) => {
    setActiveCategory(categoryId);
    if (onSelect) {
      onSelect(categoryId);
    }
  };

  return (
    <div className="w-full overflow-x-auto pb-2">
      <div className="flex gap-2 md:gap-3 min-w-max md:min-w-0 flex-wrap">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => handleClick(category.id)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium
              transition-all duration-200 whitespace-nowrap
              ${activeCategory === category.id 
                ? 'bg-green-600 text-white shadow-md' 
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }
            `}
          >
            <span>{category.icon}</span>
            <span>{category.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}