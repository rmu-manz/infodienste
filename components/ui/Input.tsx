
import React from 'react';
import { useText } from '../../hooks/useText';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  subLabel?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, subLabel, className = '', ...props }) => {
  const text = useText();
  return (
    <div className={`flex flex-col mb-4 ${className}`}>
      <label className="text-xs font-bold text-manz-text-basic mb-1.5 uppercase tracking-wider" htmlFor={props.id || props.name}>
        {label} {props.required && <span className="text-manz-red" aria-hidden="true">{text.ui.required}</span>}
      </label>
      {subLabel && <span className="text-[10px] text-manz-text-light mb-1.5 block leading-tight">{subLabel}</span>}
      <input
        id={props.id || props.name}
        aria-invalid={!!error}
        aria-describedby={error ? `${props.id}-error` : undefined}
        className={`border rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 outline-none ${
          error 
            ? 'border-manz-error bg-manz-error-light/30' 
            : 'border-manz-stroke bg-white focus:border-manz-secondary focus:ring-4 focus:ring-manz-secondary/5'
        }`}
        {...props}
      />
      {error && <span id={`${props.id}-error`} className="text-[10px] text-manz-error mt-1.5 font-bold uppercase tracking-wide">{error}</span>}
    </div>
  );
};
