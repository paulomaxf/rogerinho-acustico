import { useState, useEffect } from 'react';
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
import { getSiteDataSync } from './components/admin/AdminStorage';
import type { SiteData } from './components/admin/AdminTypes';

function App() {
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [siteData, setSiteData] = useState<SiteData>(() => getSiteDataSync());

  // Listen for site data updates (from admin panel)
  useEffect(() => {
    const handleUpdate = (event: CustomEvent<SiteData>) => {
      setSiteData(event.detail);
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

  return (
    <div className="min-h-screen bg-stage-950 relative overflow-x-hidden">
      {/* Spotlight background effect */}
      <div className="fixed inset-0 spotlight-bg pointer-events-none z-0" aria-hidden="true" />

      {/* Curtain lines overlay */}
      <div className="fixed inset-0 curtain-lines pointer-events-none z-[1] opacity-50" aria-hidden="true" />

      <Header scrollY={scrollY} onWhatsAppClick={() => setIsWhatsAppOpen(true)} />

      <main className="relative z-10">
        <Hero
          onWhatsAppClick={() => setIsWhatsAppOpen(true)}
          nextEvent={siteData.hero?.nextEvent}
        />
        <About />
        <Repertoire />
        <Events />
        <CompactGallery />
      </main>

      <Footer />

      <WhatsAppFloat />

      <WhatsAppModal
        isOpen={isWhatsAppOpen}
        onClose={() => setIsWhatsAppOpen(false)}
      />

      {/* Admin Panel - Accessible via Ctrl+Shift+A */}
      <AdminPanel />
    </div>
  );
}

export default App;