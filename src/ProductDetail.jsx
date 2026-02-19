import React, { useState } from 'react';
import bitmapImage from './assets/Bitmap.png';
import lifeImage from './assets/life.svg';
import Button from './button';

const HeartIcon = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="#FFFFFF" stroke="none">
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);

const TABS = ['Overview', 'Description', 'Box Content', 'Shipping', 'Warranty', 'Return Policy', 'Reviews'];

const TRUST_BADGES = [
  'Pickup & Pay on Collection Available',
  'You break it, we fix it',
  'Konga Warehouse',
  'Pay on Delivery Available',
];

/**
 * ProductDetail
 * Props:
 *  - product {object}
 *    - name       {string}
 *    - code       {string}
 *    - brand      {string}
 *    - price      {string}
 *    - image      {string} - defaults to bitmapImage
 *    - badgeLabel {string} - e.g. "Official Store"
 */
export default function ProductDetail({ product = {} }) {
  const [activeTab, setActiveTab] = useState('Overview');
  const [quantity, setQuantity] = useState(1);

  const {
    name = 'Apple iPhone X - 5.8" - 64GB ROM - 3GB RAM - White',
    code = '4725502',
    brand = 'Apple',
    price = '195,000',
    image = bitmapImage,
    badgeLabel = 'Official Store',
  } = product;

  return (
    <>
      {/* Main Product Card */}
      <div className="bg-white p-8 rounded-sm shadow-sm flex flex-col md:flex-row gap-10">
        {/* Image */}
        <div className="md:w-[45%] flex items-center justify-center p-6 bg-white">
          <img src={image} alt={name} className="max-h-[500px] w-auto object-contain" />
        </div>

        {/* Info */}
        <div className="md:w-[55%]">
          {/* Badges */}
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-[#ff990011] text-[#ff9900] text-[10px] px-2 py-0.5 font-bold uppercase border border-[#ff990033] rounded-sm">
              {badgeLabel}
            </span>
            <div
              style={{ width: '110px', height: '21.4px', borderRadius: '3px' }}
              className="border border-[#fef2f9] bg-[#fef2f9] flex items-center justify-center"
            >
              <img src={lifeImage} alt="KongaNow" className="w-full h-full object-contain" />
            </div>
          </div>

          <h3 className="text-xl font-bold mb-2 text-gray-800 leading-tight">{name}</h3>
          <p className="text-[11px] text-gray-400 mb-4">
            Product Code: <span className="text-[#008d33] font-medium">{code}</span> | Brand:{' '}
            <span className="text-[#008d33] font-medium">{brand}</span>
          </p>

          <hr className="border-gray-100 mb-6" />

          <div className="text-[28px] font-bold mb-6 text-gray-900">₦{price}</div>

          {/* Quantity + Bulk */}
          <div className="flex flex-col gap-4 mb-8">
            <div className="flex items-center">
              <span className="text-[11px] font-bold text-gray-500 mr-3">Quantity:</span>
              <div className="flex items-center border border-gray-200 rounded overflow-hidden">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="!rounded-none border-r border-gray-100 w-8 h-8 !px-0 text-gray-400"
                >
                  -
                </Button>
                <span className="w-10 h-8 flex items-center justify-center text-sm font-bold">{quantity}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="!rounded-none border-l border-gray-100 w-8 h-8 !px-0 text-gray-400"
                >
                  +
                </Button>
              </div>
            </div>
            <div className="text-[10px] leading-tight">
              <span className="text-[#ed017f] font-medium">Call us for Bulk Purchases:</span>
              <br />
              <span className="font-bold text-[#ed017f] text-[11px]">07080635700</span>
            </div>
          </div>

          {/* CTA */}
          <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
            <Button variant="primary" size="lg" className="w-[420px]">
              Add to Cart
            </Button>
            <div className="flex items-center gap-2 cursor-pointer">
              <Button variant="icon" className="w-[50px] h-[50px] !p-0 !rounded-full">
                <HeartIcon />
              </Button>
              <span className="text-[11px] text-gray-400 font-bold whitespace-nowrap">Save For Later</span>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-[11px] mt-10 text-gray-600 border-t border-gray-100 pt-6">
            {TRUST_BADGES.map((badge) => (
              <div key={badge} className="flex items-center gap-3">
                <div className="w-5 h-5 bg-[#ed017f11] flex items-center justify-center rounded-sm">
                  <div className="w-2 h-2 rounded-full bg-[#ed017f]"></div>
                </div>
                {badge}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-8 bg-white border border-gray-100 shadow-sm">
        <div className="flex border-b border-gray-100 overflow-x-auto bg-white">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-4 text-[11px] font-bold uppercase tracking-wider transition-all border-b-2 whitespace-nowrap ${
                activeTab === tab ? 'border-[#ed017f] text-[#ed017f]' : 'border-transparent text-gray-500'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="p-8 text-[12px] text-gray-600 leading-relaxed font-medium min-h-[150px]">
          {activeTab === 'Overview' ? (
            <>
              <p className="mb-4 font-bold text-gray-800 italic">
                ADDT clothings also known as ADDTLO SHE is 100% committed to satisfy our client with the best of the best wears. Order yours NOW!
              </p>
              <p className="mb-4">
                This Dress is 100% Nigerian made and naija inspired. Our branded clothes is a fashionable look for both male and female. So, step up in style with this clothing from ADDT. Our brand is designed to make a perfect addition to your wardrobe collection. Hurry now today and get yours!
              </p>
              <p>A unique brand that gets you inspired. Our attention to detail and the quality of our products put us at the very top of the fashion industry.</p>
            </>
          ) : (
            <div className="text-gray-400 italic">Details for {activeTab} section...</div>
          )}
        </div>
      </div>
    </>
  );
}