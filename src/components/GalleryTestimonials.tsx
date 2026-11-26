'use client';

import { useState } from 'react';
import { ScrollReveal, StaggeredReveal } from './ui/ScrollReveal';

const videos = [
  {
    id: 'dQw4w9WgXcQ',
    title: 'Ao Vivo - Evidências (Chitãozinho & Xororó)',
    event: 'Casamento - São Paulo/SP',
    date: 'Dez 2024',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
  },
  {
    id: 'dQw4w9WgXcQ',
    title: 'Show Completo - Festival MPB 2024',
    event: 'Festival de Música - Rio de Janeiro/RJ',
    date: 'Out 2024',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
  },
  {
    id: 'dQw4w9WgXcQ',
    title: 'Samba de Raiz - Roda de Samba',
    event: 'Evento Corporativo - Belo Horizonte/MG',
    date: 'Ago 2024',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
  },
  {
    id: 'dQw4w9WgXcQ',
    title: 'Medley Sertanejo Raiz - Ao Vivo',
    event: 'Festa Junina - Campinas/SP',
    date: 'Jun 2024',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
  },
  {
    id: 'dQw4w9WgXcQ',
    title: 'MPB Acústico - Voz e Violão',
    event: 'Jantar Beneficente - Curitiba/PR',
    date: 'Abr 2024',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
  },
  {
    id: 'dQw4w9WgXcQ',
    title: 'Encerramento - Show de Aniversário',
    event: 'Aniversário 50 Anos - Porto Alegre/RS',
    date: 'Fev 2024',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
  },
];

const photos = [
  {
    src: 'https://images.unsplash.com/photo-1501386764607-81c3d5b5f5b8?w=800&h=600&fit=crop',
    alt: 'João Silva cantando no palco com iluminação dourada',
    category: 'Shows',
    event: 'Festival de Verão 2024',
  },
  {
    src: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&h=600&fit=crop',
    alt: 'Close do cantor com microfone em apresentação intimista',
    category: 'Acústico',
    event: 'Jantar Corporativo',
  },
  {
    src: 'https://images.unsplash.com/photo-1516280440614-6746257147b5?w=800&h=600&fit=crop',
    alt: 'Público animado em show ao ar livre',
    category: 'Festivais',
    event: 'Festa Junina Campinas',
  },
  {
    src: 'https://images.unsplash.com/photo-1493225457124-a3eb161f15f7?w=800&h=600&fit=crop',
    alt: 'Cantor com violão em apresentação MPB',
    category: 'MPB',
    event: 'Festival MPB Rio',
  },
  {
    src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&h=600&fit=crop',
    alt: 'Banda completa no palco com iluminação cênica',
    category: 'Banda',
    event: 'Casamento Luxo SP',
  },
  {
    src: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&h=600&fit=crop',
    alt: 'Roda de samba com músicos e cantor',
    category: 'Samba',
    event: 'Evento Corporativo BH',
  },
  {
    src: 'https://images.unsplash.com/photo-1527124917961-ee5b3bf0e3b2?w=800&h=600&fit=crop',
    alt: 'Cantor interagindo com público em casamento',
    category: 'Casamentos',
    event: 'Casamento Maria & João',
  },
  {
    src: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&h=600&fit=crop',
    alt: 'Estrutura de som e iluminação para grande evento',
    category: 'Estrutura',
    event: 'Formatura USP 2024',
  },
];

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

