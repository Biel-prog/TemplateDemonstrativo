import React, { useEffect, useState } from 'react';
import { 
  Phone, MapPin, Clock, AtSign, CheckCircle2, Sparkles, 
  Star, ChevronLeft, ChevronRight, MessageSquare, X, Send
} from 'lucide-react';

function App() {
  const carouselSlides = [
    {
      title: "Bem-vinda à [Clínica] ✨",
      subtitle: "Nossa estrutura moderna reflete o cuidado e a excelência que você merece em cada tratamento.",
      image: "https://images.unsplash.com/photo-1769698678497-c41f0ab47c3e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      title: "Recepção com Carinho 💕",
      subtitle: "Ambiente acolhedor e sofisticado, preparado para receber você com todo o conforto.",
      image: "https://plus.unsplash.com/premium_photo-1661923784033-5ce6b310ff99?q=80&w=1281&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      title: "Tecnologia de Ponta 🛠️",
      subtitle: "Equipamentos modernos e esterilizados para garantir os melhores resultados com segurança.",
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80"
    },
    {
      title: "Referência em [Sua Cidade] ⭐",
      subtitle: "Há anos transformando vidas e elevando a autoestima das mulheres da nossa região.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      title: "Relaxe e Descontraia 🪑",
      subtitle: "Salas de atendimento confortáveis para você se sentir em casa enquanto se cuida.",
      image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200"
    }
  ];

  const [activeSlide, setActiveSlide] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { role: 'bot', content: '💖 Olá! Sou a assistente virtual da [Nome da Clínica]. Estou aqui para tirar suas dúvidas sobre nossos tratamentos. Pergunte sobre preços, agendamentos, resultados... O que você gostaria de saber?' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  
  // Número genérico para o template
  const whatsappLink = "https://wa.me/5500000000000?text=Olá! Gostaria de saber mais sobre a personalização deste site para a minha clínica.";

  useEffect(() => {
    if (isCarouselPaused) return;
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % carouselSlides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [carouselSlides.length, isCarouselPaused]);

  const getBotResponse = (message) => {
    const text = message.toLowerCase();
    if (text.includes('preço') || text.includes('valor') || text.includes('quanto custa')) {
      return 'Nossos valores variam conforme o protocolo. Posso enviar agora uma condição especial para avaliação gratuita ou marcar uma ligação com nossa equipe. Qual tratamento tem interesse?';
    }
    if (text.includes('agendar') || text.includes('consulta') || text.includes('horário')) {
      return 'Claro! Temos vagas para esta semana. Me informe o melhor dia e hora que posso verificar a disponibilidade. Ou prefere o link direto do WhatsApp?';
    }
    if (text.includes('localização') || text.includes('onde') || text.includes('endereço')) {
      return 'Estamos localizados na [Endereço da sua Clínica], no bairro [Bairro] em [Sua Cidade]. É super fácil de chegar!';
    }
    return 'Que maravilha! Vou verificar sua dúvida e responder agora mesmo. Se quiser, posso também enviar o contato rápido do WhatsApp para agendar sua avaliação gratuita. 💕';
  };

  const sendChatMessage = () => {
    const message = chatInput.trim();
    if (!message) return;

    setChatMessages((current) => [...current, { role: 'user', content: message }]);
    setChatInput('');
    setIsTyping(true);

    setTimeout(() => {
      setChatMessages((current) => [...current, { role: 'bot', content: getBotResponse(message) }]);
      setIsTyping(false);
    }, 900);
  };

  const handleNextSlide = () => setActiveSlide((current) => (current + 1) % carouselSlides.length);
  const handlePrevSlide = () => setActiveSlide((current) => (current - 1 + carouselSlides.length) % carouselSlides.length);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 font-sans text-slate-900 overflow-x-hidden selection:bg-emerald-600 selection:text-white">
      
      {/* HEADER GENÉRICO PREMIUM */}
      <header className="fixed w-full bg-white/90 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.05)] z-40 border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 h-24 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-teal-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-200">
               <span className="text-white text-2xl font-serif italic font-bold">C</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold tracking-widest text-slate-800 uppercase leading-none">[Sua Clínica]</span>
              <span className="text-xs text-emerald-600 font-semibold tracking-widest uppercase mt-1">Estética Avançada</span>
            </div>
          </div>
          <nav className="hidden md:flex gap-8 font-medium text-slate-600">
            <a href="#servicos" className="hover:text-emerald-600 transition-colors">Tratamentos</a>
            <a href="#resultados" className="hover:text-emerald-600 transition-colors">Resultados</a>
            <a href="#depoimentos" className="hover:text-emerald-600 transition-colors">Avaliações</a>
          </nav>
          <div className="hidden md:flex items-center gap-4">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-green-500 flex items-center justify-center text-white hover:scale-110 transition-all shadow-lg hover:shadow-xl">
              <AtSign size={24} className="drop-shadow-sm" />
            </a>
            <a href={whatsappLink} className="bg-gradient-to-r from-emerald-600 to-teal-500 text-white px-8 py-3 rounded-full font-bold hover:scale-105 transition-all shadow-xl shadow-emerald-200/50 flex items-center gap-2">
              <Phone size={18} className="animate-pulse" /> AGENDAR AGORA
            </a>
          </div>
        </div>
      </header>

      {/* HERO VIBRANTE E NEUTRA */}
      <section className="pt-40 pb-24 px-4 bg-[radial-gradient(circle_at_top_right,_rgba(16,185,129,0.15),_transparent_30%),radial-gradient(circle_at_bottom_left,_rgba(20,184,166,0.10),_transparent_18%),linear-gradient(180deg,#fff 0%,#f0fdf4 100%)]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="text-left relative z-10 animate-appear">
            <div className="absolute -left-10 -top-10 w-36 h-36 bg-emerald-300/30 rounded-full blur-3xl"></div>
            <span className="inline-flex items-center gap-2 px-5 py-2 bg-white text-emerald-700 rounded-full text-sm font-bold mb-8 shadow-sm border border-emerald-100 uppercase tracking-wider">
              <Star size={16} className="text-yellow-400 fill-yellow-400" /> Referência em [Sua Cidade]
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-[1.05] mb-8">
              Transforme sua beleza com <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">tecnologia de ponta</span> e cuidado excepcional.
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed font-medium">
              Esqueça procedimentos antigos. Experimente a estética avançada com resultados visíveis desde a primeira sessão.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <a href={whatsappLink} className="flex items-center justify-center gap-3 bg-gradient-to-r from-emerald-600 to-teal-500 text-white px-10 py-5 rounded-3xl font-bold text-lg hover:scale-105 transition-all shadow-2xl hover:-translate-y-1">
                <Sparkles size={22} className="text-white" /> Testar Chatbot de Agendamento
              </a>
            </div>
          </div>

          <div className="relative animate-appear" onMouseEnter={() => setIsCarouselPaused(true)} onMouseLeave={() => setIsCarouselPaused(false)}>
            <div className="rounded-[2.5rem] overflow-hidden shadow-[0_40px_120px_rgba(16,185,129,0.16)] relative z-10 border border-white/70 group">
              <img
                src={carouselSlides[activeSlide].image}
                alt={carouselSlides[activeSlide].title}
                className="w-full h-[550px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-4 text-white">
                <span className="text-xs uppercase tracking-[0.35em] text-teal-200 font-semibold">Estrutura Premium</span>
                <h3 className="text-3xl md:text-4xl font-bold tracking-tight">{carouselSlides[activeSlide].title}</h3>
                <p className="max-w-xl text-sm sm:text-base text-slate-100">{carouselSlides[activeSlide].subtitle}</p>
              </div>
              <div className="absolute inset-y-0 left-0 w-full flex items-center justify-between px-4">
                <button type="button" onClick={handlePrevSlide} className="w-11 h-11 rounded-full bg-white/90 text-slate-900 shadow-xl hover:bg-white transition-colors flex items-center justify-center">
                  <ChevronLeft size={22} />
                </button>
                <button type="button" onClick={handleNextSlide} className="w-11 h-11 rounded-full bg-white/90 text-slate-900 shadow-xl hover:bg-white transition-colors flex items-center justify-center">
                  <ChevronRight size={22} />
                </button>
              </div>
            </div>
            <div className="mt-6 flex justify-center gap-2">
              {carouselSlides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all ${activeSlide === index ? 'bg-emerald-600 scale-110' : 'bg-white/80 hover:bg-emerald-300'}`}
                />
              ))}
            </div>
            <div className="absolute top-6 right-6 bg-white p-4 rounded-2xl shadow-2xl border border-emerald-50 z-30 animate-float-slow">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <p className="font-extrabold text-xl text-slate-800">+5.000</p>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Atendimentos</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SESSÃO DE TRATAMENTOS */}
      <section id="servicos" className="py-24 bg-white px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Tratamentos Exclusivos</h2>
            <p className="text-slate-500 text-xl max-w-3xl mx-auto">Apresente seus principais serviços com imagens de alta conversão e descrições persuasivas.</p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-[2rem] overflow-hidden shadow-2xl border border-slate-100 hover:-translate-y-1 transition-transform duration-300 bg-slate-900 text-white">
              <img src="https://images.unsplash.com/photo-1591384640699-9a85bd036da2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Estética Corporal" className="w-full h-64 object-cover" />
              <div className="p-8">
                <span className="text-sm uppercase tracking-[0.35em] text-teal-300 font-bold">Corporal</span>
                <h3 className="mt-4 text-2xl font-bold">Modelagem Avançada</h3>
                <p className="mt-4 text-slate-200 leading-relaxed">Redução de medidas, protocolos corporais e estímulo de colágeno para sua melhor versão.</p>
                <a href={whatsappLink} className="mt-6 inline-flex items-center gap-2 text-teal-100 font-bold hover:text-white">Agendar agora →</a>
              </div>
            </div>

            <div className="rounded-[2rem] overflow-hidden shadow-2xl border border-slate-100 hover:-translate-y-1 transition-transform duration-300 bg-white">
              <img src="https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=800" alt="Facial" className="w-full h-64 object-cover" />
              <div className="p-8">
                <span className="text-sm uppercase tracking-[0.35em] text-emerald-600 font-bold">Facial</span>
                <h3 className="mt-4 text-2xl font-bold text-slate-900">Harmonização Premium</h3>
                <p className="mt-4 text-slate-600 leading-relaxed">Tratamentos completos para rejuvenescer e redefinir seus traços de forma natural.</p>
                <a href={whatsappLink} className="mt-6 inline-flex items-center gap-2 text-emerald-600 font-bold hover:text-emerald-800">Agendar agora →</a>
              </div>
            </div>

            <div className="rounded-[2rem] overflow-hidden shadow-2xl border border-slate-100 hover:-translate-y-1 transition-transform duration-300 bg-slate-900 text-white">
              <img src="https://plus.unsplash.com/premium_photo-1661505071420-1f10ce4108e0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Tecnologia a Laser" className="w-full h-64 object-cover" />
              <div className="p-8">
                <span className="text-sm uppercase tracking-[0.35em] text-teal-300 font-bold">Laser</span>
                <h3 className="mt-4 text-2xl font-bold">Depilação Definitiva</h3>
                <p className="mt-4 text-slate-200 leading-relaxed">Laser seguro e eficaz para redução definitiva de pelos, com máximo conforto.</p>
                <a href={whatsappLink} className="mt-6 inline-flex items-center gap-2 text-teal-100 font-bold hover:text-white">Agendar agora →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHATBOT DE IA */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
        {isChatOpen && (
          <div className="bg-white w-80 h-[min(92vh,560px)] rounded-3xl shadow-2xl border border-slate-100 mb-4 flex flex-col overflow-hidden animate-appear">
            <div className="bg-gradient-to-r from-emerald-600 to-teal-500 p-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center"><Sparkles size={16} /></div>
                <div>
                  <h4 className="font-bold leading-tight">[Clínica] IA</h4>
                  <p className="text-[10px] text-emerald-100 uppercase tracking-wider">Online agora</p>
                </div>
              </div>
              <button type="button" onClick={() => setIsChatOpen(false)} className="hover:bg-white/20 p-1 rounded-full"><X size={20} /></button>
            </div>
            
            <div className="flex-1 p-4 bg-slate-50 overflow-y-auto flex flex-col gap-3">
              {chatMessages.map((message, index) => (
                <div
                  key={index}
                  className={`max-w-[85%] p-3 rounded-3xl shadow-sm border ${message.role === 'bot' ? 'self-start bg-white text-slate-700 border-slate-100' : 'self-end bg-emerald-600 text-white border-emerald-600'}`}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                </div>
              ))}
              {isTyping && (
                <div className="self-start px-4 py-2 rounded-3xl bg-white text-slate-500 text-xs border border-slate-200 shadow-sm">
                  Digitando...
                </div>
              )}
            </div>

            <div className="p-3 bg-white border-t border-slate-100 flex items-center gap-2">
              <input
                type="text"
                placeholder="Simule uma dúvida aqui..."
                className="flex-1 bg-slate-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { sendChatMessage(); } }}
              />
              <button
                type="button"
                onClick={sendChatMessage}
                disabled={!chatInput.trim()}
                className="w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-colors disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 bg-emerald-600 text-white hover:bg-emerald-700"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        )}

        <button 
          type="button"
          onClick={() => setIsChatOpen(!isChatOpen)} 
          className="bg-slate-900 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center relative group"
        >
          {isChatOpen ? <X size={28} /> : <MessageSquare size={28} />}
          {!isChatOpen && <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500"></span>
          </span>}
        </button>
      </div>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-16 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2 text-white mb-6">
              <span className="text-emerald-500 text-3xl font-serif italic font-bold">C</span>
              <span className="text-xl font-bold tracking-widest uppercase">[Nome da Clínica]</span>
            </div>
            <p className="mb-6">A Melhor Clínica Estética da sua região. Elevando a autoestima com protocolos exclusivos e atendimento de excelência.</p>
          </div>
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Endereço</h4>
            <ul className="space-y-4">
              <li className="flex gap-3"><MapPin className="text-emerald-500 shrink-0" /> Rua Exemplo, 1000<br/>Bairro - [Sua Cidade]<br/>00000-000</li>
              <li className="flex items-center gap-3"><Phone className="text-emerald-500 shrink-0" /> (00) 00000-0000</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Horário de Atendimento</h4>
            <ul className="space-y-4">
              <li className="flex gap-3"><Clock className="text-emerald-500 shrink-0" /><div><span className="block font-semibold text-slate-300">Segunda a Sexta</span>09:00 às 20:00</div></li>
              <li className="flex gap-3"><div className="w-6 shrink-0"></div><div><span className="block font-semibold text-slate-300">Sábado</span>09:00 às 13:00</div></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;