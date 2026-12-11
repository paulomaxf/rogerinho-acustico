import { useState, useEffect, useCallback, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Repertoire from './components/Repertoire';
import Events from './components/Events';
import CompactGallery from './components/CompactGallery';
import WhatsAppFloat from './components/WhatsAppFloat';
import WhatsAppModal from './components/WhatsAppModal';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import ErrorBoundary from './components/ErrorBoundary';
import { getSiteData, fetchSiteDataFromSupabase } from './components/admin/AdminStorage';
import type { SiteData, EventItem } from './components/admin/AdminTypes';

// Deep equality comparison (ignores updatedAt)
function deepEqual(a: unknown, b: unknown, path = ''): boolean {
  if (a === b) return true;
  if (a === null || b === null) return a === b;
  if (a === undefined || b === undefined) return a === b;
  if (path.endsWith('.updatedAt') || path === 'updatedAt') return true;
  if (a instanceof Date && b instanceof Date) return a.getTime() === b.getTime();
  if (a instanceof Date && typeof b === 'string') return a.toISOString() === b;
  if (typeof a === 'string' && b instanceof Date) return a === b.toISOString();
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((item, index) => deepEqual(item, b[index], `${path}[${index}]`));
  }
  if (typeof a === 'object' && typeof b === 'object') {
    const keysA = Object.keys(a as Record<string, unknown>).filter(k => k !== 'updatedAt');
    const keysB = Object.keys(b as Record<string, unknown>).filter(k => k !== 'updatedAt');
    if (keysA.length !== keysB.length) return false;
    const sortedKeys = keysA.sort();
    return sortedKeys.every(key =>
      deepEqual((a as Record<string, unknown>)[key], (b as Record<string, unknown>)[key], path ? `${path}.${key}` : key)
    );
  }
  return false;
}

// Find the next upcoming event from the events list
// Returns the event with the closest future date (or the first future event if multiple on same day)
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

function findNextUpcomingEvent(events: EventItem[], whatsappPhone: string): NextEventData | null {
  if (!events || events.length === 0) return null;

  const now = new Date();
  // Reset time to start of day for date-only comparison
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  // Filter events with valid future dates
  const futureEvents = events
    .filter(event => {
      if (!event.date) return false;
      const eventDate = new Date(event.date + 'T00:00:00');
      return !isNaN(eventDate.getTime()) && eventDate >= today;
    })
    .sort((a, b) => {
      // Sort by date ascending (closest first)
      const dateA = new Date(a.date + 'T00:00:00').getTime();
      const dateB = new Date(b.date + 'T00:00:00').getTime();
      if (dateA !== dateB) return dateA - dateB;
      // If same date, sort by time ascending
      return (a.time || '00:00').localeCompare(b.time || '00:00');
    });

  if (futureEvents.length === 0) return null;

  const nextEvent = futureEvents[0];
  return {
    enabled: true,
    title: nextEvent.title || nextEvent.venue,
    date: nextEvent.date,
    time: nextEvent.time || '20:00',
    venue: nextEvent.venue,
    city: nextEvent.city,
    type: nextEvent.type || 'Show Ao Vivo',
    ctaText: 'Solicitar Orçamento',
    ctaHref: `https://wa.me/${whatsappPhone || '5544999999999'}?text=${encodeURIComponent('Olá! Gostaria de saber mais sobre o show ' + (nextEvent.title || nextEvent.venue) + ' em ' + nextEvent.city)}`,
  };
}