export default function GalleryTestimonials() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  return (
    <section
      id="galeria-depoimentos"
      className="relative py-10 lg:py-14 overflow-hidden"
      aria-labelledby="gallery-testimonials-title"
    >
      <div className="section-container">
        {/* Main Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-10">
          <ScrollReveal delay={0}>
            <span className="inline-block px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-500 text-xs font-medium mb-2">
              Galeria & Depoimentos
            </span>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2 id="gallery-testimonials-title" className="section-title">Vídeos, Fotos & Depoimentos</h2>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="section-subtitle">
              Momentos especiais nos palcos e histórias reais de quem viveu a experiência
            </p>
          </ScrollReveal>
        </div>

        {/* =============================================
             GALERIA: VÍDEOS (compact horizontal)
             ============================================= */}
        <ScrollReveal delay={100}>
          <div id="videos-section" className="mb-8 lg:mb-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-xl lg:text-2xl font-bold bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">
                Vídeos
              </h3>
              <a
                href="https://youtube.com/@rogerinhoshow"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stage-900/50 border border-gold-500/30 text-gold-500 font-medium text-xs hover:bg-gold-500/10 hover:border-gold-500 transition-all duration-300"
              >
                Ver Canal
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>

            {/* Videos Compact Horizontal Grid */}
            <div className="w-full grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-2.5">
              <StaggeredReveal staggerDelay={50}>
                {videos.map((video, index) => (
                  <CompactVideoCard key={index} video={video} onClick={() => setSelectedVideo(video.id)} />
                ))}
              </StaggeredReveal>
            </div>
          </div>
        </ScrollReveal>

        {/* =============================================
             GALERIA: FOTOS (compact horizontal)
             ============================================= */}
        <ScrollReveal delay={200}>
          <div id="photos-section" className="mb-10 lg:mb-12">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-xl lg:text-2xl font-bold bg-gradient-to-r from-rose-400 to-rose-600 bg-clip-text text-transparent">
                Fotos
              </h3>
              <a
                href="https://instagram.com/rogerinhoshow"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stage-900/50 border border-rose-500/30 text-rose-500 font-medium text-xs hover:bg-rose-500/10 hover:border-rose-500 transition-all duration-300"
              >
                Ver Instagram
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>

            {/* Photos Compact Horizontal Grid */}
            <div className="w-full grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-2">
              <StaggeredReveal staggerDelay={40}>
                {photos.map((photo, index) => (
                  <CompactPhotoCard key={index} photo={photo} onClick={() => setSelectedPhoto(index)} />
                ))}
              </StaggeredReveal>
            </div>
          </div>
        </ScrollReveal>

        {/* =============================================
             DEPOIMENTOS (separate section, compact horizontal)
             ============================================= */}
        <ScrollReveal delay={300}>
          <div id="testimonials-section">
            <h3 className="font-display text-xl lg:text-2xl font-bold bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent text-center mb-6">
              Depoimentos
            </h3>

            {/* Testimonials Compact Horizontal Grid */}
            <div className="w-full grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-3">
              <StaggeredReveal staggerDelay={60}>
                {testimonials.map((testimonial, index) => (
                  <CompactTestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
                ))}
              </StaggeredReveal>
            </div>

            {/* Stats - ultra compact */}
            <ScrollReveal delay={400} className="mt-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                <CompactStatCard value="4.9/5" label="Avaliação" icon="⭐" />
                <CompactStatCard value="500+" label="Clientes" icon="👥" />
                <CompactStatCard value="98%" label="Recomendam" icon="💚" />
                <CompactStatCard value="15+" label="Anos" icon="🏆" />
              </div>
            </ScrollReveal>

            {/* Google Reviews Link - ultra compact */}
            <ScrollReveal delay={500} className="mt-4 text-center">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-stage-900/50 border border-gold-500/30 text-gold-500 font-medium text-xs hover:bg-gold-500/10 hover:border-gold-500 transition-all duration-300"
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.92 1.76-5.08 1.76-3.093 0-5.733-1.253-7.72-3.253v2.52h-4.307V8.373h4.107v1.987c.867-1.213 2.107-2.227 3.6-3.013 1.173-.6 2.493-.933 3.96-.933 1.48 0 2.84.24 4.08.72.987.373 1.76.96 2.347 1.72.293.387.44.747.44 1.067zm-4.88 4.573c-1.72 0-3.213-.64-4.413-1.933-1.2-1.293-1.8-2.947-1.8-4.96 0-2.013.6-3.667 1.8-4.96 1.2-1.307 2.693-1.947 4.413-1.947 1.693 0 3.173.64 4.373 1.92 1.2 1.28 1.8 2.933 1.8 4.933 0 1.973-.6 3.613-1.8 4.907-1.2 1.28-2.68 1.92-4.373 1.92zm1.6-5.307v5.307h3.2c-.24-1.227-.8-2.227-1.667-3.013-.867-.787-1.973-1.213-3.32-1.213-.96 0-1.813.187-2.547.547v-1.627h4.333z" />
                </svg>
                Ver avaliações no Google
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </ScrollReveal>
          </div>
        </ScrollReveal>
      </div>

      {/* Modals - rendered outside the grid */}
      {selectedVideo && (
        <VideoModal videoId={selectedVideo} onClose={() => setSelectedVideo(null)} />
      )}
      {selectedPhoto !== null && (
        <PhotoModal
          photo={photos[selectedPhoto]}
          onClose={() => setSelectedPhoto(null)}
          onNext={() => setSelectedPhoto((selectedPhoto + 1) % photos.length)}
          onPrev={() => setSelectedPhoto((selectedPhoto - 1 + photos.length) % photos.length)}
        />
      )}
    </section>
  );
}

