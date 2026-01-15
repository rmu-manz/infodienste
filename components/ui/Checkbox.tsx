
import React from 'react';
import { Check } from 'lucide-react';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: React.ReactNode;
}

export const Checkbox: React.FC<CheckboxProps> = ({ label, className = '', ...props }) => (
  <label className={`flex items-start gap-3 cursor-pointer mb-3 group ${className}`}>
    <div className="relative flex items-center mt-0.5">
      <input type="checkbox" className="peer sr-only" {...props} />
      <div className="w-5 h-5 border-2 border-manz-stroke rounded-md peer-checked:bg-manz-secondary peer-checked:border-manz-secondary transition-all bg-white group-hover:border-manz-secondary/50"></div>
      <Check className="w-3.5 h-3.5 text-white absolute left-0.5 top-0.5 opacity-0 peer-checked:opacity-100 pointer-events-none" />
    </div>
    <span className="text-sm text-manz-text-basic select-none leading-tight font-medium group-hover:text-manz-secondary transition-colors">{label}</span>
  </label>
);