// Default SiteData matching the comprehensive AdminTypes structure
// This ensures we never pass null/undefined to child components
function getDefaultSiteData(): SiteData {
  return {
    hero: {
      title: 'Rogerinho Acústico',
      subtitle: 'Cantor & Intérprete',
      location: 'Nova Fátima - PR',
      ctaText: 'Solicitar Orçamento',
      backgroundImage: '',
      backgroundVideo: '',
      stats: [],
      nextEvent: {
        enabled: false,
        title: '',
        date: '',
        time: '',
        venue: '',
        city: '',
        type: '',
        ctaText: '',
        ctaHref: '',
      },
    },
    about: {
      title: 'Sobre Mim',
      subtitle: 'Mais de 30 anos levando emoção através da música',
      bio: '',
      highlights: [],
      journey: [],
    },
    repertoire: {
      title: 'Meu Repertório',
      subtitle: 'Músicas selecionadas para animar qualquer tipo de evento',
      genres: [],
    },
    gallery: {
      title: 'Galeria',
      subtitle: 'Momentos especiais registrados em fotos e vídeos',
      videos: [],
      photos: [],
    },
    events: {
      title: 'Próximos Eventos',
      subtitle: 'Acompanhe minha agenda de shows',
      events: [],
    },
    testimonials: {
      title: 'Depoimentos',
      subtitle: 'O que dizem sobre meu trabalho',
      testimonials: [],
      stats: [],
    },
    whatsapp: {
      phoneNumber: '5544999999999',
      defaultMessage: 'Olá! Gostaria de saber mais sobre seu trabalho para meu evento.',
      preFilledMessages: {},
    },
    footer: {
      brandName: 'Rogerinho Acústico',
      description: 'Cantor e intérprete versátil com mais de 30 anos de experiência. Especialista em MPB, Pop Rock, Samba, Reggae e Sertanejo para transformar seu evento em uma experiência inesquecível. Baseado em Nova Fátima - PR, atende toda a região Norte do Paraná.',
      email: 'contato@rogerinhoshow.com.br',
      address: 'Nova Fátima - PR',
      socialLinks: [],
      navigationLinks: {
        'Navegação': [
          { id: 'nav-1', label: 'Início', href: '#hero' },
          { id: 'nav-2', label: 'Sobre', href: '#about' },
          { id: 'nav-3', label: 'Repertório', href: '#repertoire' },
          { id: 'nav-4', label: 'Galeria', href: '#gallery' },
          { id: 'nav-5', label: 'Agenda', href: '#events' },
          { id: 'nav-6', label: 'Depoimentos', href: '#testimonials' },
          { id: 'nav-7', label: 'Contato', href: '#contact' },
        ],
      },
      servicesLinks: [
        { id: 'svc-1', label: 'Casamentos', href: '#' },
        { id: 'svc-2', label: 'Aniversários 15 Anos', href: '#' },
        { id: 'svc-3', label: 'Bodas', href: '#' },
        { id: 'svc-4', label: 'Confraternizações', href: '#' },
        { id: 'svc-5', label: 'Eventos Corporativos', href: '#' },
        { id: 'svc-6', label: 'Shows em Bares/Resorts', href: '#' },
        { id: 'svc-7', label: 'Festivais', href: '#' },
      ],
    },
    updatedAt: new Date().toISOString(),
  };
}

