import React from 'react';
import groupImage from './assets/Group.png';
import Button from './button';

const Icons = {
  Search: ({ size = 20 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
    </svg>
  ),
  ShoppingCart: ({ size = 18 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/>
      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
    </svg>
  ),
  ChevronDown: ({ size = 14 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 9 6 6 6-6"/>
    </svg>
  ),
  Menu: () => (
    <svg width="18" height="12" viewBox="0 0 18 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 12H18V10H0V12ZM0 7H18V5H0V7ZM0 0V2H18V0H0Z" fill="white"/>
    </svg>
  ),
};

const NAV_CATEGORIES = [
  'Phones & Tablets',
  'Computers & Accessories',
  'Fashion',
  'Electronics',
  'Home & Kitchen',
  'Baby, Kids & Toys',
  'Sports & Fitness',
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-[#ed017f] text-white py-3 px-6 flex items-center justify-between">
        <div className="flex items-center gap-10">
          {groupImage && (
            <img src={groupImage} alt="Konga Logo" className="w-24 h-auto object-contain" />
          )}
          <div className="hidden md:flex gap-5 text-sm font-medium">
            <span className="hover:opacity-80 cursor-pointer">Store Locator</span>
            <span className="flex items-center gap-1 hover:opacity-80 cursor-pointer">
              Help <Icons.ChevronDown />
            </span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl mx-12 hidden md:block">
          <div className="relative flex items-center shadow-sm">
            <input
              type="text"
              placeholder="Search for products, brands and categories..."
              className="w-full py-2.5 px-5 rounded-l-[4px] text-black outline-none placeholder:text-gray-400 text-sm h-10 border-none"
            />
            <Button
              variant="ghost"
              size="md"
              aria-label="Search"
              className="!rounded-l-none !rounded-r-[4px] h-10 px-5 !bg-[#ff9900] hover:!bg-[#e68a00]"
            >
              <Icons.Search />
            </Button>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-8 text-[13px] font-bold">
          <span className="cursor-pointer hover:opacity-80">Sell On Konga</span>
          <span className="cursor-pointer hover:opacity-80">Login / Signup</span>
          <div className="bg-[#008d33] flex items-center gap-3 py-2 px-5 rounded-[4px] cursor-pointer hover:bg-green-700 shadow-sm">
            <Icons.ShoppingCart />
            <span>My Cart</span>
            <span className="bg-white text-[#008d33] px-2 py-0.5 rounded-sm text-[11px] font-black">0</span>
          </div>
        </div>
      </div>

      {/* Category Bar */}
      <div className="bg-[#941c5a] text-white text-[11px] font-bold uppercase py-3 px-6 flex items-center overflow-x-auto whitespace-nowrap scrollbar-hide">
        <div className="flex gap-8 items-center">
          <span className="flex items-center gap-2 cursor-pointer mr-4">
            All Categories <Icons.Menu />
          </span>
          {NAV_CATEGORIES.map((cat) => (
            <span key={cat} className="cursor-pointer opacity-90 hover:opacity-100">
              {cat}
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}