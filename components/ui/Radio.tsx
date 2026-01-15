
import React from 'react';

interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const Radio: React.FC<RadioProps> = ({ label, className = '', ...props }) => (
  <label className={`flex items-center gap-2.5 cursor-pointer mb-2 group ${className}`}>
    <div className="relative flex items-center">
        <input type="radio" className="peer sr-only" {...props} />
        <div className="w-5 h-5 border-2 border-manz-stroke rounded-full bg-white transition-all peer-checked:border-manz-secondary group-hover:border-manz-secondary/50"></div>
        <div className="w-2.5 h-2.5 bg-manz-secondary rounded-full absolute left-1.25 top-1.25 scale-0 transition-transform peer-checked:scale-100" style={{ left: '5px', top: '5px' }}></div>
    </div>
    <span className="text-sm text-manz-text-basic font-bold group-hover:text-manz-secondary transition-colors">{label}</span>
  </label>
);