function App() {
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [siteData, setSiteData] = useState<SiteData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [supabaseError, setSupabaseError] = useState<string | null>(null);
  const lastKnownUpdatedAt = useRef<string | null>(null);

  // Fetch latest data from Supabase (with cache-busting) - ONLY updates if newer
  const fetchFreshData = useCallback(async () => {
    try {
      console.log('[App.tsx] 🔄 Polling: fetching fresh data from Supabase...');
      const supabaseResult = await fetchSiteDataFromSupabase();

      if (!supabaseResult) {
        console.log('[App.tsx] ⚠️ Polling: Supabase returned null (empty table)');
        return;
      }

      const fetchedUpdatedAt = supabaseResult.updatedAt;
      const currentUpdatedAt = lastKnownUpdatedAt.current;

      console.log('[App.tsx] 📊 Polling comparison:', {
        fetchedUpdatedAt,
        currentUpdatedAt,
        isNewer: currentUpdatedAt ? fetchedUpdatedAt > currentUpdatedAt : 'N/A (first load)'
      });

      // Only update if:
      // 1. No current data yet (first load)
      // 2. Fetched data is newer (updatedAt is greater)
      // 3. Data is actually different (deep comparison)
      const shouldUpdate = !currentUpdatedAt ||
        fetchedUpdatedAt > currentUpdatedAt ||
        !deepEqual(supabaseResult, siteData);

      if (shouldUpdate) {
        console.log('[App.tsx] ✅ Polling: Updating state - data is newer or different');
        lastKnownUpdatedAt.current = fetchedUpdatedAt;
        setSiteData(supabaseResult);
        setSupabaseError(null);
      } else {
        console.log('[App.tsx] ⏭️ Polling: Skipping update - data is same or older');
      }
    } catch (e) {
      const err = e as any;
      const msg = err?.message || String(e);
      const code = err?.code || 'N/A';
      console.error('[App.tsx] ❌ Polling: Erro ao buscar dados frescos do Supabase:', { message: msg, code });
      setSupabaseError(`Falha ao sincronizar com Supabase (Code: ${code}): ${msg}.`);
    }
  }, [siteData]);

  // Fetch latest data from Supabase on mount - THIS IS THE SOURCE OF TRUTH
  useEffect(() => {
    let mounted = true;
    getSiteData().then((data) => {
      if (mounted) {
        console.log('[App.tsx] ✅ Initial load from Supabase, updatedAt:', data.updatedAt);
        lastKnownUpdatedAt.current = data.updatedAt;
        setSiteData(data);
        setSupabaseError(null);
      }
      setIsLoading(false);
    }).catch((e) => {
      if (mounted) {
        const err = e as any;
        const msg = err?.message || String(e);
        const code = err?.code || 'N/A';
        console.error('[App.tsx] ❌ Initial Supabase fetch failed:', { message: msg, code });
        setSupabaseError(`❌ FALHA AO CARREGAR DO SUPABASE (Code: ${code}): ${msg}. Verifique RLS na tabela 'site_content'.`);
      }
      setIsLoading(false);
    });
    return () => { mounted = false; };
  }, []);

  // Periodic refresh from Supabase (every 30 seconds) to ensure mobile gets updates
  // ONLY updates state if fetched data is NEWER than what we have
  useEffect(() => {
    const interval = setInterval(() => {
      fetchFreshData();
    }, 30000); // 30 seconds
    return () => clearInterval(interval);
  }, [fetchFreshData]);

  // Listen for site data updates (from admin panel in same browser)
  useEffect(() => {
    const handleUpdate = (event: CustomEvent<SiteData>) => {
      const newData = event.detail;
      console.log('[App.tsx] 📥 Recebido site-data-updated, updatedAt:', newData.updatedAt);
      console.log('[App.tsx] nextEvent recebido:', newData.hero?.nextEvent);

      // Update our tracking ref
      lastKnownUpdatedAt.current = newData.updatedAt;

      setSiteData(newData);
      setSupabaseError(null);
    };
    window.addEventListener('site-data-updated', handleUpdate as EventListener);
    return () => window.removeEventListener('site-data-updated', handleUpdate as EventListener);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Loading state - wait for Supabase
  if (isLoading) {
    return (
      <div className="min-h-screen bg-stage-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-gold-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-stage-300 font-medium">Carregando dados do Supabase...</p>
          <p className="text-xs text-stage-500">Sincronizando com site_content (id=rogerinho-show)</p>
        </div>
      </div>
    );
  }

  // Supabase failed - show error, don't render stale data
  if (!siteData) {
    return (
      <div className="min-h-screen bg-stage-950 flex items-center justify-center p-4">
        <div className="max-w-md text-center">
          <div className="w-20 h-20 mx-auto mb-4 bg-red-500/20 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-white mb-2">Falha ao carregar do Supabase</h1>
          <p className="text-stage-400 mb-4">{supabaseError}</p>
          <button
            onClick={() => window.location.reload()}
            className="btn-primary px-6 py-2"
          >
            Tentar novamente
          </button>
        </div>
      </div>
    );
  }

  // Merge siteData with defaults to ensure all nested properties exist
  // This prevents "Cannot read property of undefined" errors on F5 refresh
  const defaultData = getDefaultSiteData();
  const safeSiteData: SiteData = {
    hero: {
      ...defaultData.hero,
      ...siteData.hero,
      nextEvent: { ...defaultData.hero.nextEvent, ...(siteData.hero?.nextEvent || {}) }
    },
    about: {
      ...defaultData.about,
      ...siteData.about,
      highlights: siteData.about?.highlights || [],
      journey: siteData.about?.journey || []
    },
    repertoire: {
      ...defaultData.repertoire,
      ...siteData.repertoire,
      genres: siteData.repertoire?.genres || []
    },
    gallery: {
      ...defaultData.gallery,
      ...siteData.gallery,
      photos: siteData.gallery?.photos || [],
      videos: siteData.gallery?.videos || []
    },
    events: {
      ...defaultData.events,
      ...siteData.events,
      events: siteData.events?.events || []
    },
    testimonials: {
      ...defaultData.testimonials,
      ...siteData.testimonials,
      testimonials: siteData.testimonials?.testimonials || [],
      stats: siteData.testimonials?.stats || []
    },
    whatsapp: {
      ...defaultData.whatsapp,
      ...siteData.whatsapp
    },
    footer: {
      ...defaultData.footer,
      ...siteData.footer,
      socialLinks: siteData.footer?.socialLinks || [],
      navigationLinks: siteData.footer?.navigationLinks || defaultData.footer.navigationLinks,
      servicesLinks: siteData.footer?.servicesLinks || defaultData.footer.servicesLinks,
    },
    updatedAt: siteData.updatedAt || defaultData.updatedAt,
  };

  // Compute the next upcoming event automatically from the events list
  const computedNextEvent = findNextUpcomingEvent(
    safeSiteData.events?.events || [],
    safeSiteData.whatsapp?.phoneNumber || '5544999999999'
  );

  return (
    <ErrorBoundary
      fallback={
        <div className="min-h-screen bg-stage-950 flex items-center justify-center p-4">
          <div className="max-w-md text-center">
            <div className="w-20 h-20 mx-auto mb-4 bg-red-500/20 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-white mb-2">Erro ao carregar a página</h1>
            <p className="text-stage-400 mb-4">Ocorreu um erro inesperado. Tente recarregar a página.</p>
            <button
              onClick={() => window.location.reload()}
              className="btn-primary px-6 py-2"
            >
              Recarregar Página
            </button>
          </div>
        </div>
      }
      onError={(error) => {
        console.error('[App.tsx] ErrorBoundary caught:', error);
      }}
    >
      <div className="min-h-screen bg-stage-950 relative overflow-x-hidden">
        {/* Spotlight background effect */}
        <div className="fixed inset-0 spotlight-bg pointer-events-none z-0" aria-hidden="true" />

        {/* Curtain lines overlay */}
        <div className="fixed inset-0 curtain-lines pointer-events-none z-[1] opacity-50" aria-hidden="true" />

        {supabaseError && (
          <div className="fixed top-0 left-0 right-0 z-50 bg-amber-600/90 text-amber-50 px-4 py-2 text-center text-sm border-b border-amber-400 shadow-lg animate-slide-down">
            ⚠️ {supabaseError}
          </div>
        )}

        <Header scrollY={scrollY} onWhatsAppClick={() => setIsWhatsAppOpen(true)} />

        <main className="relative z-10">
          <Hero
            onWhatsAppClick={() => setIsWhatsAppOpen(true)}
            nextEvent={computedNextEvent || undefined}
            backgroundImage={safeSiteData.hero.backgroundImage}
          />
          <About about={safeSiteData.about} />
          <Repertoire repertoire={safeSiteData.repertoire} />
          <Events events={safeSiteData.events.events} />
          <CompactGallery gallery={safeSiteData.gallery} />
        </main>

        <Footer contact={safeSiteData.footer} whatsappPhone={safeSiteData.whatsapp.phoneNumber} />

        <WhatsAppFloat />

        <WhatsAppModal
          isOpen={isWhatsAppOpen}
          onClose={() => setIsWhatsAppOpen(false)}
        />

        {/* Admin Panel - Accessible via Ctrl+Shift+A */}
        <AdminPanel />
      </div>
    </ErrorBoundary>
  );
}

export default App;