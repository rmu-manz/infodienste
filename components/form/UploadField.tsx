
import React, { useState } from 'react';
import { UploadCloud, FileCheck, Info } from 'lucide-react';

interface UploadFieldProps {
  label: string;
  onFileSelect: (f: File | null) => void;
  error?: string;
  file?: File | null;
  note: string;
  description?: string;
}

export const UploadField: React.FC<UploadFieldProps> = ({ 
  label, 
  onFileSelect, 
  error, 
  file, 
  note, 
  description 
}) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragIn = (e: React.DragEvent) => {
    handleDrag(e);
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      setIsDragging(true);
    }
  };

  const handleDragOut = (e: React.DragEvent) => {
    handleDrag(e);
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    handleDrag(e);
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFileSelect(e.dataTransfer.files[0]);
    }
  };

  return (
    <div 
      className={`mt-4 p-6 rounded-2xl border-2 border-dashed transition-all duration-300 relative group cursor-pointer ${
        isDragging 
          ? 'border-manz-red bg-red-50/50 ring-8 ring-manz-red/5 scale-[1.01]' 
          : error 
            ? 'bg-red-50 border-red-300' 
            : 'bg-gray-50 border-manz-stroke hover:border-manz-red hover:bg-white'
      }`}
      onDragEnter={handleDragIn}
      onDragOver={handleDrag}
      onDragLeave={handleDragOut}
      onDrop={handleDrop}
    >
      <input 
        type="file" 
        accept=".pdf,.jpg,.jpeg,.png"
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        onChange={(e) => onFileSelect(e.target.files ? e.target.files[0] : null)}
      />
      
      <div className="flex flex-col items-center text-center">
        {description && !file && (
          <div className="mb-4 bg-manz-red/5 px-4 py-2 rounded-full border border-manz-red/10 flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
            <Info className="w-3.5 h-3.5 text-manz-red" />
            <span className="text-[10px] font-black text-manz-red uppercase tracking-wider">{description}</span>
          </div>
        )}

        <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 transition-colors ${isDragging ? 'bg-manz-red text-white' : 'bg-white text-manz-text-light group-hover:text-manz-red shadow-sm'}`}>
          {file ? <FileCheck className="w-6 h-6 text-manz-success" /> : <UploadCloud className="w-6 h-6" />}
        </div>
        
        <label className={`block text-xs font-black uppercase tracking-widest mb-1 ${error ? 'text-red-600' : 'text-gray-900'}`}>
          {label}
        </label>
        
        {file ? (
          <p className="text-sm text-manz-success font-bold mt-1 flex items-center gap-1.5 animate-in fade-in zoom-in duration-300">
            {file.name}
          </p>
        ) : (
          <p className="text-[10px] text-manz-text-light font-medium uppercase tracking-wider">
            Datei hierher ziehen oder <span className="text-manz-red font-bold">durchsuchen</span>
          </p>
        )}
        
        <p className="text-[9px] text-gray-400 mt-4 italic font-medium opacity-60">{note}</p>
      </div>

      {error && (
        <div className="absolute top-3 right-3">
          <span className="text-[9px] font-black text-white bg-manz-red px-2 py-0.5 rounded shadow-sm uppercase tracking-widest">
            {error}
          </span>
        </div>
      )}
    </div>
  );
};
