import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-[#343a40] text-white hover:bg-[#495057] active:bg-[#212529]',
    secondary: 'bg-[#e9ecef] text-[#343a40] hover:bg-[#dee2e6] active:bg-[#ced4da]',
    outline: 'bg-transparent border-2 border-[#343a40] text-[#343a40] hover:bg-[#343a40] hover:text-white',
    ghost: 'bg-transparent text-[#495057] hover:bg-[#e9ecef] active:bg-[#dee2e6]',
    danger: 'bg-[#dc3545] text-white hover:bg-[#c82333] active:bg-[#bd2130]',
  };
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg',
  };
  
  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
