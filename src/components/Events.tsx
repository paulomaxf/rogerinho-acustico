'use client';

import { useState, useMemo } from 'react';
import { ScrollReveal, StaggeredReveal } from './ui/ScrollReveal';
import type { EventItem } from '../components/admin/AdminTypes';

interface EventsProps {
  events?: EventItem[];
}

const eventTypes = [
  { value: 'all', label: 'Todos' },
  { value: 'Festival', label: 'Festivais' },
  { value: 'Teatro', label: 'Teatros' },
  { value: 'Casamento', label: 'Casamentos' },
  { value: 'Formatura', label: 'Formaturas' },
  { value: 'Bloco de Rua', label: 'Blocos' },
  { value: 'Show Íntimo', label: 'Shows Íntimos' },
  { value: 'Evento Privado', label: 'Privados' },
];

// Default fallback event
const DEFAULT_EVENTS: EventItem[] = [
  {
    id: 'default-1',
    title: 'Show de Fim de Ano',
    date: '2024-12-29',
    time: '20:00',
    venue: 'Bar do Luiz Mauro',
    city: 'Nova Fátima - PR',
    type: 'Show Ao Vivo',
    genre: 'Sertanejo / Pagode / Samba / MPB',
    status: 'Confirmado',
    statusColor: 'text-green-500 bg-green-500/10 border-green-500/20',
    featured: true,
    notes: '',
  },
];

function formatEventForDisplay(event: EventItem) {
  // Validate date format (YYYY-MM-DD)
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  let day = '??';
  let month = '???';
  let year = '????';
  let dayName = '???';

  if (event.date && dateRegex.test(event.date)) {
    const date = new Date(event.date + 'T00:00:00');
    // Check if date is valid
    if (!isNaN(date.getTime())) {
      day = date.getDate().toString().padStart(2, '0');
      month = date.toLocaleDateString('pt-BR', { month: 'short' }).toUpperCase();
      year = date.getFullYear().toString();
      dayName = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'][date.getDay()];
    }
  }

  return {
    ...event,
    title: event.title || event.venue,
    genre: event.genre || 'Show',
    status: event.status || 'Confirmado',
    statusColor: event.statusColor || 'text-green-500 bg-green-500/10 border-green-500/20',
    featured: event.featured || false,
    day,
    month,
    year,
    dayName,
    location: event.city,
    image: event.image,
  };
}

// Check if event has a valid date (not fallback values)
function hasValidDate(event: FormattedEvent): boolean {
  return event.day !== '??' && event.month !== '???' && event.year !== '????';
}

