import React from 'react';

const StarIcon = ({ fill = '#facd31', size = 9 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="none">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

/**
 * ProductCard
 * Props:
 *  - title    {string}
 *  - price    {string}
 *  - oldPrice {string}
 *  - savings  {string}
 *  - image    {string} - image src
 *  - reviews  {string} - e.g. "1,332 Reviews"  (optional, defaults shown)
 *  - sold     {number} - units sold             (optional)
 */
export default function ProductCard({
  title,
  price,
  oldPrice,
  savings,
  image,
  reviews = '1,332 Reviews',
  sold = 26,
}) {
  return (
    <div className="bg-white p-4 border-r border-b border-gray-100 relative hover:shadow-lg transition-shadow cursor-pointer group flex flex-col min-h-[380px]">
      {/* Product Image */}
      <div className="h-44 flex items-center justify-center mb-4 pt-4">
        <img src={image} alt={title} className="max-h-full object-contain" />
      </div>

      <div className="flex flex-col flex-1">
        {/* Title */}
        <h4 className="text-[11px] text-gray-700 leading-tight mb-2 h-8 line-clamp-2">{title}</h4>

        {/* Pricing */}
        <div className="text-sm font-bold">
          ₦{price}
          <span className="text-[10px] text-gray-400 font-normal"> ₦{oldPrice}</span>
        </div>
        <div className="text-[10px] text-[#008d33] font-medium mt-0.5">You Save ₦{savings}</div>

        {/* Footer: stars + sold */}
        <div className="mt-auto pt-3">
          <div className="flex items-center gap-0.5 mb-1">
            {[...Array(5)].map((_, i) => (
              <StarIcon key={i} />
            ))}
            <span className="text-[9px] text-gray-400 ml-1 font-medium">({reviews})</span>
          </div>
          <div className="text-[9px] text-gray-400 font-medium text-right uppercase">{sold} sold</div>
        </div>
      </div>
    </div>
  );
}