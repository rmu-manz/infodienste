
import React from 'react';
import { Check } from 'lucide-react';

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
    className={`relative flex flex-col items-center p-6 rounded-3xl border-2 text-center transition-all duration-500 h-full group ${
      checked 
        ? 'border-manz-secondary bg-white shadow-xl shadow-manz-secondary/10 -translate-y-1' 
        : 'border-white bg-white hover:border-manz-secondary/20 hover:shadow-lg hover:-translate-y-0.5'
    }`}
  >
    <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-all duration-500 ${checked ? 'bg-manz-secondary text-white rotate-[360deg]' : 'bg-manz-bg text-manz-secondary group-hover:bg-manz-function-hover'}`}>
      <Icon className="w-7 h-7" />
    </div>
    
    <div className="flex flex-col items-center gap-1 mb-2">
      <h3 className={`font-black text-sm uppercase tracking-wide transition-colors ${checked ? 'text-manz-secondary' : 'text-manz-text-basic'}`}>{title}</h3>
      {badge && <span className="bg-manz-success text-white text-[8px] px-2 py-0.5 rounded-full font-black uppercase tracking-widest">{badge}</span>}
    </div>
    
    <p className={`text-xs leading-relaxed transition-colors ${checked ? 'text-manz-text-basic' : 'text-manz-text-light'}`}>{description}</p>
    
    <div className={`mt-4 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${checked ? 'bg-manz-secondary border-manz-secondary' : 'border-manz-stroke opacity-30'}`}>
        {checked && <Check className="w-3.5 h-3.5 text-white" />}
    </div>
  </button>
);
