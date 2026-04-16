import React from 'react';
import { Bot, ShieldCheck, Zap, Clock, ArrowRight } from 'lucide-react';

const App = () => {
  const [activeTestimonial, setActiveTestimonial] = React.useState(0);
  const [scrolled, setScrolled] = React.useState(false);

  const testimonials = [
    {
      id: 0,
      quote: "Reduzimos os nossos custos operacionais de suporte em 70% e aumentamos o volume de leads qualificados em apenas 2 meses usando a GROW AI em todo o ecossistema WhatsApp.",
      author: "Carlos Silva",
      role: "CEO, TechCorp Angola",
      company: "TechCorp"
    },
    {
      id: 1,
      quote: "A implementação da GROW AI transformou completamente nosso atendimento ao cliente. Agora operamos 24/7 com a mesma qualidade humana, mas com custos reduzidos em 60%.",
      author: "Maria Santos",
      role: "Diretora de Operações, RetailPlus",
      company: "RetailPlus"
    },
    {
      id: 2,
      quote: "A segurança dos dados foi nossa maior preocupação. A GROW AI nos garantiu total controle e criptografia, atendendo todos os requisitos de compliance da nossa indústria.",
      author: "João Fernandes",
      role: "CTO, FinSecure",
      company: "FinSecure"
    }
  ];

  const handleWhatsAppClick = () => {
    // Substitua pelo seu número de WhatsApp com código do país (ex: 5511999999999 ou 244900000000)
    const phoneNumber = "244937035384";
    const message = "Olá gostaria de automatizar meu negócio";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  React.useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 10000); // Muda a cada 5 segundos

    return () => clearInterval(interval);
  }, [testimonials.length]);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  return (
    <div className="min-h-screen bg-[#FBFBFD] text-[#1D1D1F] font-sans selection:bg-blue-600 selection:text-white">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm py-2'
          : 'bg-white/80 backdrop-blur-md border-b border-gray-100 py-4'
      }`}>
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-[#1D1D1F] rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-300">
              <Bot size={20} className="text-white group-hover:animate-pulse" />
            </div>
            <span className="font-bold tracking-tight text-xl group-hover:text-blue-600 transition-colors duration-300">GROW AI</span>
          </div>
          <button
            onClick={handleWhatsAppClick}
            className="hidden md:block bg-[#1D1D1F] hover:bg-black text-white px-6 py-2.5 rounded-full text-sm font-medium btn-smooth hover-glow btn-press"
          >
            Falar com Especialista
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-36 pb-20 px-6 max-w-6xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-16">
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-blue-600 font-medium text-xs tracking-widest uppercase mb-6 animate-fade-in-down">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Solução Corporativa Premium
          </div>
          
          <h1 className="text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-[1.1] animate-fade-in-up animation-delay-100">
            Escale o seu atendimento comercial com a <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">GROW AI</span>.
          </h1>
          
          <p className="text-lg text-gray-500 mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0 animate-fade-in-up animation-delay-200">
            Inteligência Artificial de última geração desenhada exclusivamente para empresas que exigem segurança, volume e uma interação indistinguível de um vendedor humano.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-fade-in-up animation-delay-300">
            <button
              onClick={handleWhatsAppClick}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-base font-medium shadow-lg shadow-blue-600/20 btn-smooth hover-glow btn-press"
            >
              Começar Agora <ArrowRight size={18} />
            </button>
            <p className="text-sm text-gray-400 font-medium px-4">
              Sem compromisso.
            </p>
          </div>
        </div>
        
        <div className="flex-1 w-full max-w-xl lg:max-w-none relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-100/50 to-transparent rounded-[2.5rem] transform translate-y-4 translate-x-4 -z-10 animate-pulse-slow"></div>
          <img
            src="/hero.png"
            alt="Ambiente Corporativo Hightech"
            className="w-full h-auto rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] object-cover aspect-square md:aspect-[4/3] lg:aspect-square animate-fade-in-left animation-delay-400"
          />
        </div>
      </section>  

      {/* Trust Blocks */}
      <section className="bg-white py-24 border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Confiança para Grandes Operações</h2>
            <p className="text-gray-500">Desenvolvemos uma infraestrutura construída em torno da privacidade do cliente e alta disponibilidade, blindando a sua marca de falhas.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-[#FBFBFD] p-8 rounded-3xl border border-gray-100 hover-lift animate-card-enter animation-delay-100">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group hover:bg-blue-100 transition-all duration-500 ease-out">
                <ShieldCheck size={24} className="group-hover:scale-110 transition-all duration-500 ease-out" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Segurança B2B</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Seus dados de negócios são criptografados e confinados. A GROW AI não partilha a memória da sua empresa com inteligências externas.
              </p>
            </div>

            <div className="bg-[#FBFBFD] p-8 rounded-3xl border border-gray-100 hover-lift animate-card-enter animation-delay-200">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group hover:bg-blue-100 transition-all duration-500 ease-out">
                <Zap size={24} className="group-hover:scale-110 transition-all duration-500 ease-out" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Naturalidade Humana</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Abandone os menus numéricos engessados. Os nossos bots compreendem sotaques regionais, intenções complexas e negociam como um especialista.
              </p>
            </div>

            <div className="bg-[#FBFBFD] p-8 rounded-3xl border border-gray-100 hover-lift animate-card-enter animation-delay-300">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group hover:bg-blue-100 transition-all duration-500 ease-out">
                <Clock size={24} className="group-hover:scale-110 transition-all duration-500 ease-out" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Disponibilidade 24/7</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Nunca mais pare de vender no fim de semana ou feriado. A sua empresa opera em horário integral convertendo leads de forma autônoma.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof + Image */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <div className="bg-[#1D1D1F] rounded-[3rem] overflow-hidden flex flex-col md:flex-row items-center relative text-white animate-scale-in">
          <div className="w-full md:w-1/2 p-12 md:p-16 relative z-10">
            <ShieldCheck size={40} className="text-blue-500 mb-8 opacity-80 animate-float" />
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6 leading-tight">
              Uma aliança para o sucesso do vosso faturamento.
            </h2>

            {/* Carrossel de Testemunhos */}
            <div className="mb-10 relative min-h-[180px]">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className={`absolute inset-0 transition-all duration-500 ease-in-out ${
                    index === activeTestimonial
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 translate-x-10 pointer-events-none'
                  }`}
                >
                  <p className="text-gray-400 text-lg italic mb-4">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
                      <span className="text-blue-300 font-bold">
                        {testimonial.author.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold">{testimonial.author}</p>
                      <p className="text-gray-500 text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Controles do Carrossel */}
            <div className="flex items-center gap-4 mb-8">
              <button
                onClick={prevTestimonial}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center btn-smooth btn-press"
                aria-label="Testemunho anterior"
              >
                <ArrowRight size={20} className="rotate-180" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTestimonial(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ease-out ${
                      index === activeTestimonial
                        ? 'bg-white w-6'
                        : 'bg-white/30 hover:bg-white/50 hover:scale-125'
                    }`}
                    aria-label={`Ir para testemunho ${index + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={nextTestimonial}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center btn-smooth btn-press"
                aria-label="Próximo testemunho"
              >
                <ArrowRight size={20} />
              </button>
            </div>

            <button
              onClick={handleWhatsAppClick}
              className="bg-white hover:bg-gray-100 text-[#1D1D1F] px-8 py-4 rounded-full font-medium btn-smooth shadow-xl hover-glow btn-press"
            >
              Falar com Vendas
            </button>
          </div>
          <div className="w-full md:w-1/2 h-full min-h-[400px] relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#1D1D1F] to-transparent z-10"></div>
            <img
              src="/trust.png"
              alt="Profissionais fechando negócio"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <footer className="text-center py-10 border-t border-gray-200 animate-fade-in-up animation-delay-500">
        <p className="text-gray-400 text-sm">© 2026 GROW AI. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
};

export default App;
