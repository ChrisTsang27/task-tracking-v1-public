import React from 'react';
import { cn } from '@/utils';
import { ButtonProps } from '@/types';

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  children,
  onClick,
  type = 'button',
  className,
  ...props
}) => {
  const baseClasses = [
    'inline-flex items-center justify-center font-medium transition-all duration-200',
    'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white/10',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    'backdrop-blur-sm border border-white/20',
    'hover:scale-105 active:scale-95',
  ];

  const variantClasses = {
    primary: [
      'bg-gradient-to-r from-blue-500 to-purple-600',
      'text-white shadow-lg shadow-blue-500/25',
      'hover:from-blue-600 hover:to-purple-700',
      'focus:ring-blue-500',
    ],
    secondary: [
      'bg-white/10 text-white',
      'hover:bg-white/20',
      'focus:ring-white/50',
    ],
    danger: [
      'bg-gradient-to-r from-red-500 to-pink-600',
      'text-white shadow-lg shadow-red-500/25',
      'hover:from-red-600 hover:to-pink-700',
      'focus:ring-red-500',
    ],
    ghost: [
      'bg-transparent text-white/80',
      'hover:bg-white/10 hover:text-white',
      'focus:ring-white/30',
      'border-transparent',
    ],
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm rounded-lg',
    md: 'px-4 py-2 text-sm rounded-lg',
    lg: 'px-6 py-3 text-base rounded-xl',
  };

  const handleClick = () => {
    if (!disabled && !loading && onClick) {
      onClick();
    }
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={handleClick}
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {loading && (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </button>
  );
};

export default Button;