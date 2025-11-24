import React from 'react';

interface BadgeProps {
  variant?: 'bestseller' | 'combo' | 'premium' | 'sale' | 'new';
  children: React.ReactNode;
  className?: string;
}

export function Badge({ variant = 'bestseller', children, className = '' }: BadgeProps) {
  const variantClasses = {
    bestseller: 'bg-[#0A9E4B] text-white',
    combo: 'bg-[#0EC869] text-white',
    premium: 'bg-[#474747] text-white',
    sale: 'bg-[#dc2626] text-white',
    new: 'bg-[#f59e0b] text-white'
  };
  
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded text-xs font-medium ${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  );
}
