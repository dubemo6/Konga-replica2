import React, { useState } from 'react';

function App() {
  const [activeTab, setActiveTab] = useState('Overview');

  // ICONS - Explicitly forced colors for visibility
  const Icons = {
    Search: ({ size = 20 }) => (
      <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
    ),
    ShoppingCart: ({ size = 18 }) => (
      <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
    ),
    ChevronDown: ({ size = 14 }) => (
      <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
    ),
    ChevronRight: ({ color = "#9ca3af", size = 10 }) => (
      <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
    ),
    Star: ({ fill = "#facd31", size = 9 }) => (
      <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
    ),
    Heart: ({ size = 24 }) => (
      <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="#FFFFFF" stroke="none"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
    ),
    Menu: () => (
        <svg width="18" height="12" viewBox="0 0 18 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 12H18V10H0V12ZM0 7H18V5H0V7ZM0 0V2H18V0H0Z" fill="white"/></svg>
    )
  };

  const ProductCard = ({ title, price, oldPrice, savings, image, tag }) => (
    <div className="bg-white p-4 border-r border-b border-gray-100 relative hover:shadow-lg transition-shadow cursor-pointer group flex flex-col min-h-[380px]">
      {tag && (
        <span className={`absolute top-0 left-0 text-[10px] font-bold text-white px-2 py-0.5 z-10 ${tag.includes('-') || tag === 'SALE' ? 'bg-[#ed017f]' : 'bg-[#008d33]'}`}>
          {tag}
        </span>
      )}
      <div className="h-44 flex items-center justify-center mb-4 pt-4">
        <img src={image} alt={title} className="max-h-full object-contain" />
      </div>
      <div className="flex flex-col flex-1">
        <h4 className="text-[11px] text-gray-700 leading-tight mb-2 h-8 line-clamp-2">{title}</h4>
        <div className="text-sm font-bold">₦{price}</div>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-[10px] text-gray-400 line-through font-normal">₦{oldPrice}</span>
        </div>
        <div className="text-[10px] text-[#008d33] font-medium mt-0.5">You Save ₦{savings}</div>
        
        <div className="mt-auto pt-3">
            <div className="flex items-center gap-0.5 mb-1">
            {[...Array(5)].map((_, i) => <Icons.Star key={i} />)}
            <span className="text-[9px] text-gray-400 ml-1 font-medium">(1,332 Reviews)</span>
            </div>
            <div className="text-[9px] text-gray-400 font-medium text-right uppercase">26 sold</div>
        </div>
      </div>
    </div>
  );

  const productData = [
    { title: "HP Sprocket Photo Printer - Black +10 Free Zinc Sticky Paper", price: "28,500", oldPrice: "29,500", savings: "1,000", tag: null, image: "https://m.media-amazon.com/images/I/71XmbeHh+YL._AC_SL1500_.jpg" },
    { title: "HP Sprocket Photo Printer - Black +10 Free Zinc Sticky Paper", price: "28,500", oldPrice: "29,500", savings: "1,000", tag: "NEW", image: "https://m.media-amazon.com/images/I/71R2o5-kQGL._AC_SL1500_.jpg" },
    { title: "HP Sprocket Photo Printer - Black +10 Free Zinc Sticky Paper", price: "28,500", oldPrice: "29,500", savings: "1,000", tag: null, image: "https://m.media-amazon.com/images/I/61Wf7vS2WPL._AC_SL1000_.jpg" },
    { title: "HP Sprocket Photo Printer - Black +10 Free Zinc Sticky Paper", price: "28,500", oldPrice: "29,500", savings: "1,000", tag: "-2% OFF", image: "https://m.media-amazon.com/images/I/61W8u3F-YAL._AC_SL1500_.jpg" },
    { title: "HP Sprocket Photo Printer - Black +10 Free Zinc Sticky Paper", price: "28,500", oldPrice: "29,500", savings: "1,000", tag: "SALE", image: "https://m.media-amazon.com/images/I/71R2o5-kQGL._AC_SL1500_.jpg" },
  ];

  return (
    <div className="min-h-screen bg-[#f2f2f2] font-sans text-gray-800">
      
      {/* PRIMARY HEADER */}
      <header className="sticky top-0 z-50">
        <div className="bg-[#ed017f] text-white py-3 px-6 flex items-center justify-between">
          <div className="flex items-center gap-10">
            {/* LOGO SPACE FOR IMAGE */}
            <div 
              style={{ width: '110px', height: '21.4px', borderRadius: '3px' }}
              className="border border-white/30 flex items-center justify-center bg-white/10"
            >
                <span className="text-[8px] opacity-50 uppercase">Logo Image</span>
            </div>
            <div className="hidden md:flex gap-5 text-sm font-medium">
              <span className="hover:opacity-80 cursor-pointer">Store Locator</span>
              <span className="flex items-center gap-1 hover:opacity-80 cursor-pointer">Help <Icons.ChevronDown /></span>
            </div>
          </div>
          
          <div className="flex-1 max-w-2xl mx-12 hidden md:block">
            <div className="relative flex items-center shadow-sm">
              <input 
                type="text" 
                placeholder="Search for products, brands and categories..." 
                className="w-full py-2.5 px-5 rounded-l-[4px] text-black outline-none placeholder:text-gray-400 text-sm h-10 border-none"
              />
              <button 
                className="h-10 px-5 rounded-r-[4px] flex items-center justify-center bg-[#ff9900] transition-colors hover:bg-[#e68a00]"
                aria-label="Search"
              >
                <Icons.Search /> 
              </button>
            </div>
          </div>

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
        
        {/* SUB NAV BAR */}
        <div className="bg-[#941c5a] text-white text-[11px] font-bold uppercase py-3 px-6 flex items-center overflow-x-auto whitespace-nowrap scrollbar-hide">
          <div className="flex gap-8 items-center">
            <span className="flex items-center gap-2 cursor-pointer mr-4">
              <Icons.Menu />
              All Categories
            </span>
            <span className="cursor-pointer opacity-90 hover:opacity-100">Phones & Tablets</span>
            <span className="cursor-pointer opacity-90 hover:opacity-100">Computers & Accessories</span>
            <span className="cursor-pointer opacity-90 hover:opacity-100">Fashion</span>
            <span className="cursor-pointer opacity-90 hover:opacity-100">Electronics</span>
            <span className="cursor-pointer opacity-90 hover:opacity-100">Home & Kitchen</span>
            <span className="cursor-pointer opacity-90 hover:opacity-100">Baby, Kids & Toys</span>
            <span className="cursor-pointer opacity-90 hover:opacity-100">Sports & Fitness</span>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="max-w-[1300px] mx-auto p-4">
        
        {/* BREADCRUMBS */}
        <div className="flex items-center gap-2 text-[10px] text-gray-500 mb-2 py-2">
          <span>Home</span> <Icons.ChevronRight />
          <span>Konga Fashion</span> <Icons.ChevronRight />
          <span>Women</span> <Icons.ChevronRight />
          <span>Dresses</span> <Icons.ChevronRight />
          <span className="text-gray-400">Sleeveless Skater Dress - Multicolour</span>
        </div>

        <h2 className="text-xl font-bold mb-4 text-gray-900">Womens Dresses</h2>

        {/* PRODUCT DETAIL CARD */}
        <div className="bg-white p-8 rounded-sm shadow-sm flex flex-col md:flex-row gap-10">
          
          <div className="md:w-[45%] flex items-center justify-center p-6 bg-white">
            <img 
              src="https://images.unsplash.com/photo-1510557880182-3d4d3cba3f21?q=80&w=1000&auto=format&fit=crop" 
              alt="Apple iPhone X" 
              className="max-h-[500px] w-auto object-contain"
            />
          </div>

          <div className="md:w-[55%]">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-[#ff990011] text-[#ff9900] text-[10px] px-2 py-0.5 font-bold uppercase border border-[#ff990033] rounded-sm">Official Store</span>
              
              {/* KONGANOW IMAGE SPACE */}
              <div 
                style={{ width: '110px', height: '21.4px', borderRadius: '3px' }}
                className="border border-[#ed017f33] bg-[#ed017f11] flex items-center justify-center"
              >
                  <span className="text-[7px] text-[#ed017f] font-bold uppercase">KongaNow Image</span>
              </div>
            </div>
            
            <h3 className="text-xl font-bold mb-2 text-gray-800 leading-tight">Apple iPhone X - 5.8" - 64GB ROM - 3GB RAM - White</h3>
            <p className="text-[11px] text-gray-400 mb-4">Product Code: <span className="text-[#008d33] font-medium">4725502</span> | Brand: <span className="text-[#008d33] font-medium">Apple</span></p>
            
            <hr className="border-gray-100 mb-6" />
            
            <div className="text-[28px] font-bold mb-6 text-gray-900">₦195,000</div>
            
            <div className="flex items-center gap-8 mb-8">
              <div className="flex items-center">
                <span className="text-[11px] font-bold text-gray-500 mr-3">Quantity:</span>
                <div className="flex items-center border border-gray-200 rounded overflow-hidden">
                    <button className="w-8 h-8 flex items-center justify-center text-gray-400 border-r border-gray-100 hover:bg-gray-50">-</button>
                    <span className="w-10 h-8 flex items-center justify-center text-sm font-bold">1</span>
                    <button className="w-8 h-8 flex items-center justify-center text-gray-400 border-l border-gray-100 hover:bg-gray-50">+</button>
                </div>
              </div>
              <div className="text-[10px] leading-tight border-l pl-4 border-gray-100">
                <span className="text-[#ed017f] font-medium">Call us for Bulk Purchases:</span> <br />
                <span className="font-bold text-[#ed017f] text-[11px]">07080635700</span>
              </div>
            </div>

            {/* ACTION BUTTONS - FIXED COLORS */}
            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button 
                className="text-white font-bold rounded-[6px] flex items-center justify-center shadow-md hover:bg-[#4ea176] transition-colors"
                style={{ 
                    backgroundColor: '#5cb887',
                    width: '420px',
                    height: '56px',
                    fontSize: '20px'
                }}
              >
                Add to Cart
              </button>
              
              <div className="flex items-center gap-2 group cursor-pointer">
                <div className="bg-[#9c9c9c] w-[50px] h-[50px] rounded-full flex items-center justify-center shadow-inner group-hover:bg-[#8c8c8c] transition-colors">
                  <Icons.Heart />
                </div>
                <span className="text-[11px] text-gray-400 font-bold whitespace-nowrap">Save For Later</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-[11px] mt-10 text-gray-600 border-t border-gray-100 pt-6">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-[#ed017f11] flex items-center justify-center rounded-sm">
                   <div className="w-2 h-2 rounded-full bg-[#ed017f]"></div>
                </div> 
                Pickup & Pay on Collection Available
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-[#ed017f11] flex items-center justify-center rounded-sm">
                   <div className="w-2 h-2 rounded-full bg-[#ed017f]"></div>
                </div> 
                You break it, we fix it
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-[#ed017f11] flex items-center justify-center rounded-sm">
                   <div className="w-2 h-2 rounded-full bg-[#ed017f]"></div>
                </div> 
                Konga Warehouse
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-[#ed017f11] flex items-center justify-center rounded-sm">
                   <div className="w-2 h-2 rounded-full bg-[#ed017f]"></div>
                </div> 
                Pay on Delivery Available
              </div>
            </div>
          </div>
        </div>

        {/* TABS COMPONENT */}
        <div className="mt-8 bg-white border border-gray-100 shadow-sm">
          <div className="flex border-b border-gray-100 overflow-x-auto bg-white">
            {['Overview', 'Description', 'Box Content', 'Shipping', 'Warranty', 'Return Policy', 'Reviews'].map((tab) => (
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
            {activeTab === 'Overview' && (
              <>
                <p className="mb-4 font-bold text-gray-800 italic">ADDT clothings also known as ADDTLO SHE is 100% committed to satisfy our client with the best of the best wears. Order yours NOW!</p>
                <p className="mb-4">This Dress is 100% Nigerian made and naija inspired. Our branded clothes is a fashionable look for both male and female. So, step up in style with this clothing from ADDT. Our brand is designed to make a perfect addition to your wardrobe collection. Hurry now today and get yours!</p>
                <p>A unique brand that gets you inspired. Our attention to detail and the quality of our products put us at the very top of the fashion industry.</p>
              </>
            )}
            {activeTab !== 'Overview' && <div className="text-gray-400 italic">Details for {activeTab} section...</div>}
          </div>
        </div>

        {/* SIMILAR ITEMS SECTION */}
        <div className="mt-12">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[13px] font-bold text-gray-700 px-1">Similar Items You May Like</h3>
          </div>
          <div className="bg-white rounded-sm shadow-sm border border-gray-100 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 relative">
            {productData.map((prod, idx) => (
              <ProductCard key={idx} {...prod} />
            ))}
            <button className="absolute -right-5 top-1/2 -translate-y-1/2 bg-white shadow-xl border border-gray-100 rounded-full w-10 h-10 flex items-center justify-center z-20 hover:scale-110 transition-transform">
              <Icons.ChevronRight color="#333333" size={24} />
            </button>
          </div>
        </div>

        {/* POPULAR PRODUCTS SECTION */}
        <div className="mt-12 mb-12">
          <h3 className="text-[13px] font-bold text-gray-700 mb-4 px-1">Other Popular Products</h3>
          <div className="bg-white rounded-sm shadow-sm border border-gray-100 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 relative">
            {productData.map((prod, idx) => (
              <ProductCard key={idx} {...prod} />
            ))}
            <button className="absolute -right-5 top-1/2 -translate-y-1/2 bg-white shadow-xl border border-gray-100 rounded-full w-10 h-10 flex items-center justify-center z-20 hover:scale-110 transition-transform">
              <Icons.ChevronRight color="#333333" size={24} />
            </button>
          </div>
        </div>

      </main>

      {/* FOOTER */}
      <footer className="bg-[#121212] text-white">
        <div className="bg-[#2e2e2e] py-8">
            <div className="max-w-[1300px] mx-auto px-6 flex flex-wrap gap-8 justify-between items-center">
                <div className="flex gap-10">
                    <div className="flex items-center gap-3">
                        <div className="bg-gray-700 w-10 h-10 rounded-full flex items-center justify-center">?</div>
                        <div className="text-[11px] font-bold">HELP CENTER<br/><span className="font-normal opacity-60">help.konga.com</span></div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="bg-gray-700 w-10 h-10 rounded-full flex items-center justify-center">✉</div>
                        <div className="text-[11px] font-bold">EMAIL SUPPORT<br/><span className="font-normal opacity-60">care@konga.com</span></div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="bg-gray-700 w-10 h-10 rounded-full flex items-center justify-center">📞</div>
                        <div className="text-[11px] font-bold">PHONE SUPPORT<br/><span className="font-normal opacity-60">0809 460 5555</span></div>
                    </div>
                </div>
                <div className="flex gap-2">
                    <input type="text" placeholder="Email Address" className="bg-white px-4 py-2.5 rounded-sm text-black text-xs w-64 outline-none" />
                    <button className="bg-[#ed017f] px-6 py-2.5 rounded-sm text-xs font-bold uppercase">Subscribe</button>
                </div>
            </div>
        </div>

        <div className="max-w-[1300px] mx-auto px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8 text-[11px]">
            <div>
              <h5 className="font-bold mb-4 uppercase text-gray-400 tracking-wider">About Konga</h5>
              <ul className="space-y-2 opacity-80">
                <li>Contact Us</li>
                <li>About Us</li>
                <li>Careers</li>
                <li>Our Blog</li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-4 uppercase text-gray-400 tracking-wider">Payment</h5>
              <ul className="space-y-2 opacity-80">
                <li>KongaPay</li>
                <li>Wallet</li>
                <li>Verve</li>
                <li>Mastercard</li>
              </ul>
            </div>
            <div className="md:col-span-2">
              <h5 className="font-bold mb-4 uppercase text-gray-400 tracking-wider">Buying on Konga</h5>
              <ul className="space-y-2 opacity-80">
                <li>Buyer Safety Centre</li>
                <li>Konga Buyer Protection</li>
                <li>How to Shop on Konga</li>
                <li>Konga Return Policy</li>
              </ul>
            </div>
            <div className="md:col-span-2">
              <h5 className="font-bold mb-4 uppercase text-gray-400 tracking-wider">Download & Shop on the Go</h5>
              <div className="flex gap-4 mb-8">
                 <div className="bg-black border border-gray-700 px-3 py-1.5 rounded flex items-center gap-2 cursor-pointer">
                    <div className="text-[8px] uppercase font-bold text-gray-400 leading-none">Download on<br/><span className="text-xs text-white">App Store</span></div>
                 </div>
                 <div className="bg-black border border-gray-700 px-3 py-1.5 rounded flex items-center gap-2 cursor-pointer">
                    <div className="text-[8px] uppercase font-bold text-gray-400 leading-none">Get it on<br/><span className="text-xs text-white">Google Play</span></div>
                 </div>
              </div>
              <h5 className="font-bold mb-4 uppercase text-gray-400 tracking-wider">Connect With Us</h5>
              <div className="flex gap-3">
                {['f', 't', 'i', 'y', 'g'].map(s => <div key={s} className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center hover:bg-[#ed017f] cursor-pointer transition-colors uppercase font-bold text-[10px]">{s}</div>)}
              </div>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-[10px] tracking-wide">
            <p>Copyright © 2026 Konga.com. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;