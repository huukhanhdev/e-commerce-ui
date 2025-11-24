import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  fullWidth?: boolean;
}

export function Button({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  fullWidth = false,
  className = '',
  ...props 
}: ButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center gap-2 rounded-lg transition-all duration-200 font-medium';
  
  const variantClasses = {
    primary: 'bg-[#0A9E4B] text-white hover:bg-[#088a3f] active:bg-[#077335] shadow-sm hover:shadow-md',
    secondary: 'bg-[#0EC869] text-white hover:bg-[#0bb359] active:bg-[#099e4d] shadow-sm hover:shadow-md',
    outline: 'border-2 border-[#0A9E4B] text-[#0A9E4B] hover:bg-[#0A9E4B] hover:text-white',
    ghost: 'text-[#0A9E4B] hover:bg-[#F5F6F7]'
  };
  
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };
  
  const widthClass = fullWidth ? 'w-full' : '';
  
  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${widthClass} ${className} disabled:opacity-50 disabled:cursor-not-allowed`}
      {...props}
    >
      {children}
    </button>
  );
}
