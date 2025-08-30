import React from 'react';
import { cn } from '@/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  variant?: 'default' | 'elevated' | 'outlined';
}

const Card: React.FC<CardProps> = ({
  children,
  className,
  hover = false,
  padding = 'md',
  variant = 'default',
}) => {
  const baseClasses = [
    'rounded-xl backdrop-blur-sm transition-all duration-200',
  ];

  const variantClasses = {
    default: [
      'bg-white/10 border border-white/20',
    ],
    elevated: [
      'bg-white/15 border border-white/30 shadow-xl shadow-black/20',
    ],
    outlined: [
      'bg-transparent border-2 border-white/30',
    ],
  };

  const paddingClasses = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  const hoverClasses = hover ? [
    'hover:bg-white/20 hover:border-white/40',
    'hover:scale-105 hover:shadow-2xl hover:shadow-black/30',
    'cursor-pointer',
  ] : [];

  return (
    <div
      className={cn(
        baseClasses,
        variantClasses[variant],
        paddingClasses[padding],
        hoverClasses,
        className
      )}
    >
      {children}
    </div>
  );
};

// Card sub-components
const CardHeader: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => (
  <div className={cn('mb-4', className)}>
    {children}
  </div>
);

const CardTitle: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => (
  <h3 className={cn('text-lg font-semibold text-white', className)}>
    {children}
  </h3>
);

const CardDescription: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => (
  <p className={cn('text-white/70 text-sm', className)}>
    {children}
  </p>
);

const CardContent: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => (
  <div className={cn('text-white/80', className)}>
    {children}
  </div>
);

const CardFooter: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => (
  <div className={cn('mt-4 pt-4 border-t border-white/10', className)}>
    {children}
  </div>
);

// Export all components
export default Card;
export { CardHeader, CardTitle, CardDescription, CardContent, CardFooter };