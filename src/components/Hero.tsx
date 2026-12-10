'use client';

import { ScrollReveal, StaggeredReveal } from './ui/ScrollReveal';

interface NextEventData {
  enabled: boolean;
  title: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  type: string;
  ctaText?: string;
  ctaHref?: string;
}

interface HeroProps {
  onWhatsAppClick: () => void;
  nextEvent?: NextEventData;
  backgroundImage?: string;
}

export default function Hero({ onWhatsAppClick, nextEvent, backgroundImage }: HeroProps) {
  // DEBUG: Log what Hero receives
  console.log('[Hero.tsx] nextEvent prop recebido:', nextEvent);

  const genres = [
    { name: 'MPB', icon: '🎸', color: 'from-emerald-500 to-teal-500' },
    { name: 'Pop Rock', icon: '🎸', color: 'from-purple-500 to-pink-500' },
    { name: 'Samba', icon: '🎶', color: 'from-red-500 to-rose-500' },
    { name: 'Reggae', icon: '🌿', color: 'from-green-500 to-emerald-500' },
    { name: 'Sertanejo', icon: '🎵', color: 'from-amber-500 to-orange-500' },
  ];

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center pt-16 lg:pt-20 pb-20 overflow-hidden"
      aria-labelledby="hero-title"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Top light rays */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-gold-500/5 via-transparent to-transparent" />
        {/* Side spotlights */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1/3 h-1/2 bg-gradient-to-r from-gold-500/10 via-transparent to-transparent" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-1/2 bg-gradient-to-l from-crimson-500/10 via-transparent to-transparent" />
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gold-500/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${4 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="section-container relative z-10">
        {/* Mobile-first single column layout, two columns on lg+ */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Column - Content (Desktop: left, Mobile: second after photo) */}
          <div
            className="text-center lg:text-left lg:order-1"
            style={{ order: 2 }}
          >
            <ScrollReveal delay={0} className="mb-6">
              <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-stage-900/80 border border-gold-500/30 backdrop-blur-sm">
                <span className="relative flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" aria-hidden="true" />
                  <span className="text-sm font-medium text-gold-500">Disponível para contratação</span>
                </span>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <h1
                id="hero-title"
                className="font-display text-4xl xs:text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight mb-6 text-balance"
              >
                <span className="block text-stage-50">Rogerinho Acústico</span>
                <span className="block bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 bg-clip-text text-transparent">
                  Nova Fátima - Paraná
                </span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="text-base sm:text-lg lg:text-xl xl:text-2xl text-stage-400 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed font-light">
                Mais de 30 anos transformando eventos em experiências inesquecíveis com MPB, Pop Rock, Samba, Reggae e Sertanejo
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 mb-10">
                <button
                  onClick={onWhatsAppClick}
                  className="btn-primary text-base sm:text-lg px-8 py-4 w-full sm:w-auto"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.174.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a22.52 22.52 0 0 1-4.897-.43 50.023 50.023 0 0 1-4.766-3.718c-.597-.781-.845-1.685-.841-1.778a15.4 15.4 0 0 1 .337-2.036 46.53 46.53 0 0 1 2.34-5.526c.597-1.134 1.18-2.252 1.666-3.18.14-.252.207-.51.14-.74-.08-.295-.944-1.275-1.148-1.44-.204-.166-.447-.293-.686-.352-.238-.058-.477-.092-.716-.112-.35-.03-.696-.043-1.042-.063-.733-.04-1.395-.25-1.955-.673-1.045-.783-1.646-2.203-1.646-2.852 0-.667.606-1.22 1.842-1.844.465-.235.987-.41 1.45-.54.46-.13.92-.24 1.38-.31.75-.11 1.277-.18 1.557-.21.42-.04.84-.047 1.26-.047.347 0 .694.023 1.042.067.346.044.702.124 1.028.25.56.213.96.623 1.14 1.067.257.635.163 1.293-.07 1.784-.42.895-1.39 2.27-2.226 3.25-.58.678-.974 1.225-1.198 1.527-.14.195-.257.37-.36.535-.076.11-.138.208-.18.292-.06.12-.046.163.04.253.15.16.41.38.613.456.603.21 1.307.374 1.842.374.16 0 .332-.02.497-.044.194-.03.36-.06.53-.105.33-.07.64-.158.93-.28.546-.22 1.03-.44 1.44-.718.52-.354.84-.81.84-1.067 0-.25-.278-.512-.667-.82-.39-.308-.89-.518-1.39-.674-.5-.156-1.07-.24-1.58-.274-.48-.03-.96-.035-1.38-.035-.81 0-1.42.09-1.97.138-.74.06-1.28.225-1.56.39-.29.165-.5.39-.66.632-.17.25-.303.58-.34.996-.056.617.19 1.127.544 1.47.466.453.897.83 1.297 1.23.396.397.722.807.97 1.234.25.425.32.87.32 1.316 0 .458-.077.91-.227 1.36-.202.597-.57 1.1-1.09 1.49-.41.31-.89.54-1.38.72-.36.14-.78.27-1.1.38-.53.18-1.016.28-1.2.28h-.043c-.84 0-2.01-.147-3.842-.706-2.73-.832-4.392-2.682-4.506-2.84-.175-.23-.173-.456.025-.707.26-.326.82-.807 1.113-1.047.3-.24.58-.46.93-.66.36-.2.7-.39 1.04-.58.48-.27.92-.5.1.36-.81.86-1.16 1.46-1.176 1.67-.244.17-.53.34-.784.492-.384.24-.74.465-1.05.67-.31.2-.57.38-.79.52-.43.26-.82.5-.945.5-.13 0-.25-.02-.36-.06a3.17 3.17 0 0 1-.66-.312 2.53 2.53 0 0 1-.52-.45 1.38 1.38 0 0 1-.37-.45c-.18-.23-.3-.48-.36-.73-.05-.25-.02-.5.04-.74.07-.23.2-.46.4-.66.48-.44 1.24-.87 1.94-1.37 1.34-.94 2.27-1.92 2.94-2.83.44-.6.8-.8 1.34-.98.78-.25 1.58-.27 2.22-.17.77.13 1.29.52 1.57 1.02.24.43.24.88.13 1.29-.12.42-.5.71-.95.83-.6.15-1.19.19-1.61.19-.88 0-1.92-.19-3.07-.54-1.14-.35-2.19-.87-3.14-1.56-.54-.4-1.03-.85-1.43-1.37l-.05-.055H4.559v.588c0 1.107.858 2.007 1.915 2.007.43 0 .83-.08 1.21-.22l.48-.18c.26-.1.5-.2.72-.28.54-.19 1.05-.44 1.52-.76.31-.22.58-.47.8-.75.43-.54.64-1.17.64-1.88 0-.46-.12-.89-.35-1.28-.25-.42-.63-.73-1.1-.9-.37-.14-.74-.27-1.1-.39-.63-.2-.88-.25-.88-.25" />
                  </svg>
                  Solicitar Orçamento
                </button>
                <button
                  className="btn-secondary text-base sm:text-lg px-8 py-4 w-full sm:w-auto"
                  onClick={() => document.querySelector('#repertorio')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Ver Repertório
                </button>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 text-stage-500">
                {genres.map((genre, index) => (
                  <ScrollReveal key={genre.name} delay={index * 100}>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stage-900/50 border border-stage-700/50 hover:border-gold-500/30 transition-all duration-300 whitespace-nowrap">
                      <span className="text-xl" aria-hidden="true">{genre.icon}</span>
                      <span className="font-medium text-sm text-stage-300">{genre.name}</span>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </ScrollReveal>

            {/* Next Event Banner - Mobile: 3rd, Desktop: inline with content */}
            {nextEvent?.enabled && (
              <ScrollReveal delay={500} className="mt-8 lg:mt-12">
                <div className="card-stage relative overflow-hidden border-gold-500/30 shadow-[0_0_40px_-10px_rgba(212,175,55,0.3)] w-full">
                  {/* Top accent line */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600" aria-hidden="true" />

                  <div className="relative p-4 lg:p-6 lg:p-8">
                    {/* Event Type Badge */}
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-500 text-xs font-medium mb-3">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 002 2v12a2 2 0 002 2z" />
                      </svg>
                      Próximo Evento
                    </div>

                    {/* Event Title */}
                    <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-bold text-stage-50 mb-3 lg:mb-5 leading-snug text-center">
                      {nextEvent.title}
                    </h3>

                    {/* Event Details - Stacked on Mobile, Horizontal on Desktop */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4 mb-3 lg:mb-5">
                      <div className="flex items-center justify-center lg:justify-start gap-2 text-stage-300 text-xs sm:text-sm lg:text-base">
                        <div className="w-7 h-7 rounded-lg bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                          <svg className="w-3.5 h-3.5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 002 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <div className="text-center lg:text-left">
                          <span className="text-stage-500 text-[10px] sm:text-xs font-medium uppercase tracking-wider mb-0.5 block">Data</span>
                          <span className="font-medium text-stage-50">{formatDate(nextEvent.date)}</span>
                          <span className="mx-1.5 text-stage-500">às</span>
                          <span className="font-medium text-stage-50">{nextEvent.time}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-center lg:justify-start gap-2 text-stage-300 text-xs sm:text-sm lg:text-base">
                        <div className="w-7 h-7 rounded-lg bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                          <svg className="w-3.5 h-3.5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        </div>
                        <div className="text-center lg:text-left">
                          <span className="text-stage-500 text-[10px] sm:text-xs font-medium uppercase tracking-wider mb-0.5 block hidden lg:block">Local</span>
                          <span className="font-medium text-stage-50">{nextEvent.venue}</span>
                          <span className="mx-1.5 text-stage-500 hidden lg:inline">—</span>
                          <span className="text-stage-500">{nextEvent.city}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-center lg:justify-start gap-2 text-stage-300 text-xs sm:text-sm lg:text-base">
                        <div className="w-7 h-7 rounded-lg bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                          <svg className="w-3.5 h-3.5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 3 .895 3 2z" />
                          </svg>
                        </div>
                        <div className="text-center lg:text-left">
                          <span className="text-stage-500 text-[10px] sm:text-xs font-medium uppercase tracking-wider mb-0.5 block hidden lg:block">Tipo</span>
                          <span className="font-medium text-stage-50">{nextEvent.type}</span>
                        </div>
                      </div>
                    </div>

                    {/* CTA Button */}
                    {(nextEvent.ctaText && nextEvent.ctaHref) && (
                      <div className="pt-2 lg:pt-3 border-t border-stage-700/30">
                        <a
                          href={nextEvent.ctaHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary w-full mx-auto block text-center py-3 text-sm sm:text-base"
                        >
                          {nextEvent.ctaText}
                          <svg className="w-4 h-4 ml-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            )}

            {/* Stats badges - Mobile: 4th (2x2 grid), Desktop: in right column */}
            <StaggeredReveal staggerDelay={150} delay={600} className="mt-8 lg:hidden grid grid-cols-2 gap-3 lg:gap-4 w-full">
              <StatBadge value="30+" label="Anos de Música" />
              <StatBadge value="500+" label="Shows Realizados" />
              <StatBadge value="5" label="Estilos Musicais" />
              <StatBadge value="100%" label="Clientes Satisfeitos" />
            </StaggeredReveal>
          </div>

          {/* Right Column - Artist Photo (Mobile: first, Desktop: right) */}
          <div
            className="relative lg:order-2"
            style={{ order: 1 }}
          >
            <ScrollReveal delay={200} className="relative">
              <div className="relative aspect-square max-w-lg mx-auto lg:max-w-none">
                {/* Outer glow */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold-500/20 via-transparent to-crimson-500/20 blur-2xl animate-pulse-slow" aria-hidden="true" />

                {/* Stage floor reflection */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gradient-to-t from-stage-950 to-transparent" aria-hidden="true" />

                {/* Main artist photo - Rogerinho Show */}
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-gold-500/30 shadow-stage">
                  <img
                    src={backgroundImage || '/rogerio-capa.png'}
                    alt="Rogerinho Show - Cantor e Intérprete"
                    className="w-full h-full object-cover"
                  />
                  {/* Subtle overlay for better text contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-stage-950/60 via-transparent to-transparent" aria-hidden="true" />

                  {/* Microphone icon */}
                  <div className="absolute bottom-8 right-8 w-16 h-16">
                    <svg className="w-full h-full text-gold-500/30" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m10 0h-10m4-7a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                </div>

                {/* Floating music notes */}
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute text-gold-500/40 animate-float"
                    style={{
                      left: `${10 + Math.random() * 80}%`,
                      top: `${10 + Math.random() * 80}%`,
                      animationDelay: `${Math.random() * 6}s`,
                      fontSize: `${1.5 + Math.random() * 1.5}rem`,
                    }}
                    aria-hidden="true"
                  >
                    ♪
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* Stats badges - Desktop only (shown in right column) */}
            <StaggeredReveal staggerDelay={150} delay={400} className="mt-10 hidden lg:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
              <StatBadge value="30+" label="Anos de Música" />
              <StatBadge value="500+" label="Shows Realizados" />
              <StatBadge value="5" label="Estilos Musicais" />
              <StatBadge value="100%" label="Clientes Satisfeitos" />
            </StaggeredReveal>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <ScrollReveal delay={800} className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float">
        <div className="flex flex-col items-center gap-2 text-stage-500/60 hover:text-gold-500 transition-colors duration-300">
          <span className="text-xs font-medium tracking-widest uppercase">Role para descobrir</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </ScrollReveal>
    </section>
  );
}

function StatBadge({ value, label }: { value: string; label: string }) {
  return (
    <div className="card-stage text-center p-3 sm:p-4 hover:scale-105 transition-transform duration-300">
      <div className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent mb-1">
        {value}
      </div>
      <div className="text-xs sm:text-sm text-stage-400 font-medium">{label}</div>
    </div>
  );
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}