'use client';

import { useState, useEffect, useCallback } from 'react';
import { ScrollReveal, StaggeredReveal } from './ui/ScrollReveal';

const testimonials = [
  {
    id: 1,
    name: 'Macarrão',
    role: 'Frequentador - Bar do Luiz Mauro',
    date: 'Dezembro 2024',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces',
    rating: 5,
    text: 'O Rogerinho é o cara! Já vi vários shows dele no Bar do Luiz Mauro e a energia é sempre lá em cima. Ele toca de tudo - sertanejo, pagode, samba, MPB - e o povo canta tudo junto. No último aniversário do bar ele segurou 4 horas de show sem parar, todo mundo dançando. É o melhor da região, sem dúvida!',
    eventType: 'Show em Bar',
    highlight: '4 horas de show no aniversário do bar',
  },
  {
    id: 2,
    name: 'Bigorna',
    role: 'Produtor de Eventos - Nova Fátima',
    date: 'Novembro 2024',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=faces',
    rating: 5,
    text: 'Trabalho com eventos há anos e o Rogerinho é dos poucos que entrega tudo: voz, repertório, profissionalismo e estrutura. Já contratei para festas de peão, casamentos e eventos da prefeitura. Ele chega cedo, soundcheck perfeito, trata todo mundo com respeito e o show é garantido. O público de Nova Fátima e região já conhece e pede por nome!',
    eventType: 'Produção de Eventos',
    highlight: 'Contratado para festas de peão, casamentos e eventos oficiais',
  },
  {
    id: 3,
    name: 'Luiz Mauro',
    role: 'Proprietário - Bar do Luiz Mauro',
    date: 'Outubro 2024',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces',
    rating: 5,
    text: 'Tenho o Rogerinho como atração fixa no meu bar e é a melhor decisão que tomei. Quando ele toca, a casa lota! O pessoal vem de Nova Fátima, Taiaa, Don Joaquim, Bandeirante, Agtaruva... todo mundo sabe que no dia do Rogerinho tem show bom. Ele entende o público, faz o repertório na hora, interage, é um artista completo. Meu faturamento dobrou nos dias dele!',
    eventType: 'Show Residente',
    highlight: 'Casa lotada e faturamento dobrado nos dias de show',
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [autoPlay, setAutoPlay] = useState(true);

  const itemsPerView = typeof window !== 'undefined'
    ? (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1)
    : 3;

  const maxIndex = testimonials.length - itemsPerView;

  useEffect(() => {
    const handleResize = () => {
      const newItemsPerView = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
      setCurrentIndex(prev => Math.min(prev, testimonials.length - newItemsPerView));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-play
  useEffect(() => {
    if (!autoPlay) return;
    const interval = setInterval(() => {
      setCurrentIndex(prev => prev >= maxIndex ? 0 : prev + 1);
    }, 5000);
    return () => clearInterval(interval);
  }, [autoPlay, maxIndex]);

  const next = useCallback(() => {
    setAutoPlay(false);
    setCurrentIndex(prev => prev >= maxIndex ? 0 : prev + 1);
    setTimeout(() => setAutoPlay(true), 8000);
  }, [maxIndex]);

  const prev = useCallback(() => {
    setAutoPlay(false);
    setCurrentIndex(prev => prev <= 0 ? maxIndex : prev - 1);
    setTimeout(() => setAutoPlay(true), 8000);
  }, [maxIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    if (Math.abs(diff) > 50) {
      diff > 0 ? next() : prev();
    }
    setTouchStart(null);
  };

  const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + itemsPerView);

  return (
    <section
      id="depoimentos"
      className="relative py-24 lg:py-32 overflow-hidden"
      aria-labelledby="testimonials-title"
    >
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal delay={0}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-500 text-sm font-medium mb-4">
              O que dizem meus clientes
            </span>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2 id="testimonials-title" className="section-title">Depoimentos</h2>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="section-subtitle">
              Histórias reais de quem viveu a experiência de ter um show inesquecível
            </p>
          </ScrollReveal>
        </div>

        {/* Carousel */}
        <div className="relative" role="region" aria-label="Carrossel de depoimentos">
          {/* Previous Button */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-16 w-14 h-14 rounded-full bg-stage-900/80 backdrop-blur-sm border border-stage-700/50 text-stage-400 hover:text-gold-500 hover:border-gold-500/30 hover:bg-gold-500/10 flex items-center justify-center transition-all duration-300 shadow-lg z-10 hidden lg:flex"
            aria-label="Depoimento anterior"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Next Button */}
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-16 w-14 h-14 rounded-full bg-stage-900/80 backdrop-blur-sm border border-stage-700/50 text-stage-400 hover:text-gold-500 hover:border-gold-500/30 hover:bg-gold-500/10 flex items-center justify-center transition-all duration-300 shadow-lg z-10 hidden lg:flex"
            aria-label="Próximo depoimento"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Track */}
          <div
            className="flex gap-6 transition-transform duration-500 ease-out touch-pan-x"
            style={{ transform: `translateX(-${(currentIndex / Math.max(1, testimonials.length - itemsPerView)) * 100}%)` }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <StaggeredReveal staggerDelay={100}>
              {visibleTestimonials.map((testimonial, index) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
              ))}
            </StaggeredReveal>
          </div>

          {/* Dots Indicators */}
          <div className="flex justify-center gap-2 mt-10" role="tablist" aria-label="Indicadores de depoimentos">
            {Array.from({ length: Math.max(1, testimonials.length - itemsPerView + 1) }, (_, i) => (
              <button
                key={i}
                onClick={() => {
                  setAutoPlay(false);
                  setCurrentIndex(i);
                  setTimeout(() => setAutoPlay(true), 8000);
                }}
                role="tab"
                aria-selected={i === currentIndex}
                aria-label={`Ir para depoimento ${i + 1}`}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === currentIndex
                    ? 'bg-gold-500 w-8 shadow-gold-glow'
                    : 'bg-stage-600 hover:bg-gold-500/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats */}
        <ScrollReveal delay={300} className="mt-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <StatCard value="4.9/5" label="Avaliação Média" icon="⭐" />
            <StatCard value="500+" label="Clientes Satisfeitos" icon="👥" />
            <StatCard value="98%" label="Taxa de Recomendação" icon="💚" />
            <StatCard value="15+" label="Anos de Confiança" icon="🏆" />
          </div>
        </ScrollReveal>

        {/* Google Reviews Link */}
        <ScrollReveal delay={400} className="mt-12 text-center">
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-stage-900/50 border border-gold-500/30 text-gold-500 font-medium hover:bg-gold-500/10 hover:border-gold-500 transition-all duration-300"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.92 1.76-5.08 1.76-3.093 0-5.733-1.253-7.72-3.253v2.52h-4.307V8.373h4.107v1.987c.867-1.213 2.107-2.227 3.6-3.013 1.173-.6 2.493-.933 3.96-.933 1.48 0 2.84.24 4.08.72.987.373 1.76.96 2.347 1.72.293.387.44.747.44 1.067zm-4.88 4.573c-1.72 0-3.213-.64-4.413-1.933-1.2-1.293-1.8-2.947-1.8-4.96 0-2.013.6-3.667 1.8-4.96 1.2-1.307 2.693-1.947 4.413-1.947 1.693 0 3.173.64 4.373 1.92 1.2 1.28 1.8 2.933 1.8 4.933 0 1.973-.6 3.613-1.8 4.907-1.2 1.28-2.68 1.92-4.373 1.92zm1.6-5.307v5.307h3.2c-.24-1.227-.8-2.227-1.667-3.013-.867-.787-1.973-1.213-3.32-1.213-.96 0-1.813.187-2.547.547v-1.627h4.333z" />
            </svg>
            Ver todas as avaliações no Google
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) {
  return (
    <article className="card-stage flex-shrink-0 w-full sm:max-w-[350px] lg:max-w-[400px] relative overflow-hidden" style={{ animationDelay: `${index * 100}ms` }}>
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-500 via-gold-400 to-crimson-500" aria-hidden="true" />

      <div className="p-6 lg:p-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <img
            src={testimonial.avatar}
            alt=""
            className="w-14 h-14 rounded-full border-2 border-gold-500/30 object-cover"
            loading="lazy"
          />
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-stage-50 truncate">{testimonial.name}</h4>
            <p className="text-sm text-gold-500 font-medium">{testimonial.role}</p>
            <p className="text-xs text-stage-500">{testimonial.date}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium bg-gold-500/20 text-gold-500 border border-gold-500/30 whitespace-nowrap`}>
            {testimonial.eventType}
          </span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-4" aria-label={`Avaliação: ${testimonial.rating} de 5 estrelas`}>
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className="w-5 h-5 text-gold-500 fill-current"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>

        {/* Quote */}
        <blockquote className="relative">
          <svg className="absolute -top-2 -left-1 w-8 h-8 text-gold-500/20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14.017 21v-7.391c0-3.936 2.583-7.125 6.357-7.125 1.798 0 3.43.736 4.605 1.912l-1.69 1.69c-.838-.747-1.952-1.191-3.143-1.191-2.167 0-3.917 1.472-3.917 3.609v2.253h-5.312zm-10.404 0v-7.391c0-3.936 2.583-7.125 6.357-7.125 1.798 0 3.43.736 4.605 1.912l-1.69 1.69c-.838-.747-1.952-1.191-3.143-1.191-2.167 0-3.917 1.472-3.917 3.609v2.253h-5.312z" />
          </svg>
          <p className="text-stage-300 leading-relaxed relative z-10">
            "{testimonial.text}"
          </p>
        </blockquote>

        {/* Highlight */}
        <div className="mt-6 pt-4 border-t border-stage-700/30">
          <div className="flex items-center gap-2 text-sm">
            <svg className="w-4 h-4 text-gold-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-stage-400">Destaque:</span>
            <span className="font-medium text-stage-300">{testimonial.highlight}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

function StatCard({ value, label, icon }: { value: string; label: string; icon: string }) {
  return (
    <div className="card-stage text-center p-6 hover:scale-[1.02] transition-transform duration-300">
      <div className="text-3xl mb-3" aria-hidden="true">{icon}</div>
      <div className="font-display text-3xl lg:text-4xl font-bold bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent mb-1">
        {value}
      </div>
      <div className="text-sm text-stage-400 font-medium">{label}</div>
    </div>
  );
}