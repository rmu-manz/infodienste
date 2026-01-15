
import React from 'react';

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' | 'ghost' }> = ({ variant = 'primary', className = '', ...props }) => {
  const baseStyle = "px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2.5 disabled:opacity-40 disabled:cursor-not-allowed active:scale-95 shadow-sm";
  const variants = {
    primary: "bg-manz-red text-white hover:bg-manz-red-hover hover:shadow-manz-red/20 hover:shadow-lg",
    secondary: "bg-manz-secondary text-white hover:bg-manz-secondary-hover hover:shadow-manz-secondary/20 hover:shadow-lg",
    outline: "border-2 border-manz-stroke text-manz-secondary hover:bg-manz-bg hover:border-manz-secondary/30",
    ghost: "text-manz-text-light hover:text-manz-secondary hover:bg-manz-bg"
  };
  
  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props} />
  );
};
