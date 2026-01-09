import React, { useRef, useEffect, useState } from 'react';
import { Eraser, PenTool } from 'lucide-react';

interface Props {
  value: string | null;
  onChange: (value: string | null) => void;
  error?: string;
}

export const SignaturePad: React.FC<Props> = ({ value, onChange, error }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Helper to redraw content
  const redraw = (ctx: CanvasRenderingContext2D, dataUrl: string | null) => {
      if (!dataUrl) return;
      const img = new Image();
      img.onload = () => {
          ctx.drawImage(img, 0, 0);
      };
      img.src = dataUrl;
  };

  // Initialize and handle resize
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      // Save current content before resizing
      // Note: In a production app, we might want to scale the drawing instead of just reloading the value
      // But reloading the value is safer to avoid distortion artifacts in this simple implementation
      
      canvas.width = container.clientWidth;
      canvas.height = 200; // Fixed height

      // Reset context styles as they are lost on resize
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#000000';

      // Restore
      if (value) {
          redraw(ctx, value);
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    return () => window.removeEventListener('resize', resizeCanvas);
  }, [value]); // Dependency on value ensures we redraw if parent updates it (e.g. initial load)

  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    
    let clientX, clientY;
    if ('touches' in e) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
    } else {
        clientX = (e as React.MouseEvent).clientX;
        clientY = (e as React.MouseEvent).clientY;
    }

    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault(); // Prevent scrolling on touch
    setIsDrawing(true);
    const { x, y } = getPos(e);
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) {
        ctx.beginPath();
        ctx.moveTo(x, y);
    }
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    e.preventDefault();
    const { x, y } = getPos(e);
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) {
        ctx.lineTo(x, y);
        ctx.stroke();
    }
  };

  const stopDrawing = () => {
    if (isDrawing) {
        setIsDrawing(false);
        const canvas = canvasRef.current;
        if (canvas) {
            // Save as Data URL
            onChange(canvas.toDataURL('image/png'));
        }
    }
  };

  const clear = () => {
    const canvas = canvasRef.current;
    if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx?.clearRect(0, 0, canvas.width, canvas.height);
        onChange(null);
    }
  };

  return (
    <div className="relative group" ref={containerRef}>
        <canvas
            ref={canvasRef}
            className={`block w-full bg-white rounded-lg border-2 cursor-crosshair touch-none transition-colors ${error ? 'border-red-300 bg-red-50/10' : 'border-dashed border-gray-300 hover:border-gray-400 focus:border-manz-red'}`}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
            style={{ height: '200px' }}
        />
        
        {/* Tools Overlay */}
        <div className="absolute top-3 right-3 flex gap-2">
             <button 
                type="button" 
                onClick={clear}
                disabled={!value}
                className="p-2 bg-white/90 backdrop-blur rounded-md shadow-sm border border-gray-200 text-gray-500 hover:text-red-600 hover:border-red-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                title="Unterschrift löschen"
             >
                <Eraser className="w-4 h-4" />
             </button>
        </div>

        {/* Placeholder / Instructions */}
        {!value && !isDrawing && (
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
                <div className="bg-gray-50 p-3 rounded-full mb-2">
                    <PenTool className="w-5 h-5 text-gray-300" />
                </div>
                <span className="text-gray-300 font-bold uppercase tracking-widest text-xs">Hier unterschreiben</span>
            </div>
        )}
    </div>
  );
};