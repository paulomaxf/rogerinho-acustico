'use client';

import { ScrollReveal } from './ui/ScrollReveal';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'Instagram', href: 'https://instagram.com/rogerinhoshow', icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    )},
    { name: 'YouTube', href: 'https://youtube.com/@rogerinhoshow', icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M23.498 6.186a3.177 3.177 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.177 3.177 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.177 3.177 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.177 3.177 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    )},
    { name: 'Spotify', href: 'https://spotify.com/artist/rogerinhoshow', icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-5.94-2.64-9.3-2.159-.42.06-.66-.239-.72-.6-.06-.42.24-.66.6-.72 3.779-.539 7.199.54 9.6 2.16.36.36.24.78-.18 1.08zm1.44-3.3c-.3.36-.78.48-1.14.24-3.06-1.98-6.48-2.94-10.08-2.46-.42.06-.72-.3-.72-.72 0-.42.3-.72.72-.72 4.02-.54 7.74.6 10.5 2.4.3.3.18.78-.54 1.08zm.06-3.36c-.3.36-.78.42-1.14.12-3.42-2.1-7.02-3.24-10.8-2.82-.42.06-.66-.36-.6-.78.06-.36.42-.66.78-.6 4.5-0.6 8.64 0.72 11.28 2.7.36.36.24.84-.18 1.08z" />
      </svg>
    )},
    { name: 'Facebook', href: 'https://facebook.com/rogerinhoshow', icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    )},
  ];

  const footerLinks = {
    'Navegação': [
      { label: 'Início', href: '#inicio' },
      { label: 'Sobre', href: '#sobre' },
      { label: 'Repertório', href: '#repertorio' },
      { label: 'Agenda', href: '#agenda' },
      { label: 'Depoimentos', href: '#depoimentos' },
    ],
    'Serviços': [
      { label: 'Casamentos', href: '#' },
      { label: 'Aniversários 15 Anos', href: '#' },
      { label: 'Bodas', href: '#' },
      { label: 'Confraternizações', href: '#' },
      { label: 'Eventos Corporativos', href: '#' },
      { label: 'Shows em Bares/Resorts', href: '#' },
      { label: 'Festivais', href: '#' },
    ],
    'Contato': [
      { label: 'WhatsApp: (43) 99540-6669', href: 'https://wa.me/554399540669' },
      { label: 'E-mail: rogerinho@show.com.br', href: 'mailto:rogerinho@show.com.br' },
      { label: 'Nova Fátima - PR', href: '#' },
      { label: 'Atendimento: Seg-Sex 9h-18h', href: '#' },
    ],
  };

  return (
    <footer className="relative bg-stage-950 border-t border-stage-800" role="contentinfo">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2240%22%20fill%3D%22none%22%20stroke%3D%22%23eab308%22%20stroke-width%3D%220.5%22%20opacity%3D%220.03%22%2F%3E%3C%2Fsvg%3E')] opacity-50" aria-hidden="true" />

      <div className="section-container relative py-16 lg:py-24">
        {/* Mobile-first layout: Brand + Social at top, then 2-col grid for Nav/Serviços, then Contato full width */}
        <div className="space-y-10 lg:space-y-0">
          {/* Brand + Social - Full width on mobile, 2 cols on desktop */}
          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
            <div className="lg:col-span-2">
              <ScrollReveal delay={0}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-14 h-14 rounded-full bg-gold-gradient flex items-center justify-center shadow-gold-glow">
                    <svg className="w-8 h-8 text-stage-950" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                    </svg>
                  </div>
                  <span className="font-display text-2xl font-bold text-stage-50">Rogerinho Acústico</span>
                </div>
                <p className="text-stage-400 max-w-md mb-6 leading-relaxed">
                  Cantor e intérprete versátil com mais de 15 anos de experiência.
                  Especialista em MPB, Pop Rock, Samba, Reggae e Sertanejo para transformar seu evento em uma experiência inesquecível.
                  Baseado em Nova Fátima - PR, atende toda a região Norte do Paraná.
                </p>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-xl bg-stage-900 border border-stage-700 flex items-center justify-center text-stage-400 hover:text-gold-500 hover:border-gold-500/30 hover:bg-gold-500/10 transition-all duration-300"
                      aria-label={social.name}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            {/* Navegação - Mobile: 1 of 2 cols in grid, Desktop: 1 col */}
            <div className="grid grid-cols-2 lg:grid-cols-1 lg:col-span-1">
              <ScrollReveal delay={100}>
                <h4 className="font-semibold text-stage-50 mb-4">Navegação</h4>
                <ul className="space-y-3" role="list">
                  {footerLinks['Navegação'].map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-stage-400 hover:text-gold-500 transition-colors duration-300 text-sm"
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>

              {/* Serviços - Mobile: 2 of 2 cols in grid, Desktop: 1 col */}
              <ScrollReveal delay={150}>
                <h4 className="font-semibold text-stage-50 mb-4">Serviços</h4>
                <ul className="space-y-3" role="list">
                  {footerLinks['Serviços'].map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-stage-400 hover:text-gold-500 transition-colors duration-300 text-sm"
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            </div>

            {/* Contato - Mobile: full width below grid, Desktop: 1 col */}
            <div className="lg:col-span-1 grid grid-cols-1">
              <ScrollReveal delay={200}>
                <h4 className="font-semibold text-stage-50 mb-4">Contato</h4>
                <ul className="space-y-3" role="list">
                  {footerLinks['Contato'].map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-stage-400 hover:text-gold-500 transition-colors duration-300 text-sm"
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            </div>
          </div>

          {/* Contato - Mobile only: full width below the 2-col grid */}
          <div className="lg:hidden">
            <ScrollReveal delay={250}>
              <h4 className="font-semibold text-stage-50 mb-4">Contato</h4>
              <ul className="space-y-3" role="list">
                {footerLinks['Contato'].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-stage-400 hover:text-gold-500 transition-colors duration-300 text-sm"
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        </div>

        {/* Divider */}
        <ScrollReveal delay={300}>
          <div className="relative my-12">
            <div className="h-px bg-gradient-to-r from-transparent via-stage-700 to-transparent" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-4">
              <span className="w-3 h-3 rounded-full bg-gold-500" aria-hidden="true" />
              <span className="w-3 h-3 rounded-full bg-gold-500/50" aria-hidden="true" />
              <span className="w-3 h-3 rounded-full bg-gold-500/20" aria-hidden="true" />
            </div>
          </div>
        </ScrollReveal>

        {/* Bottom Bar */}
        <ScrollReveal delay={400}>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <p className="text-stage-500 text-sm text-center lg:text-left">
              © {currentYear} Rogerinho Acústico - Cantor & Intérprete. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-6 text-sm text-stage-600">
              <a href="#" className="hover:text-gold-500 transition-colors">Política de Privacidade</a>
              <a href="#" className="hover:text-gold-500 transition-colors">Termos de Uso</a>
              <span className="flex items-center gap-1 text-gold-500">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                Feito com carinho para a música brasileira
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}