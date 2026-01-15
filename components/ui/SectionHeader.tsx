
import React from 'react';
import { X } from 'lucide-react';
import { useText } from '../../hooks/useText';

export const SectionHeader: React.FC<{ 
  title: string; 
  subtitle?: string; 
  icon?: React.ElementType; 
  badge?: string; 
  onReset?: () => void 
}> = ({ title, subtitle, icon: Icon, badge, onReset }) => {
  const text = useText();
  return (
    <div className="mb-6 border-b border-manz-stroke/30 pb-4 flex justify-between items-end">
      <div>
          <div className="flex items-center gap-3 mb-1">
              {Icon && <div className="bg-manz-bg p-2 rounded-lg text-manz-secondary"><Icon className="w-5 h-5" aria-hidden="true" /></div>}
              <h2 className="text-lg font-extrabold text-manz-secondary tracking-tight uppercase">{title}</h2>
              {badge && <span className="bg-manz-success text-white text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest">{badge}</span>}
          </div>
          {subtitle && <p className="text-xs text-manz-text-light font-medium tracking-wide">{subtitle}</p>}
      </div>
      {onReset && (
          <button 
              type="button" 
              onClick={onReset}
              className="text-[10px] font-bold text-manz-text-light hover:text-manz-red flex items-center gap-1.5 uppercase tracking-widest transition-colors mb-1 group"
          >
              <X className="w-3.5 h-3.5 group-hover:rotate-90 transition-transform" /> {text.ui.resetSelection}
          </button>
      )}
    </div>
  );
};