// Compact Video Card - smaller aspect ratio, minimal padding
function CompactVideoCard({ video, onClick }: { video: typeof videos[0]; onClick: () => void }) {
  return (
    <article className="card-stage group relative overflow-hidden cursor-pointer" onClick={onClick}>
      <div className="relative aspect-[16/9] overflow-hidden">
        <img
          src={video.thumbnail}
          alt=""
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stage-950/90 via-transparent to-transparent" aria-hidden="true" />
        <button
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          aria-label={`Assistir: ${video.title}`}
        >
          <div className="w-10 h-10 rounded-full bg-gold-500 flex items-center justify-center shadow-gold-glow transform group-hover:scale-110 transition-transform duration-200">
            <svg className="w-5 h-5 text-stage-950 ml-0.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </button>
        <div className="absolute bottom-0 left-0 right-0 p-2 text-white">
          <span className="inline-block px-1.5 py-0.5 rounded-full bg-gold-500 text-stage-950 text-[10px] font-medium">
            YouTube
          </span>
        </div>
      </div>
      <div className="p-2">
        <h4 className="font-semibold text-stage-50 text-[13px] mb-0.5 line-clamp-1">{video.title}</h4>
        <p className="text-[11px] text-stage-500">{video.event}</p>
        <p className="text-[10px] text-stage-600">{video.date}</p>
      </div>
    </article>
  );
}

// Compact Photo Card - smaller, square-ish
function CompactPhotoCard({ photo, onClick }: { photo: typeof photos[0]; onClick: () => void }) {
  return (
    <article className="card-stage group relative overflow-hidden cursor-pointer aspect-square" onClick={onClick}>
      <img
        src={photo.src}
        alt={photo.alt}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-stage-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-2" aria-hidden="true">
        <div className="w-full">
          <span className="inline-block px-1.5 py-0.5 rounded-full bg-gold-500 text-stage-950 text-[10px] font-medium mb-0.5">
            {photo.category}
          </span>
          <p className="text-white font-medium text-[12px] truncate">{photo.event}</p>
        </div>
      </div>
      <div className="absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button
          className="w-7 h-7 rounded-full bg-stage-900/80 backdrop-blur-sm text-stage-50 hover:text-gold-500 flex items-center justify-center"
          aria-label="Ampliar foto"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </button>
      </div>
    </article>
  );
}

