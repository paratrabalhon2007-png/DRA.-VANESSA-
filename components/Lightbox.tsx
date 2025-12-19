
import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface LightboxProps {
  image: string | null;
  onClose: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ image, onClose }) => {
  useEffect(() => {
    if (image) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [image]);

  if (!image) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-8 animate-in fade-in duration-300"
      onClick={onClose}
    >
      <button 
        className="absolute top-6 right-6 text-white p-2 hover:bg-white/10 rounded-full transition-colors"
        onClick={onClose}
      >
        <X className="w-8 h-8" />
      </button>
      <img 
        src={image} 
        alt="Resultado Real" 
        className="max-h-full max-w-full object-contain shadow-2xl rounded-lg"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
};
