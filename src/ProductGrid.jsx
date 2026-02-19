import React from 'react';
import ProductCard from './ProductCard';

const ChevronRightIcon = ({ color = '#9ca3af', size = 10 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="m9 18 6-6-6-6" />
  </svg>
);

/**
 * ProductGrid
 * Props:
 *  - title    {string}  - section heading
 *  - products {Array}   - array of product objects for ProductCard
 */
export default function ProductGrid({ title, products }) {
  return (
    <div className="mt-12">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-[13px] font-bold text-gray-700 px-1">{title}</h3>
      </div>
      <div className="bg-white rounded-sm shadow-sm border border-gray-100 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 relative">
        {products.map((prod, idx) => (
          <ProductCard key={idx} {...prod} />
        ))}
        <button className="absolute -right-5 top-1/2 -translate-y-1/2 bg-white shadow-xl border border-gray-100 rounded-full w-10 h-10 flex items-center justify-center z-20 hover:scale-110 transition-transform">
          <ChevronRightIcon color="#333333" size={24} />
        </button>
      </div>
    </div>
  );
}