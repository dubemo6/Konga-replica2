import React from 'react';
import kongaImage from './assets/konga.webp';

import Navbar from './navbar';
import Footer from './footer';
import Breadcrumb from './Breadcrumb';
import ProductDetail from './ProductDetail';
import ProductGrid from './productgrid';

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const BREADCRUMB_CRUMBS = [
  'Home',
  'Konga Fashion',
  'Women',
  'Dresses',
  'Sleeveless Skater Dress - Multicolour',
];

const PRODUCT_DATA = Array(5).fill({
  title: 'HP Sprocket Photo ',
  price: '28,500',
  oldPrice: '29,500',
  savings: '1,000',
  image: kongaImage,
});

const FEATURED_PRODUCT = {
  name: 'Apple iPhone X - 5.8" - 64GB ROM - 3GB RAM - White',
  code: '4725502',
  brand: 'Apple',
  price: '195,000',
  badgeLabel: 'Official Store',
};

// ---------------------------------------------------------------------------
// App
// ---------------------------------------------------------------------------

export default function App() {
  return (
    <div className="min-h-screen bg-[#f2f2f2] font-sans text-gray-800">
      <Navbar />

      <main className="max-w-[1300px] mx-auto p-4">
        <Breadcrumb crumbs={BREADCRUMB_CRUMBS} />

        <h2 className="text-xl font-bold mb-4 text-gray-900">Womens Dresses</h2>

        <ProductDetail product={FEATURED_PRODUCT} />

        <ProductGrid title="Similar Items You May Like" products={PRODUCT_DATA} />

        <div className="mb-12">
          <ProductGrid title="Other Popular Products" products={PRODUCT_DATA} />
        </div>
      </main>

      <Footer />
    </div>
  );
}