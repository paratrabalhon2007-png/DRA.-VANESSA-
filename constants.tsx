
import { CheckCircle, ShieldCheck, Star, Users, Calendar, MessageSquare, MapPin, Clock } from 'lucide-react';
import React from 'react';

export const EXPERT_DATA = {
  name: "Dra. Vanessa",
  profession: "Especialista em Implantes, Lentes em Resina e Cirurgia Oral",
  location: "📍 Localização",
  address: "📌 Endereço: XXXXXX",
  hours: "🕘 Segunda a sexta-feira: 09:00 às 17:00",
  whatsappLink: "https://api.whatsapp.com/send/?phone=5575998163205&text=Ol%C3%A1%21+Vim+pelo+seu+portf%C3%B3lio+e+gostaria+de+um+or%C3%A7amento+para+cria%C3%A7%C3%A3o+de+site+profissional+para+minha+cl%C3%ADnica.&type=phone_number&app_absent=0",
  instagram: "https://instagram.com/xxxxxxx",
};

export const GALLERY_IMAGES = [
  "https://i.imgur.com/krWpAoN.png",
  "https://i.imgur.com/xUUMVUF.png",
  "https://i.imgur.com/yGIW98V.png",
  "https://i.imgur.com/SIZOcum.png",
  "https://i.imgur.com/gAerEqv.png",
  "https://i.imgur.com/YL8htdJ.png",
];

export const TRUST_CARDS = [
  {
    icon: <ShieldCheck className="w-8 h-8 text-amber-600" />,
    title: "Segurança Total",
    description: "Protocolos rigorosos de esterilização e biossegurança para sua tranquilidade."
  },
  {
    icon: <Star className="w-8 h-8 text-amber-600" />,
    title: "Excelência em Resinas",
    description: "Transformação estética com materiais de alta performance e acabamento natural."
  },
  {
    icon: <Users className="w-8 h-8 text-amber-600" />,
    title: "Atendimento Humanizado",
    description: "Você não é apenas um paciente, é alguém que merece ser ouvido com empatia."
  },
  {
    icon: <CheckCircle className="w-8 h-8 text-amber-600" />,
    title: "Clareza no Tratamento",
    description: "Explicações detalhadas de cada etapa, sem termos técnicos confusos."
  }
];

export const STEPS = [
  {
    icon: <MessageSquare className="w-6 h-6" />,
    title: "Contato Inicial",
    description: "Você nos chama no WhatsApp e conta suas principais dúvidas ou necessidades."
  },
  {
    icon: <Calendar className="w-6 h-6" />,
    title: "Agendamento",
    description: "Escolhemos o melhor horário para sua primeira consulta de avaliação."
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "Avaliação Completa",
    description: "Realizamos o diagnóstico e montamos seu plano de tratamento personalizado."
  }
];

// Reliable professional dentist images
export const EXPERT_IMAGES = {
  // Female Dentist for the Hero section
  hero: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=800",
  // Male Dentist for the Bio section as requested previously
  bio: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800",
  action1: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
  action2: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
};
