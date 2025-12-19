
import React, { useState } from 'react';
import { EXPERT_DATA, GALLERY_IMAGES, TRUST_CARDS, STEPS, EXPERT_IMAGES } from './constants';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Lightbox } from './components/Lightbox';
import { Instagram, MapPin, Clock, ArrowRight } from 'lucide-react';

const App: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-20 pb-16 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="order-2 md:order-1 space-y-8 animate-in slide-in-from-left duration-700">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-stone-800 leading-tight">
              Eu sou a <span className="text-amber-700">Dra. Vanessa</span>, sua dentista em Araraquara.
            </h1>
            <p className="text-xl md:text-2xl text-stone-600 font-light leading-relaxed max-w-xl">
              Transformando sorrisos com segurança, tecnologia e o acolhimento que você merece. Especialista em implantes e lentes em resina.
            </p>
            <WhatsAppButton 
              text="Agendar primeira consulta gratuita no WhatsApp" 
              className="md:items-start"
              showMicrotext={true}
            />
          </div>
          <div className="order-1 md:order-2 relative flex justify-center animate-in zoom-in duration-1000">
            <div className="relative w-full max-w-md aspect-[3/4] overflow-hidden rounded-2xl shadow-2xl border-8 border-white">
              <img 
                src={EXPERT_IMAGES.hero} 
                alt={EXPERT_DATA.name}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Design elements */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-amber-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-stone-200 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
          </div>
        </div>
      </section>

      {/* 2. QUEM SOU EU SECTION */}
      <section className="py-24 bg-stone-50">
        <div className="container mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img 
              src={EXPERT_IMAGES.bio} 
              alt="Sobre a Dra. Vanessa" 
              className="rounded-3xl shadow-xl grayscale-[0.2] hover:grayscale-0 transition-all duration-500"
            />
            <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-lg border border-stone-100 hidden lg:block">
              <p className="text-amber-800 font-serif italic text-lg">"Odontologia de verdade se faz com pessoas, não apenas dentes."</p>
            </div>
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-800">Cuidado especializado e humano</h2>
            <div className="space-y-4 text-lg text-stone-600 leading-relaxed">
              <p>
                Olá! Sou a Dra. Vanessa. Minha missão é devolver não apenas a estética do seu sorriso, mas a sua confiança e qualidade de vida.
              </p>
              <p>
                Acredito em um atendimento direto e transparente, onde você entende cada passo do que estamos fazendo. Aqui, cada detalhe importa.
              </p>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              <li className="flex items-center gap-3 text-stone-700">
                <div className="w-2 h-2 rounded-full bg-amber-600"></div>
                Especialista em Implantes
              </li>
              <li className="flex items-center gap-3 text-stone-700">
                <div className="w-2 h-2 rounded-full bg-amber-600"></div>
                Lentes em Resinas Premium
              </li>
              <li className="flex items-center gap-3 text-stone-700">
                <div className="w-2 h-2 rounded-full bg-amber-600"></div>
                Especialista em Sisos
              </li>
              <li className="flex items-center gap-3 text-stone-700">
                <div className="w-2 h-2 rounded-full bg-amber-600"></div>
                Cirurgia Oral Avançada
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 3. RESULTADOS REAIS SECTION */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8 text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-stone-800 mb-4">Transformações que inspiram</h2>
          <p className="text-lg text-stone-500 max-w-2xl mx-auto">
            Confira alguns resultados reais de pacientes que recuperaram a alegria de sorrir com nossos tratamentos de excelência.
          </p>
        </div>
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_IMAGES.map((img, index) => (
              <div 
                key={index}
                className="group relative overflow-hidden rounded-xl aspect-square cursor-pointer bg-stone-100 shadow-md hover:shadow-xl transition-all"
                onClick={() => setSelectedImage(img)}
              >
                <img 
                  src={img} 
                  alt={`Resultado ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white/90 px-4 py-2 rounded-full text-sm font-bold text-stone-800">Ampliar imagem</span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-stone-400 mt-8 italic">
            *Resultados podem variar de pessoa para pessoa. Fotos autorizadas para fins educativos.
          </p>
        </div>
      </section>

      {/* 4. POR QUE CONFIAR EM MIM? SECTION */}
      <section className="py-24 bg-stone-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-800">Por que escolher o meu cuidado?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {TRUST_CARDS.map((card, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow">
                <div className="mb-6">{card.icon}</div>
                <h3 className="text-xl font-bold text-stone-800 mb-3">{card.title}</h3>
                <p className="text-stone-600 leading-relaxed">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA INTERMEDIÁRIO SECTION */}
      <section className="py-16 bg-stone-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-900/20 via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
          <h2 className="text-2xl md:text-3xl font-serif font-medium mb-8">
            Dúvidas sobre o tratamento? Vamos conversar sem compromisso.
          </h2>
          <WhatsAppButton text="Falar agora no WhatsApp" />
        </div>
      </section>

      {/* 6. COMO FUNCIONA A PRIMEIRA CONSULTA SECTION */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-800">Sua jornada para um novo sorriso</h2>
            <p className="mt-4 text-stone-500 font-medium">Transparência em todas as etapas, desde o primeiro 'oi'.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Desktop Connector Line */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-stone-100 -translate-y-1/2 -z-10"></div>
            {STEPS.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center group">
                <div className="w-16 h-16 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center mb-6 border-4 border-white shadow-lg group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-stone-800 mb-3">{step.title}</h3>
                <p className="text-stone-600">{step.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <div className="inline-block bg-amber-50 border border-amber-100 rounded-xl p-4 text-amber-800 font-medium">
              Lembre-se: a primeira consulta é <span className="font-bold underline">totalmente gratuita</span> e sem compromisso.
            </div>
          </div>
        </div>
      </section>

      {/* 7. MAIS PROVAS (BASTIDORES) SECTION */}
      <section className="py-24 bg-stone-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-800 mb-4">Nosso dia a dia</h2>
              <p className="text-lg text-stone-600">Acompanhe um pouco da estrutura e carinho envolvidos em cada atendimento.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="relative group overflow-hidden rounded-2xl aspect-[4/3] bg-stone-200">
               <img src={EXPERT_IMAGES.action1} alt="Consultório" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
               <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur p-4 rounded-lg">
                 <p className="text-stone-800 font-bold text-sm">Tecnologia de ponta para você</p>
               </div>
            </div>
            <div className="relative group overflow-hidden rounded-2xl aspect-[4/3] bg-stone-200">
               <img src={EXPERT_IMAGES.action2} alt="Atendimento" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
               <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur p-4 rounded-lg">
                 <p className="text-stone-800 font-bold text-sm">Cuidado em cada detalhe</p>
               </div>
            </div>
            <div className="relative group overflow-hidden rounded-2xl aspect-[4/3] bg-stone-200">
               <img src={EXPERT_IMAGES.bio} alt="Profissionalismo" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
               <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur p-4 rounded-lg">
                 <p className="text-stone-800 font-bold text-sm">Atendimento personalizado</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CTA FINAL SECTION */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl text-center">
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-stone-800 mb-8 leading-tight">
            Pronto para conquistar o sorriso que você sempre quis?
          </h2>
          <p className="text-xl text-stone-600 mb-12 max-w-2xl mx-auto">
            Não deixe para depois a saúde e a estética do seu sorriso. Clique abaixo e agende agora sua avaliação gratuita.
          </p>
          <WhatsAppButton 
            text="Sim! Quero minha consulta gratuita agora" 
            className="items-center"
            showMicrotext={true}
          />
        </div>
      </section>

      {/* 9. FOOTER SECTION */}
      <footer className="py-12 bg-stone-100 border-t border-stone-200">
        <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h4 className="text-2xl font-serif font-bold text-stone-800 mb-2">{EXPERT_DATA.name}</h4>
            <p className="text-stone-500 font-medium mb-1">{EXPERT_DATA.profession}</p>
            <div className="flex flex-col gap-1 text-sm text-stone-400 mt-4">
              <span className="flex items-center justify-center md:justify-start gap-2"><MapPin className="w-4 h-4" /> {EXPERT_DATA.location} • {EXPERT_DATA.address}</span>
              <span className="flex items-center justify-center md:justify-start gap-2"><Clock className="w-4 h-4" /> {EXPERT_DATA.hours}</span>
            </div>
          </div>
          <div className="flex flex-col items-center md:items-end gap-4">
            <a 
              href={EXPERT_DATA.instagram} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-stone-600 hover:text-amber-700 transition-colors font-bold"
            >
              <Instagram className="w-6 h-6" />
              Siga no Instagram
            </a>
            <p className="text-xs text-stone-400">
              © {new Date().getFullYear()} {EXPERT_DATA.name}. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>

      <Lightbox 
        image={selectedImage} 
        onClose={() => setSelectedImage(null)} 
      />
    </div>
  );
};

export default App;
