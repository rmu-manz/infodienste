import React from 'react';
import { ChevronDown, Check, AlertCircle, X } from 'lucide-react';
import { useText } from '../hooks/useText';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  subLabel?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, subLabel, className = '', ...props }) => {
  const text = useText();
  return (
    <div className={`flex flex-col mb-4 ${className}`}>
      <label className="text-sm font-semibold text-gray-700 mb-1" htmlFor={props.id || props.name}>
        {label} {props.required && <span className="text-manz-red" aria-hidden="true">{text.ui.required}</span>}
      </label>
      {subLabel && <span className="text-xs text-gray-500 mb-1 block leading-tight">{subLabel}</span>}
      <input
        id={props.id || props.name}
        aria-invalid={!!error}
        aria-describedby={error ? `${props.id}-error` : undefined}
        className={`border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-manz-red/20 focus:border-manz-red transition-all ${error ? 'border-red-500 bg-red-50' : 'border-gray-300 bg-white hover:border-gray-400'}`}
        {...props}
      />
      {error && <span id={`${props.id}-error`} className="text-xs text-red-600 mt-1 font-medium">{error}</span>}
    </div>
  );
};

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: React.ReactNode;
}

export const Checkbox: React.FC<CheckboxProps> = ({ label, className = '', ...props }) => (
  <label className={`flex items-start gap-3 cursor-pointer mb-3 group ${className}`}>
    <div className="relative flex items-center mt-0.5">
      <input type="checkbox" className="peer sr-only" {...props} />
      <div className="w-5 h-5 border-2 border-gray-300 rounded peer-checked:bg-manz-red peer-checked:border-manz-red transition-all bg-white group-hover:border-manz-red/50 peer-focus-visible:ring-2 peer-focus-visible:ring-manz-red/30"></div>
      <Check className="w-3.5 h-3.5 text-white absolute left-0.5 top-0.5 opacity-0 peer-checked:opacity-100 pointer-events-none" />
    </div>
    <span className="text-sm text-gray-700 select-none leading-tight font-medium">{label}</span>
  </label>
);

interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const Radio: React.FC<RadioProps> = ({ label, className = '', ...props }) => (
  <label className={`flex items-center gap-2 cursor-pointer mb-2 group ${className}`}>
    <div className="relative flex items-center">
        <input type="radio" className="peer sr-only" {...props} />
        <div className="w-4 h-4 border-2 border-gray-300 rounded-full bg-white transition-all peer-checked:border-manz-red group-hover:border-manz-red/50 peer-focus-visible:ring-2 peer-focus-visible:ring-manz-red/30"></div>
        <div className="w-2 h-2 bg-manz-red rounded-full absolute left-1 top-1 scale-0 transition-transform peer-checked:scale-100"></div>
    </div>
    <span className="text-sm text-gray-700 font-medium group-hover:text-manz-red transition-colors">{label}</span>
  </label>
);

export const SectionHeader: React.FC<{ title: string; subtitle?: string; icon?: React.ElementType, badge?: string, onReset?: () => void }> = ({ title, subtitle, icon: Icon, badge, onReset }) => {
  const text = useText();
  return (
    <div className="mb-6 border-b border-gray-200 pb-3 flex justify-between items-end">
      <div>
          <div className="flex items-center gap-2 mb-1">
              {Icon && <Icon className="w-5 h-5 text-manz-red" aria-hidden="true" />}
              <h2 className="text-xl font-bold text-gray-900 tracking-tight">{title}</h2>
              {badge && <span className="bg-manz-red text-white text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">{badge}</span>}
          </div>
          {subtitle && <p className="text-sm text-gray-500 leading-tight">{subtitle}</p>}
      </div>
      {onReset && (
          <button 
              type="button" 
              onClick={onReset}
              className="text-[10px] font-bold text-gray-400 hover:text-manz-red flex items-center gap-1 uppercase tracking-widest transition-colors mb-1"
          >
              <X className="w-3 h-3" /> {text.ui.resetSelection}
          </button>
      )}
    </div>
  );
};

export const InfoBox: React.FC<{ children: React.ReactNode; type?: 'info' | 'warning' }> = ({ children, type = 'info' }) => (
  <div className={`p-4 rounded-lg mb-4 text-sm flex gap-3 shadow-sm ${type === 'warning' ? 'bg-amber-50 text-amber-800 border border-amber-200' : 'bg-blue-50 text-blue-800 border border-blue-100'}`} role="alert">
    <AlertCircle className={`w-5 h-5 flex-shrink-0 ${type === 'warning' ? 'text-amber-600' : 'text-blue-600'}`} />
    <div className="leading-relaxed font-medium">{children}</div>
  </div>
);

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' | 'ghost' }> = ({ variant = 'primary', className = '', ...props }) => {
  const baseStyle = "px-6 py-2.5 rounded-md font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95";
  const variants = {
    primary: "bg-manz-red text-white hover:bg-manz-dark shadow-md hover:shadow-lg",
    secondary: "bg-gray-800 text-white hover:bg-black shadow-md hover:shadow-lg",
    outline: "border-2 border-gray-200 text-gray-700 hover:bg-gray-50 bg-white hover:border-gray-300",
    ghost: "text-gray-500 hover:text-manz-red hover:bg-red-50"
  };
  
  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props} />
  );
};

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ElementType;
  checked: boolean;
  onChange: (checked: boolean) => void;
  badge?: string;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon: Icon, checked, onChange, badge }) => (
  <button 
    type="button"
    onClick={() => onChange(!checked)}
    aria-pressed={checked}
    className={`relative flex flex-col p-5 rounded-xl border-2 text-left cursor-pointer transition-all duration-300 h-full group ${
      checked 
        ? 'border-manz-red bg-red-50/50 ring-4 ring-red-50 shadow-inner' 
        : 'border-gray-100 bg-white hover:border-manz-red/30 hover:shadow-xl hover:-translate-y-1'
    }`}
  >
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-lg transition-colors ${checked ? 'bg-manz-red text-white shadow-lg' : 'bg-gray-100 text-gray-500 group-hover:bg-red-50 group-hover:text-manz-red'}`}>
        <Icon className="w-6 h-6" />
      </div>
      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${checked ? 'bg-manz-red border-manz-red scale-110' : 'border-gray-200 group-hover:border-manz-red/30'}`}>
        {checked && <Check className="w-4 h-4 text-white" />}
      </div>
    </div>
    
    <div className="flex items-center gap-2 mb-2">
      <h3 className={`font-black text-base transition-colors ${checked ? 'text-manz-red' : 'text-gray-900 group-hover:text-manz-red'}`}>{title}</h3>
      {badge && <span className="bg-gray-900 text-white text-[9px] px-1.5 py-0.5 rounded font-black uppercase tracking-widest">{badge}</span>}
    </div>
    
    <p className={`text-sm leading-relaxed transition-colors ${checked ? 'text-red-900/70' : 'text-gray-500'}`}>{description}</p>
  </button>
);