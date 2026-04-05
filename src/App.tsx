import React, { useState, useEffect } from 'react';
import { MessageCircle, CheckCircle2, ShieldCheck, Clock, MapPin, Instagram, X, Star } from 'lucide-react';

const EXPERT = {
  name: "Dr. Daniel Fernandes",
  role: "Dentista Especialista em Ortodontia e Clínico",
  city: "Nova Friburgo",
  address: "R. Dr. Ernesto Brasilio, 30 - Sala 405 - Centro, Nova Friburgo - RJ, 28611-120",
  whatsapp: "https://api.whatsapp.com/send/?phone=5522974052883&text=Olá+Dr.+Daniel+.+Eu+gostaria+de+agendar+uma+avaliação+.+",
  instagram: "https://www.instagram.com/dr.danielfernades/"
};

const IMAGES = {
  hero: "https://i.imgur.com/qKQd58m.jpg",
  about: "https://i.imgur.com/KRyb891.jpg",
  gallery: [
    "https://i.imgur.com/U2rxOPX.jpg",
    "https://i.imgur.com/d7sOi2H.jpg",
    "https://i.imgur.com/BQoY2wd.jpg",
    "https://i.imgur.com/dPNeDLE.jpg",
    "https://i.imgur.com/zdx9MCJ.jpg",
    "https://i.imgur.com/or0NMS9.jpg",
    "https://i.imgur.com/dKGebyw.jpg",
    "https://i.imgur.com/7VBiLRi.jpg",
    "https://i.imgur.com/Ttf9Xz9.jpg",
    "https://i.imgur.com/vxnIAPj.jpg",
    "https://i.imgur.com/d7uCbwR.jpg",
    "https://i.imgur.com/dOr44wP.jpg",
    "https://i.imgur.com/KqufFeB.jpg",
    "https://i.imgur.com/NlowPrl.jpg",
    "https://i.imgur.com/eGc9pxh.jpg"
  ],
  behindScenes: [
    "https://i.imgur.com/ohB8fAJ.jpg",
    "https://i.imgur.com/CzH7XN5.jpg",
    "https://i.imgur.com/9KDqUZt.jpg",
    "https://i.imgur.com/EORNg2W.jpg"
  ]
};

