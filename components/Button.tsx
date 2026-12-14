import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary',
  size = 'md',
  isLoading, 
  icon,
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-semibold rounded-xl border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 active:scale-[0.99] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";
  
  const sizes = {
    sm: "px-3.5 py-2 text-xs min-h-[38px]",
    md: "px-4 py-2.5 text-sm min-h-[44px]",
    lg: "px-5 py-3 text-sm min-h-[48px]"
  };

  const variants = {
    primary: "border-transparent text-white bg-sky-600 hover:bg-sky-700 focus-visible:ring-sky-500 shadow-xs",
    secondary: "border-transparent text-white bg-emerald-600 hover:bg-emerald-700 focus-visible:ring-emerald-500 shadow-xs",
    outline: "border-slate-300 text-slate-700 bg-white hover:bg-slate-50 hover:border-slate-400 focus-visible:ring-sky-500",
    danger: "border-transparent text-white bg-rose-600 hover:bg-rose-700 focus-visible:ring-rose-500 shadow-xs",
    ghost: "border-transparent text-slate-700 bg-transparent hover:bg-slate-100 focus-visible:ring-slate-400"
  };

  return (
    <button 
      className={`${baseStyles} ${sizes[size]} ${variants[variant]} ${isLoading ? 'opacity-75 cursor-wait' : ''} ${className}`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <svg className="animate-spin -ml-0.5 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      ) : icon ? (
        <span className="mr-2 -ml-0.5 flex items-center">{icon}</span>
      ) : null}
      {children}
    </button>
  );
};