export default function Events({ events: propsEvents }: EventsProps) {
  const [filter, setFilter] = useState<'all' | string>('all');

  // Use provided events or fallback to defaults, filter out invalid dates, sort descending by date
  const events = useMemo(() => {
    const sourceEvents = propsEvents && propsEvents.length > 0 ? propsEvents : DEFAULT_EVENTS;
    return sourceEvents
      .map(formatEventForDisplay)
      .filter(hasValidDate) // Remove events with invalid/missing dates
      .sort((a, b) => b.date.localeCompare(a.date)); // DESCENDING: most future date first (leftmost)
  }, [propsEvents]);

  const filteredEvents = filter === 'all'
    ? events
    : events.filter(e => e.type === filter);

  const upcomingEvents = events.filter(e => e.status !== 'Esgotado' && e.status !== 'Evento Privado').slice(0, 3);

  return (
    <section
      id="agenda"
      className="relative py-24 lg:py-32 overflow-hidden"
      aria-labelledby="events-title"
    >
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <ScrollReveal delay={0}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-500 text-sm font-medium mb-4">
              Próximos Eventos
            </span>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2 id="events-title" className="section-title">Agenda de Shows</h2>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="section-subtitle">
              Acompanhe minha agenda e garanta seu ingresso para os melhores eventos
            </p>
          </ScrollReveal>
        </div>

        {/* Filter Tabs */}
        <ScrollReveal delay={100}>
          <div className="flex gap-2 mb-12 overflow-x-auto pb-2 scrollbar-hide" role="tablist" aria-label="Filtrar por tipo de evento">
            {eventTypes.map((type) => (
              <button
                key={type.value}
                onClick={() => setFilter(type.value)}
                role="tab"
                aria-selected={filter === type.value}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                  filter === type.value
                    ? 'bg-gold-gradient text-stage-950 shadow-gold-glow'
                    : 'bg-stage-900/50 text-stage-400 border border-stage-700/50 hover:border-gold-500/30 hover:text-stage-50'
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Featured Events Carousel (Mobile) / Grid (Desktop) */}
        <ScrollReveal delay={200}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-12 lg:mb-16">
            {upcomingEvents.map((event, index) => (
              <FeaturedEventCard key={event.id} event={event} index={index} />
            ))}
          </div>
        </ScrollReveal>

        {/* Full Events List */}
        <ScrollReveal delay={300}>
          <div className="space-y-4" role="list" aria-label="Lista completa de eventos">
            <StaggeredReveal staggerDelay={80}>
              {filteredEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </StaggeredReveal>
          </div>
        </ScrollReveal>

        {/* Empty State */}
        {filteredEvents.length === 0 && (
          <ScrollReveal delay={200} className="text-center py-16">
            <div className="card-stage max-w-md mx-auto p-12">
              <svg className="w-16 h-16 mx-auto text-stage-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <h3 className="text-lg font-semibold text-stage-50 mb-2">Nenhum evento encontrado</h3>
              <p className="text-stage-500">Tente outro filtro ou volte mais tarde para novidades</p>
            </div>
          </ScrollReveal>
        )}

        {/* CTA for Private Events */}
        <ScrollReveal delay={400} className="mt-16 text-center">
          <div className="card-stage bg-gold-500/5 border-gold-500/20 max-w-2xl mx-auto">
            <div className="p-8 lg:p-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-full bg-gold-gradient flex items-center justify-center" aria-hidden="true">
                  <svg className="w-7 h-7 text-stage-950" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                  </svg>
                </div>
                <h3 className="font-display text-2xl font-bold text-stage-50">Quer um show exclusivo?</h3>
              </div>
              <p className="text-stage-400 mb-6 max-w-md mx-auto">
                Contrate para seu casamento, formatura, evento corporativo ou festa privada.
                Levo toda a estrutura e faço o repertório personalizado para seu evento.
              </p>
              <button
                className="btn-primary w-full sm:w-auto"
                onClick={() => {
                  const event = new CustomEvent('open-whatsapp', {
                    detail: { message: 'Gostaria de contratar para um evento privado...' }
                  });
                  window.dispatchEvent(event);
                }}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.174.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a22.52 22.52 0 0 1-4.897-.43 50.023 50.023 0 0 1-4.766-3.718c-.597-.781-.845-1.685-.841-1.778a15.4 15.4 0 0 1 .337-2.036 46.53 46.53 0 0 1 2.34-5.526c.597-1.134 1.18-2.252 1.666-3.18.14-.252.207-.51.14-.74-.08-.295-.944-1.275-1.148-1.44-.204-.166-.447-.293-.686-.352-.238-.058-.477-.092-.716-.112-.35-.03-.696-.043-1.042-.063-.733-.04-1.395-.25-1.955-.673-1.045-.783-1.646-2.203-1.646-2.852 0-.667.606-1.22 1.842-1.844.465-.235.987-.41 1.45-.54.46-.13.92-.24 1.38-.31.75-.11 1.277-.18 1.557-.21.42-.04.84-.047 1.26-.047.347 0 .694.023 1.042.067.346.044.702.124 1.028.25.56.213.96.623 1.14 1.067.257.635.163 1.293-.07 1.784-.42.895-1.39 2.27-2.226 3.25-.58.678-.974 1.225-1.198 1.527-.14.195-.257.37-.36.535-.076.11-.138.208-.18.292-.06.12-.046.163.04.253.15.16.41.38.613.456.603.21 1.307.374 1.842.374.16 0 .332-.02.497-.044.194-.03.36-.06.53-.105.33-.07.64-.158.93-.28.546-.22 1.03-.44 1.44-.718.52-.354.84-.81.84-1.067 0-.25-.278-.512-.667-.82-.39-.308-.89-.518-1.39-.674-.5-.156-1.07-.24-1.58-.274-.48-.03-.96-.035-1.38-.035-.81 0-1.42.09-1.97.138-.74.06-1.28.225-1.56.39-.29.165-.5.39-.66.632-.17.25-.303.58-.34.996-.056.617.19 1.127.544 1.47.466.453.897.83 1.297 1.23.396.397.722.807.97 1.234.25.425.32.87.32 1.316 0 .458-.077.91-.227 1.36-.202.597-.57 1.1-1.09 1.49-.41.31-.89.54-1.38.72-.36.14-.78.27-1.1.38-.53.18-1.016.28-1.2.28h-.043c-.84 0-2.01-.147-3.842-.706-2.73-.832-4.392-2.682-4.506-2.84-.175-.23-.173-.456.025-.707.26-.326.82-.807 1.113-1.047.3-.24.58-.46.93-.66.36-.2.7-.39 1.04-.58.48-.27.92-.5.1.36-.81.86-1.16 1.46-1.176 1.67-.244.17-.53.34-.784.492-.384.24-.74.465-1.05.67-.31.2-.57.38-.79.52-.43.26-.82.5-.945.5-.13 0-.25-.02-.36-.06a3.17 3.17 0 0 1-.66-.312 2.53 2.53 0 0 1-.52-.45 1.38 1.38 0 0 1-.37-.45c-.18-.23-.3-.48-.36-.73-.05-.25-.02-.5.04-.74.07-.23.2-.46.4-.66.48-.44 1.24-.87 1.94-1.37 1.34-.94 2.27-1.92 2.94-2.83.44-.6.8-.8 1.34-.98.78-.25 1.58-.27 2.22-.17.77.13 1.29.52 1.57 1.02.24.43.24.88.13 1.29-.12.42-.5.71-.95.83-.6.15-1.19.19-1.61.19-.88 0-1.92-.19-3.07-.54-1.14-.35-2.19-.87-3.14-1.56-.54-.4-1.03-.85-1.43-1.37l-.05-.055H4.559v.588c0 1.107.858 2.007 1.915 2.007.43 0 .83-.08 1.21-.22l.48-.18c.26-.1.5-.2.72-.28.54-.19 1.05-.44 1.52-.76.31-.22.58-.47.8-.75.43-.54.64-1.17.64-1.88 0-.46-.12-.89-.35-1.28-.25-.42-.63-.73-1.1-.9-.37-.14-.74-.27-1.1-.39-.63-.2-.88-.25-.88-.25" />
                </svg>
                Solicitar Orçamento para Evento Privado
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

interface FormattedEvent {
  id: string;
  date: string;
  month: string;
  year: string;
  day: string;
  dayName: string;
  title?: string;
  venue: string;
  location: string;
  type: string;
  genre: string;
  time: string;
  status: string;
  statusColor: string;
  featured: boolean;
  notes?: string;
  image?: string;
}

function FeaturedEventCard({ event, index }: { event: FormattedEvent; index: number }) {
  return (
    <article className="card-stage relative overflow-hidden group h-full flex flex-col" style={{ animationDelay: `${index * 100}ms` }}>
      <div className="absolute top-3 left-3 right-3 flex justify-between">
        <span className="px-2.5 py-1 rounded-full bg-gold-500/20 text-gold-500 text-xs font-medium border border-gold-500/30">
          {event.type}
        </span>
        {event.featured && (
          <span className="px-2.5 py-1 rounded-full bg-gold-500 text-stage-950 text-xs font-bold flex items-center gap-1">
            <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            Destaque
          </span>
        )}
      </div>

      <div className="relative h-24 lg:h-32 overflow-hidden">
        {event.image ? (
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gold-500/10 via-stage-800 to-crimson-500/10 flex items-center justify-center">
            <div className="text-center p-3">
              <span className="font-display text-3xl lg:text-4xl font-bold text-gold-500">{event.date}</span>
              <span className="block text-[10px] lg:text-xs font-medium text-gold-500 tracking-widest uppercase">{event.month}</span>
              <span className="block text-[10px] lg:text-xs text-stage-500">{event.year}</span>
            </div>
          </div>
        )}
        {/* Date overlay on image */}
        {event.image && (
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
            <div className="text-center">
              <span className="font-display text-2xl lg:text-3xl font-bold text-white">{event.date}</span>
              <span className="block text-[10px] lg:text-xs font-medium text-gold-400 tracking-widest uppercase">{event.month}</span>
              <span className="block text-[10px] lg:text-xs text-stage-300">{event.year}</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 p-4 lg:p-6 flex flex-col">
        <h3 className="font-display text-lg lg:text-xl font-bold text-stage-50 mb-2">{event.title}</h3>

        <div className="space-y-1.5 mb-3 text-xs lg:text-sm">
          <div className="flex items-center gap-1.5 text-stage-400">
            <svg className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-gold-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="truncate">{event.venue}</span>
          </div>
          <div className="flex items-center gap-1.5 text-stage-400">
            <svg className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-gold-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-1.5 text-stage-400">
            <svg className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-gold-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19l-7-7 7-7m8 14l-7-7 7-7" />
            </svg>
            <span className="truncate">{event.location}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 mb-3">
          <span className={`px-2 py-1 rounded text-[10px] lg:text-xs font-medium ${event.statusColor}`}>
            {event.status}
          </span>
          <span className="px-2 py-1 rounded text-[10px] lg:text-xs font-medium bg-stage-900/50 border border-stage-700/50 text-stage-500 truncate">
            {event.genre}
          </span>
        </div>

        <button
          className="btn-primary w-full py-2.5 lg:py-3 text-sm lg:text-base whitespace-nowrap"
          disabled={event.status === 'Esgotado' || event.status === 'Evento Privado'}
        >
          {event.status === 'Esgotado' ? 'Esgotado' : event.status === 'Evento Privado' ? 'Evento Privado' : 'Ver Ingressos'}
        </button>
      </div>
    </article>
  );
}

function EventCard({ event }: { event: FormattedEvent }) {
  return (
    <article className="card-stage group hover:border-gold-500/30 transition-all duration-300" role="listitem">
      {/* Event Image */}
      {event.image && (
        <div className="relative h-40 sm:h-48 overflow-hidden">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4 p-4 lg:p-6">
        {/* Date Badge */}
        <div className="flex-shrink-0 w-18 h-18 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-xl bg-gradient-to-br from-gold-500/10 to-crimson-500/10 border border-gold-500/20 flex flex-col items-center justify-center relative">
          <span className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-gold-500">{event.date}</span>
          <span className="text-[10px] sm:text-xs font-medium text-gold-500 tracking-widest uppercase">{event.month}</span>
          <span className="text-[10px] sm:text-xs text-stage-500">{event.year}</span>
          <span className="absolute -top-1.5 -right-1.5 text-[9px] sm:text-xs font-medium text-stage-500 bg-stage-900 px-1.5 py-0.5 rounded">{event.day}</span>
        </div>

        {/* Event Info */}
        <div className="flex-1 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex flex-wrap items-center gap-1.5 mb-2">
              <span className="px-2.5 py-1 rounded-full bg-gold-500/20 text-gold-500 text-xs font-medium border border-gold-500/30 whitespace-nowrap">
                {event.type}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-stage-900/50 border border-stage-700/50 text-stage-500 text-xs font-medium whitespace-nowrap truncate max-w-[150px]">
                {event.genre}
              </span>
              {event.featured && (
                <span className="px-2.5 py-1 rounded-full bg-gold-500 text-stage-950 text-xs font-bold flex items-center gap-1 whitespace-nowrap">
                  <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  Destaque
                </span>
              )}
            </div>
            <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-bold text-stage-50 mb-2">{event.title}</h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs sm:text-sm">
              <div className="flex items-center gap-1.5 text-stage-400">
                <svg className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-gold-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <span className="text-[10px] text-stage-600 block">Local</span>
                  <span className="font-medium truncate">{event.venue}</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-stage-400">
                <svg className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-gold-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <span className="text-[10px] text-stage-600 block">Horário</span>
                  <span className="font-medium">{event.time}</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-stage-400">
                <svg className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-gold-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19l-7-7 7-7m8 14l-7-7 7-7" />
                </svg>
                <div>
                  <span className="text-[10px] text-stage-600 block">Cidade</span>
                  <span className="font-medium truncate">{event.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-3 border-t border-stage-700/30 w-full">
            <span className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium ${event.statusColor} whitespace-nowrap text-center`}>
              {event.status}
            </span>
            <button
              className="btn-primary w-full py-2.5 text-sm whitespace-nowrap"
              disabled={event.status === 'Esgotado' || event.status === 'Evento Privado'}
            >
              {event.status === 'Esgotado' ? 'Esgotado' : event.status === 'Evento Privado' ? 'Evento Privado' : 'Ver Ingressos'}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}