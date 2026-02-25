import React from 'react';

const ChevronRightIcon = ({ color = '#9ca3af', size = 10 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="m9 18 6-6-6-6" />
  </svg>
);

/**
 * Breadcrumb
 * Props:
 *  - crumbs {Array<string>} - list of breadcrumb labels; last one is styled as active
 */
export default function Breadcrumb({ crumbs = [] }) {
  return (
    <div className="flex items-center gap-2 text-[10px] text-gray-500 mb-2 py-2">
      {crumbs.map((crumb, idx) => (
        <React.Fragment key={idx}>
          {idx > 0 && <ChevronRightIcon />}
          <span className={idx === crumbs.length - 1 ? 'text-red-400' : 'cursor-pointer hover:underline'}>
            {crumb}
          </span>
        </React.Fragment>
      ))}
    </div>
  );
}