
import React from 'react';
import { EXPERT_DATA } from '../constants';
import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  text: string;
  className?: string;
  showMicrotext?: boolean;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ 
  text, 
  className = "", 
  showMicrotext = false 
}) => {
  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <a
        href={EXPERT_DATA.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-full shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 w-full md:w-auto text-center"
      >
        <MessageCircle className="w-6 h-6" />
        {text}
      </a>
      {showMicrotext && (
        <span className="text-xs text-stone-500 font-medium">
          Resposta rápida • Sem compromisso
        </span>
      )}
    </div>
  );
};