function WhatsAppButton({ text, className = "" }: { text: string, className?: string }) {
  return (
    <a
      href={EXPERT.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center justify-center w-full gap-2 bg-[#25D366] hover:bg-[#1ebd57] text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 ${className}`}
    >
      <MessageCircle className="w-6 h-6" />
      <span>{text}</span>
    </a>
  );
}

export default function App() {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  // Prevent scrolling when lightbox is open
  useEffect(() => {
    if (lightboxImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [lightboxImage]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100">
      
      {/* 1. HERO */}
      <section className="relative bg-white pt-8 pb-16 px-6 lg:pt-16 lg:pb-24 overflow-hidden">
        <div className="max-w-3xl mx-auto flex flex-col items-center text-center z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 font-medium text-sm mb-6">
            <MapPin className="w-4 h-4" />
            <span>Atendimento em {EXPERT.city}</span>
          </div>
          
          <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mb-8 leading-tight">
            Eu sou o <span className="text-blue-700 font-playfair italic font-bold text-5xl lg:text-6xl">Dr. Daniel Fernandes</span>
          </h1>
          
          <div className="w-full max-w-md relative mb-8">
            <div className="absolute inset-0 bg-blue-100 rounded-[2rem] transform rotate-3 scale-105 -z-10"></div>
            <img 
              src={IMAGES.hero} 
              alt="Dr. Daniel Fernandes" 
              className="w-full h-auto rounded-[2rem] shadow-2xl object-cover object-top aspect-[4/5]"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <p className="text-lg text-slate-600 mb-8 max-w-lg">
            Especialista em Ortodontia e Estética Dental. Transformo sorrisos com segurança, previsibilidade e foco total no seu bem-estar.
          </p>
          
          <div className="w-full max-w-md">
            <WhatsAppButton text="Agendar primeira consulta gratuita" />
            <p className="text-sm text-slate-500 mt-3 flex items-center justify-center gap-1.5">
              <Clock className="w-4 h-4" /> Resposta rápida • Sem compromisso
            </p>
          </div>
        </div>
      </section>

      {/* 2. QUEM SOU EU */}
      <section className="py-16 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-10 items-center">
          <div className="w-full md:w-2/5">
            <img 
              src={IMAGES.about} 
              alt="Dr. Daniel Fernandes no consultório" 
              className="w-full rounded-2xl shadow-lg object-cover aspect-[3/4]"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="w-full md:w-3/5">
            <h2 className="text-3xl font-bold mb-6 text-slate-900">Muito prazer, sou o Dr. Daniel!</h2>
            <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
              <p>
                Acredito que a odontologia vai muito além dos dentes. Trata-se de devolver a confiança para sorrir, falar e viver sem receios.
              </p>
              <p>
                Meu objetivo é oferecer um atendimento humano, onde você entende exatamente o que está sendo feito, sem surpresas e com foco no resultado que você deseja.
              </p>
              
              <ul className="mt-6 space-y-3">
                {[
                  "Especialista em Ortodontia",
                  "Clínico Geral e Estética Dental",
                  "Especialista em Facetas de Resina",
                  "Atendimento humanizado e transparente"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-blue-600 shrink-0" />
                    <span className="font-medium text-slate-800">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. RESULTADOS REAIS */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Resultados Reais</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Veja algumas das transformações que realizamos. Toque em uma imagem para ampliar.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {IMAGES.gallery.map((img, idx) => (
              <div 
                key={idx} 
                className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group bg-slate-100"
                onClick={() => setLightboxImage(img)}
              >
                <img 
                  src={img} 
                  alt={`Resultado ${idx + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 font-medium bg-black/50 px-3 py-1 rounded-full text-sm backdrop-blur-sm transition-opacity duration-300">
                    Ampliar
                  </span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-slate-400 mt-6">
            * Resultados podem variar de pessoa para pessoa. Imagens autorizadas pelos pacientes.
          </p>
        </div>
      </section>

      {/* 4. POR QUE CONFIAR EM MIM? */}
      <section className="py-16 px-6 bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Por que confiar no meu trabalho?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: ShieldCheck, title: "Avaliação Honesta", desc: "Sem tratamentos desnecessários. Apenas o que você realmente precisa." },
              { icon: MessageCircle, title: "Atendimento Claro", desc: "Explico cada passo do tratamento em uma linguagem que você entende." },
              { icon: Star, title: "Foco no Resultado", desc: "Planejamento focado em entregar estética e função com durabilidade." },
              { icon: CheckCircle2, title: "Materiais Premium", desc: "Utilizo apenas resinas e materiais de alta qualidade comprovada." }
            ].map((card, i) => (
              <div key={i} className="bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-blue-500 transition-colors">
                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-4 text-blue-400">
                  <card.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                <p className="text-slate-400 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA INTERMEDIÁRIO */}
      <section className="py-20 px-6 bg-blue-900 text-white text-center">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
            Dê o primeiro passo para o sorriso que você merece.
          </h2>
          <p className="text-blue-100 text-lg mb-10 max-w-xl">
            Agende sua avaliação inicial sem custo e sem compromisso. Vamos conversar sobre as melhores opções para o seu caso.
          </p>
          <div className="w-full max-w-md">
            <WhatsAppButton text="Quero agendar minha avaliação" />
          </div>
        </div>
      </section>

      {/* 6. COMO FUNCIONA */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-slate-900">Como funciona a primeira consulta?</h2>
          
          <div className="flex flex-col md:flex-row gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -z-10 -translate-y-1/2"></div>
            
            {[
              { step: "1", title: "Contato via WhatsApp", desc: "Clique no botão e envie uma mensagem diretamente para nossa equipe." },
              { step: "2", title: "Agendamento", desc: "Escolha o melhor dia e horário disponível na nossa agenda." },
              { step: "3", title: "Avaliação Presencial", desc: "Compareça à clínica para uma avaliação detalhada e honesta." }
            ].map((item, i) => (
              <div key={i} className="flex-1 flex flex-col items-center text-center bg-white p-6 rounded-2xl shadow-sm border border-slate-100 relative">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mb-4 shadow-md">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-2 text-slate-900">{item.title}</h3>
                <p className="text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <p className="inline-flex items-center gap-2 font-semibold text-blue-700 bg-blue-50 px-6 py-3 rounded-full">
              <CheckCircle2 className="w-5 h-5" />
              Lembrando: A primeira consulta é 100% gratuita.
            </p>
          </div>
        </div>
      </section>

      {/* 7. BASTIDORES */}
      <section className="py-16 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10 text-slate-900">Um pouco dos bastidores</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { src: IMAGES.behindScenes[0], caption: "Foco e precisão em cada procedimento" },
              { src: IMAGES.behindScenes[1], caption: "Atendimento clínico com máximo cuidado" },
              { src: IMAGES.behindScenes[2], caption: "Planejamento detalhado com o paciente" },
              { src: IMAGES.behindScenes[3], caption: "Trabalho em equipe para os melhores resultados" }
            ].map((item, i) => (
              <div key={i} className="rounded-2xl overflow-hidden shadow-md group">
                <img 
                  src={item.src} 
                  alt={`Bastidores ${i + 1}`} 
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="bg-white p-4 text-center border-t border-slate-100">
                  <p className="font-medium text-slate-700">{item.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA FINAL */}
      <section className="py-24 px-6 bg-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 tracking-tight">
            Pronto para transformar seu sorriso?
          </h2>
          <p className="text-xl text-slate-600 mb-10">
            A primeira consulta é o passo mais importante. É gratuita e sem compromisso.
          </p>
          <WhatsAppButton text="Agendar minha consulta agora" className="text-lg py-5" />
        </div>
      </section>

      {/* 9. RODAPÉ */}
      <footer className="bg-slate-950 text-slate-400 py-12 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-white font-bold text-xl mb-1">{EXPERT.name}</h3>
            <p className="text-sm mb-4">{EXPERT.role}</p>
            <p className="text-sm flex items-center justify-center md:justify-start gap-1">
              <MapPin className="w-4 h-4 shrink-0" />
              <span className="max-w-xs">{EXPERT.address}</span>
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-4">
            <a 
              href={EXPERT.instagram} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white hover:text-blue-400 transition-colors"
            >
              <Instagram className="w-5 h-5" />
              <span>@dr.danielfernades</span>
            </a>
            <p className="text-xs text-slate-600">
              © {new Date().getFullYear()} {EXPERT.name}. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>

      {/* LIGHTBOX MODAL */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm">
          <button 
            onClick={() => setLightboxImage(null)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 p-2 bg-black/50 rounded-full transition-colors"
            aria-label="Fechar"
          >
            <X className="w-8 h-8" />
          </button>
          <img 
            src={lightboxImage} 
            alt="Resultado ampliado" 
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
            referrerPolicy="no-referrer"
          />
        </div>
      )}
    </div>
  );
}
