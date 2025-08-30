import React from 'react';
import { cn } from '@/utils';
import { InputProps } from '@/types';

const Input: React.FC<InputProps> = ({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  error,
  disabled = false,
  required = false,
  className,
  ...props
}) => {
  const baseClasses = [
    'w-full px-4 py-3 rounded-lg',
    'bg-white/10 backdrop-blur-sm',
    'border border-white/20',
    'text-white placeholder-white/50',
    'transition-all duration-200',
    'focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50',
    'hover:bg-white/15',
    'disabled:opacity-50 disabled:cursor-not-allowed',
  ];

  const errorClasses = [
    'border-red-500/50 focus:ring-red-500/50 focus:border-red-500/50',
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  const inputElement = type === 'textarea' ? (
    <textarea
      value={value}
      onChange={handleChange}
      placeholder={placeholder}
      disabled={disabled}
      required={required}
      rows={4}
      className={cn(
        baseClasses,
        error && errorClasses,
        'resize-none',
        className
      )}
      {...props}
    />
  ) : (
    <input
      type={type}
      value={value}
      onChange={handleChange}
      placeholder={placeholder}
      disabled={disabled}
      required={required}
      className={cn(
        baseClasses,
        error && errorClasses,
        className
      )}
      {...props}
    />
  );

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-white/80">
          {label}
          {required && <span className="text-red-400 ml-1">*</span>}
        </label>
      )}
      {inputElement}
      {error && (
        <p className="text-sm text-red-400 flex items-center gap-1">
          <svg
            className="w-4 h-4"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;