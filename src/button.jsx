import React from 'react';

/**
 * Button
 *
 * Props:
 *  - children    {ReactNode}  - button label / content
 *  - variant     {string}     - 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
 *  - size        {string}     - 'sm' | 'md' | 'lg'
 *  - fullWidth   {boolean}    - stretches button to 100% width
 *  - disabled    {boolean}
 *  - onClick     {function}
 *  - type        {string}     - 'button' | 'submit' | 'reset'
 *  - icon        {ReactNode}  - optional icon rendered before children
 *  - iconRight   {ReactNode}  - optional icon rendered after children
 *  - className   {string}     - extra Tailwind classes to merge in
 */

const BASE =
  'inline-flex items-center justify-center gap-2 font-bold rounded-[6px] transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none';

const VARIANTS = {
  primary:
    'bg-[#5cb887] text-white hover:bg-[#4ea176] focus:ring-[#5cb887] shadow-md active:scale-[0.98]',
  secondary:
    'bg-[#008d33] text-white hover:bg-green-700 focus:ring-[#008d33] shadow-sm active:scale-[0.98]',
  pink:
    'bg-[#ed017f] text-white hover:bg-[#c8006c] focus:ring-[#ed017f] shadow-sm active:scale-[0.98]',
  outline:
    'bg-transparent border-2 border-[#ed017f] text-[#ed017f] hover:bg-[#ed017f] hover:text-white focus:ring-[#ed017f] active:scale-[0.98]',
  ghost:
    'bg-transparent text-gray-600 hover:bg-gray-100 focus:ring-gray-300 active:scale-[0.98]',
  danger:
    'bg-red-500 text-white hover:bg-red-600 focus:ring-red-500 shadow-sm active:scale-[0.98]',
  icon:
    'bg-[#9c9c9c] text-white rounded-full hover:bg-[#8c8c8c] focus:ring-gray-400 shadow-inner active:scale-[0.98]',
};

const SIZES = {
  sm: 'text-[11px] px-4 py-1.5 h-8',
  md: 'text-sm px-6 py-2.5 h-10',
  lg: 'text-[20px] px-8 py-3 h-14',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  onClick,
  type = 'button',
  icon = null,
  iconRight = null,
  className = '',
}) {
  const variantClass = VARIANTS[variant] ?? VARIANTS.primary;
  const sizeClass = SIZES[size] ?? SIZES.md;
  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${BASE} ${variantClass} ${sizeClass} ${widthClass} ${className}`.trim()}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
      {iconRight && <span className="shrink-0">{iconRight}</span>}
    </button>
  );
}