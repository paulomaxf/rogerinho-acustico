'use client';

import { useState, useEffect } from 'react';

const WHATSAPP_URL = 'https://wa.me/5543999540669?text=Ol%C3%A1%20Rogerinho%2C%20gostaria%20de%20entrar%20em%20contato%20sobre%20shows%20e%20eventos.';

export default function WhatsAppFloat() {
  const [isVisible, setIsVisible] = useState(true);
  const [scrollY, setScrollY] = useState(0);
  const [pulse, setPulse] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      // Hide when near footer
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setIsVisible(currentScrollY < docHeight - 300);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Pulse animation every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setPulse(false);
      setTimeout(() => setPulse(true), 100);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Main Float Button - Direct WhatsApp Link */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed bottom-6 right-6 z-40 btn-whatsapp shadow-lg transition-all duration-500 ${
          isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
        } ${pulse ? 'animate-pulse' : ''}`}
        aria-label="Entrar em contato via WhatsApp"
        title="Entrar em contato via WhatsApp"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.174.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a22.52 22.52 0 0 1-4.897-.43 50.023 50.023 0 0 1-4.766-3.718c-.597-.781-.845-1.685-.841-1.778a15.4 15.4 0 0 1 .337-2.036 46.53 46.53 0 0 1 2.34-5.526c.597-1.134 1.18-2.252 1.666-3.18.14-.252.207-.51.14-.74-.08-.295-.944-1.275-1.148-1.44-.204-.166-.447-.293-.686-.352-.238-.058-.477-.092-.716-.112-.35-.03-.696-.043-1.042-.063-.733-.04-1.395-.25-1.955-.673-1.045-.783-1.646-2.203-1.646-2.852 0-.667.606-1.22 1.842-1.844.465-.235.987-.41 1.45-.54.46-.13.92-.24 1.38-.31.75-.11 1.277-.18 1.557-.21.42-.04.84-.047 1.26-.047.347 0 .694.023 1.042.067.346.044.702.124 1.028.25.56.213.96.623 1.14 1.067.257.635.163 1.293-.07 1.784-.42.895-1.39 2.27-2.226 3.25-.58.678-.974 1.225-1.198 1.527-.14.195-.257.37-.36.535-.076.11-.138.208-.18.292-.06.12-.046.163.04.253.15.16.41.38.613.456.603.21 1.307.374 1.842.374.16 0 .332-.02.497-.044.194-.03.36-.06.53-.105.33-.07.64-.158.93-.28.546-.22 1.03-.44 1.44-.718.52-.354.84-.81.84-1.067 0-.25-.278-.512-.667-.82-.39-.308-.89-.518-1.39-.674-.5-.156-1.07-.24-1.58-.274-.48-.03-.96-.035-1.38-.035-.81 0-1.42.09-1.97.138-.74.06-1.28.225-1.56.39-.29.165-.5.39-.66.632-.17.25-.303.58-.34.996-.056.617.19 1.127.544 1.47.466.453.897.83 1.297 1.23.396.397.722.807.97 1.234.25.425.32.87.32 1.316 0 .458-.077.91-.227 1.36-.202.597-.57 1.1-1.09 1.49-.41.31-.89.54-1.38.72-.36.14-.78.27-1.1.38-.53.18-1.016.28-1.2.28h-.043c-.84 0-2.01-.147-3.842-.706-2.73-.832-4.392-2.682-4.506-2.84-.175-.23-.173-.456.025-.707.26-.326.82-.807 1.113-1.047.3-.24.58-.46.93-.66.36-.2.7-.39 1.04-.58.48-.27.92-.5.1.36-.81.86-1.16 1.46-1.176 1.67-.244.17-.53.34-.784.492-.384.24-.74.465-1.05.67-.31.2-.57.38-.79.52-.43.26-.82.5-.945.5-.13 0-.25-.02-.36-.06a3.17 3.17 0 0 1-.66-.312 2.53 2.53 0 0 1-.52-.45 1.38 1.38 0 0 1-.37-.45c-.18-.23-.3-.48-.36-.73-.05-.25-.02-.5.04-.74.07-.23.2-.46.4-.66.48-.44 1.24-.87 1.94-1.37 1.34-.94 2.27-1.92 2.94-2.83.44-.6.8-.8 1.34-.98.78-.25 1.58-.27 2.22-.17.77.13 1.29.52 1.57 1.02.24.43.24.88.13 1.29-.12.42-.5.71-.95.83-.6.15-1.19.19-1.61.19-.88 0-1.92-.19-3.07-.54-1.14-.35-2.19-.87-3.14-1.56-.54-.4-1.03-.85-1.43-1.37l-.05-.055H4.559v.588c0 1.107.858 2.007 1.915 2.007.43 0 .83-.08 1.21-.22l.48-.18c.26-.1.5-.2.72-.28.54-.19 1.05-.44 1.52-.76.31-.22.58-.47.8-.75.43-.54.64-1.17.64-1.88 0-.46-.12-.89-.35-1.28-.25-.42-.63-.73-1.1-.9-.37-.14-.74-.27-1.1-.39-.63-.2-.88-.25-.88-.25" />
        </svg>
        <span className="hidden sm:inline">Entre em contato comigo</span>
      </a>

      {/* Tooltip */}
      <div className="fixed bottom-6 right-6 z-30 translate-y-2 opacity-0 pointer-events-none transition-all duration-300 sm:block">
        <div className="bg-stage-900 border border-gold-500/30 rounded-xl px-4 py-2 shadow-lg whitespace-nowrap">
          <div className="flex items-center gap-2 text-sm font-medium text-stage-50">
            <span className="px-2 py-0.5 rounded bg-gold-500/20 text-gold-500">WhatsApp</span>
            Entre em contato comigo
          </div>
        </div>
      </div>

      {/* Scroll Progress Indicator */}
      <div className="fixed bottom-6 right-6 z-30 w-16 h-16 pointer-events-none">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#27272a"
            strokeWidth="4"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#eab308"
            strokeWidth="4"
            strokeDasharray="283"
            strokeDashoffset={`${283 - (scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 283}`}
            strokeLinecap="round"
            className="transition-all duration-300"
            style={{ filter: 'drop-shadow(0 0 8px rgba(234, 179, 8, 0.5))' }}
          />
        </svg>
      </div>
    </>
  );
}