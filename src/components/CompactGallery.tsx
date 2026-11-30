'use client';

import { useState } from 'react';
import { ScrollReveal } from './ui/ScrollReveal';

// Dados da galeria compacta - arquivos locais da pasta rogerinho
const galleryVideos = [
  {
    file: '/gallery/WhatsApp Video 2026-11-30 at 10.00.50.mp4',
    title: 'Show Ao Vivo',
    event: 'Evento Recente',
    date: 'Nov 2026',
    thumbnail: '/gallery/WhatsApp Image 2026-11-30 at 18.42.22.jpeg'
  },
  {
    file: '/gallery/WhatsApp Video 2026-11-30 at 10.00.50 (1).mp4',
    title: 'Apresentação',
    event: 'Evento Recente',
    date: 'Nov 2026',
    thumbnail: '/gallery/WhatsApp Image 2026-11-30 at 18.43.51.jpeg'
  },
  {
    file: '/gallery/WhatsApp Video 2026-11-30 at 18.40.15.mp4',
    title: 'Show Completo',
    event: 'Evento Recente',
    date: 'Nov 2026',
    thumbnail: '/gallery/WhatsApp Image 2026-11-29 at 21.47.45.jpeg'
  },
  {
    file: '/gallery/WhatsApp Video 2026-11-30 at 18.40.29.mp4',
    title: 'Bastidores',
    event: 'Evento Recente',
    date: 'Nov 2026',
    thumbnail: '/gallery/WhatsApp Image 2026-11-30 at 18.42.22.jpeg'
  },
];

const galleryPhotos = [
  { src: '/gallery/WhatsApp Image 2026-11-29 at 21.47.45.jpeg', alt: 'Show com iluminação dourada', category: 'Shows', event: 'Evento Nov 2026' },
  { src: '/gallery/WhatsApp Image 2026-11-30 at 18.42.22.jpeg', alt: 'Apresentação intimista', category: 'Acústico', event: 'Evento Nov 2026' },
  { src: '/gallery/WhatsApp Image 2026-11-30 at 18.43.51.jpeg', alt: 'Público no show', category: 'Festivais', event: 'Evento Nov 2026' },
];

export default function CompactGallery() {
  const [selectedMedia, setSelectedMedia] = useState<{ type: 'video' | 'photo'; index: number } | null>(null);

  return (
    <section
      id="galeria-compacta"
      className="relative py-8 lg:py-12 bg-stage-950/50 border-y border-stage-800/50"
      aria-labelledby="compact-gallery-title"
    >
      <div className="section-container">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <ScrollReveal delay={0}>
              <span className="inline-block px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-500 text-xs font-medium mb-2">
                Galeria Rápida
              </span>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <h2 id="compact-gallery-title" className="font-display text-xl lg:text-2xl font-bold bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">
                Vídeos & Fotos Recentes
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="text-stage-400 text-sm mt-1">Momentos dos palcos — clique para ampliar</p>
            </ScrollReveal>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="https://youtube.com/@rogerinhoshow"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-full bg-stage-900/50 border border-gold-500/30 text-gold-500 font-medium text-xs hover:bg-gold-500/10 hover:border-gold-500 transition-all duration-300 whitespace-nowrap"
            >
              Ver Canal
            </a>
            <a
              href="https://instagram.com/rogerinhoshow"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-full bg-stage-900/50 border border-rose-500/30 text-rose-500 font-medium text-xs hover:bg-rose-500/10 hover:border-rose-500 transition-all duration-300 whitespace-nowrap"
            >
              Ver Instagram
            </a>
          </div>
        </div>

        {/* Horizontal scroll gallery - videos + photos mixed */}
        <ScrollReveal delay={300}>
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 -mx-px px-px" role="list" aria-label="Galeria de vídeos e fotos">
            {/* Vídeos */}
            {galleryVideos.map((video, index) => (
              <CompactGalleryVideoCard
                key={`video-${index}`}
                video={video}
                onClick={() => setSelectedMedia({ type: 'video', index })}
                style={{ animationDelay: `${index * 30}ms` } as React.CSSProperties}
              />
            ))}
            {/* Fotos */}
            {galleryPhotos.map((photo, index) => (
              <CompactGalleryPhotoCard
                key={`photo-${index}`}
                photo={photo}
                onClick={() => setSelectedMedia({ type: 'photo', index })}
                style={{ animationDelay: `${(galleryVideos.length + index) * 30}ms` } as React.CSSProperties}
              />
            ))}
          </div>
        </ScrollReveal>

        {/* Stats bar - ultra compact */}
        <ScrollReveal delay={400} className="mt-6">
          <div className="flex flex-wrap items-center justify-center gap-4 lg:gap-8 text-center">
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-gold-500" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
              <span className="text-stage-400 text-xs">4 Vídeos</span>
            </div>
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-stage-400 text-xs">3 Fotos</span>
            </div>
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-stage-400 text-xs">7 Itens</span>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Modals */}
      {selectedMedia?.type === 'video' && (
        <CompactGalleryVideoModal
          video={galleryVideos[selectedMedia.index]}
          onClose={() => setSelectedMedia(null)}
        />
      )}
      {selectedMedia?.type === 'photo' && (
        <CompactGalleryPhotoModal
          photo={galleryPhotos[selectedMedia.index]}
          onClose={() => setSelectedMedia(null)}
          onNext={() => setSelectedMedia({ type: 'photo', index: (selectedMedia.index + 1) % galleryPhotos.length })}
          onPrev={() => setSelectedMedia({ type: 'photo', index: (selectedMedia.index - 1 + galleryPhotos.length) % galleryPhotos.length })}
        />
      )}
    </section>
  );
}