// Compact Testimonial Card - reduced size, horizontal layout optimized
function CompactTestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) {
  return (
    <article className="card-stage relative overflow-hidden" style={{ animationDelay: `${index * 100}ms` }}>
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-gold-500 via-gold-400 to-crimson-500" aria-hidden="true" />

      <div className="p-3 lg:p-4">
        {/* Header */}
        <div className="flex items-center gap-2.5 mb-3">
          <img
            src={testimonial.avatar}
            alt=""
            className="w-9 h-9 rounded-full border-2 border-gold-500/30 object-cover flex-shrink-0"
            loading="lazy"
          />
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-stage-50 truncate text-sm">{testimonial.name}</h4>
            <p className="text-[11px] text-gold-500 font-medium">{testimonial.role}</p>
            <p className="text-[10px] text-stage-500">{testimonial.date}</p>
          </div>
          <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-medium bg-gold-500/20 text-gold-500 border border-gold-500/30 whitespace-nowrap`}>
            {testimonial.eventType}
          </span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-0.5 mb-2" aria-label={`Avaliação: ${testimonial.rating} de 5 estrelas`}>
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className="w-3.5 h-3.5 text-gold-500 fill-current"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>

        {/* Quote - compact */}
        <blockquote className="relative">
          <svg className="absolute -top-1 -left-1 w-5 h-5 text-gold-500/20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14.017 21v-7.391c0-3.936 2.583-7.125 6.357-7.125 1.798 0 3.43.736 4.605 1.912l-1.69 1.69c-.838-.747-1.952-1.191-3.143-1.191-2.167 0-3.917 1.472-3.917 3.609v2.253h-5.312zm-10.404 0v-7.391c0-3.936 2.583-7.125 6.357-7.125 1.798 0 3.43.736 4.605 1.912l-1.69 1.69c-.838-.747-1.952-1.191-3.143-1.191-2.167 0-3.917 1.472-3.917 3.609v2.253h-5.312z" />
          </svg>
          <p className="text-stage-300 leading-snug text-[13px] relative z-10 line-clamp-4">
            "{testimonial.text}"
          </p>
        </blockquote>

        {/* Highlight */}
        <div className="mt-3 pt-2 border-t border-stage-700/30">
          <div className="flex items-center gap-1 text-[11px]">
            <svg className="w-3 h-3 text-gold-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-stage-500">Destaque:</span>
            <span className="font-medium text-stage-300 text-[12px] truncate">{testimonial.highlight}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

// Compact Stat Card
function CompactStatCard({ value, label, icon }: { value: string; label: string; icon: string }) {
  return (
    <div className="card-stage text-center p-2.5 hover:scale-[1.02] transition-transform duration-200">
      <div className="text-xl mb-1" aria-hidden="true">{icon}</div>
      <div className="font-display text-xl lg:text-2xl font-bold bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent mb-0.5">
        {value}
      </div>
      <div className="text-[10px] text-stage-500 font-medium">{label}</div>
    </div>
  );
}

// VideoModal Component
function VideoModal({ videoId, onClose }: { videoId: string; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stage-950/95 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Reproduzir vídeo"
    >
      <div className="relative w-full max-w-4xl mx-4" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-stage-900/80 backdrop-blur-sm text-stage-400 hover:text-gold-500 hover:bg-gold-500/10 flex items-center justify-center transition-all duration-300"
          aria-label="Fechar vídeo"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <div className="aspect-video rounded-xl overflow-hidden shadow-stage">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
            title="Vídeo do YouTube"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      </div>
    </div>
  );
}

// PhotoModal Component
function PhotoModal({ photo, onClose, onNext, onPrev }: { photo: typeof photos[0]; onClose: () => void; onNext: () => void; onPrev: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stage-950/98 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Visualizar foto"
    >
      <button
        onClick={onClose}
        className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-stage-900/80 backdrop-blur-sm text-stage-400 hover:text-gold-500 hover:bg-gold-500/10 flex items-center justify-center transition-all duration-300"
        aria-label="Fechar imagem"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-3 z-10 w-12 h-12 rounded-full bg-stage-900/80 backdrop-blur-sm text-stage-400 hover:text-gold-500 hover:bg-gold-500/10 flex items-center justify-center transition-all duration-300 hidden sm:block"
        aria-label="Imagem anterior"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <div className="relative max-w-5xl max-h-[90vh] mx-4" onClick={(e) => e.stopPropagation()}>
        <img
          src={photo.src}
          alt={photo.alt}
          className="max-w-full max-h-[80vh] object-contain rounded-xl shadow-stage"
        />
        <div className="absolute bottom-[-50px] left-0 right-0 text-center text-white px-4">
          <p className="font-medium text-base">{photo.event}</p>
          <p className="text-stage-400 text-xs">{photo.category}</p>
        </div>
      </div>

      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-3 z-10 w-12 h-12 rounded-full bg-stage-900/80 backdrop-blur-sm text-stage-400 hover:text-gold-500 hover:bg-gold-500/10 flex items-center justify-center transition-all duration-300 hidden sm:block"
        aria-label="Próxima imagem"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}