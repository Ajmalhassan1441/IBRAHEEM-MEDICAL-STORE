'use client';

import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { Product } from '../types/indas';

interface ProductsGridProps {
  products: Product[];
  title?: string;
  columns?: 2 | 3 | 4;
  itemsPerPage?: number;
  showPagination?: boolean;
  emptyMessage?: string;
}

export default function ProductsGrid({ 
  products, 
  title, 
  columns = 4,
  itemsPerPage = 12,
  showPagination = false,
  emptyMessage = "No products found"
}: ProductsGridProps) {
  const [currentPage, setCurrentPage] = useState(1);

  // Grid columns classes
  const gridCols = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
  };

  // Pagination
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProducts = showPagination 
    ? products.slice(startIndex, endIndex) 
    : products;

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🔍</div>
        <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
          {emptyMessage}
        </h3>
        <p className="text-gray-500 dark:text-gray-400">
          Try adjusting your search or filter criteria
        </p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Header */}
      {title && (
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            {title}
          </h2>
        </div>
      )}

      {/* Products Grid */}
      <div className={gridCols[columns]}>
        {currentProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Pagination */}
      {showPagination && totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-1 rounded-lg border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 dark:hover:bg-gray-700 transition"
          >
            Previous
          </button>
          
          <span className="px-4 py-1 text-sm">
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-1 rounded-lg border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 dark:hover:bg-gray-700 transition"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}