// Card de Vídeo ultra-compacto
function CompactGalleryVideoCard({ video, onClick, className = '', style }: { video: typeof galleryVideos[0]; onClick: () => void; className?: string; style?: React.CSSProperties }) {
  return (
    <article className={`card-stage group relative overflow-hidden cursor-pointer flex-shrink-0 w-[160px] sm:w-[180px] animate-slide-up opacity-0 translate-y-4 ${className}`} onClick={onClick} role="listitem" style={{ animationFillMode: 'forwards', ...style }}>
      <div className="relative aspect-video overflow-hidden">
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
          <div className="w-8 h-8 rounded-full bg-gold-500 flex items-center justify-center shadow-gold-glow transform group-hover:scale-110 transition-transform duration-200">
            <svg className="w-4 h-4 text-stage-950 ml-0.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </button>
        <div className="absolute bottom-0 left-0 right-0 p-1.5">
          <span className="inline-block px-1 py-0.5 rounded-full bg-gold-500 text-stage-950 text-[9px] font-medium">
            Vídeo
          </span>
        </div>
      </div>
      <div className="p-1.5">
        <h4 className="font-semibold text-stage-50 text-[11px] mb-0.5 line-clamp-1">{video.title}</h4>
        <p className="text-[9px] text-stage-500">{video.event}</p>
        <p className="text-[8px] text-stage-600">{video.date}</p>
      </div>
    </article>
  );
}

// Card de Foto ultra-compacto
function CompactGalleryPhotoCard({ photo, onClick, className = '', style }: { photo: typeof galleryPhotos[0]; onClick: () => void; className?: string; style?: React.CSSProperties }) {
  return (
    <article className={`card-stage group relative overflow-hidden cursor-pointer flex-shrink-0 w-[160px] sm:w-[180px] aspect-square animate-slide-up opacity-0 translate-y-4 ${className}`} onClick={onClick} role="listitem" style={{ animationFillMode: 'forwards', ...style }}>
      <img
        src={photo.src}
        alt={photo.alt}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-stage-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-1.5" aria-hidden="true">
        <div className="w-full">
          <span className="inline-block px-1 py-0.5 rounded-full bg-gold-500 text-stage-950 text-[9px] font-medium mb-0.5">
            {photo.category}
          </span>
          <p className="text-white font-medium text-[10px] truncate">{photo.event}</p>
        </div>
      </div>
      <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button
          className="w-6 h-6 rounded-full bg-stage-900/80 backdrop-blur-sm text-stage-50 hover:text-gold-500 flex items-center justify-center"
          aria-label="Ampliar foto"
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </button>
      </div>
    </article>
  );
}

// Modal de Vídeo
function CompactGalleryVideoModal({ video, onClose }: { video: typeof galleryVideos[0]; onClose: () => void }) {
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
          <video
            src={video.file}
            title={`Vídeo: ${video.title}`}
            autoPlay
            controls
            className="w-full h-full"
            playsInline
          />
        </div>
      </div>
    </div>
  );
}

// Modal de Foto
function CompactGalleryPhotoModal({ photo, onClose, onNext, onPrev }: { photo: typeof galleryPhotos[0]; onClose: () => void; onNext: () => void; onPrev: () => void }) {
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