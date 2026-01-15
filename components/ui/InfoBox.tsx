
import React from 'react';
import { AlertCircle } from 'lucide-react';

export const InfoBox: React.FC<{ children: React.ReactNode; type?: 'info' | 'warning' | 'success' | 'error' }> = ({ children, type = 'info' }) => {
  const styles = {
    info: 'bg-manz-info-light text-manz-info border-manz-info/20',
    warning: 'bg-manz-warning-light text-manz-warning border-manz-warning/20',
    success: 'bg-manz-success-light text-manz-success border-manz-success/20',
    error: 'bg-manz-error-light text-manz-error border-manz-error/20'
  };
  
  return (
    <div className={`p-4 rounded-2xl mb-4 text-sm flex gap-4 border shadow-sm ${styles[type]}`} role="alert">
      <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
      <div className="leading-relaxed font-bold">{children}</div>
    </div>
  );
};
