'use client';

import { ScrollReveal } from './ui/ScrollReveal';
import type { FooterConfig, SocialLink } from './admin/AdminTypes';

interface FooterProps {
  contact: FooterConfig;
  whatsappPhone?: string;
}

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  instagram: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  ),
  youtube: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M23.498 6.186a3.177 3.177 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.177 3.177 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.177 3.177 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.177 3.177 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
  tiktok: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.545,2.932c-2.678,0-5.062,1.02-6.914,2.872c-0.082,0.082-0.195,0.095-0.293,0.034c-0.227-0.129-0.416-0.327-0.521-0.578c-0.105-0.251-0.141-0.524-0.106-0.791c0.349-2.687,2.597-4.936,5.286-5.286c0.267-0.035,0.54,0.001,0.791,0.106c0.251,0.105,0.449,0.294,0.578,0.521c0.06,0.098,0.048,0.21,0.034,0.293C17.609,3.952,15.225,2.932,12.545,2.932z M12.298,1.984c2.347,0.007,4.459,1.221,5.53,3.16c0.034,0.062,0.078,0.107,0.134,0.131c0.054,0.023,0.121,0.005,0.162-0.044c0.246-0.297,0.507-0.559,0.791-0.782c2.399-1.881,5.628-1.955,7.822-0.161c0.32,0.263,0.569,0.638,0.678,1.055c0.109,0.418,0.087,0.849-0.055,1.253c-1.733,4.922-6.119,9.042-11.268,9.945c-0.404,0.071-0.82,0.061-1.226-0.029c-0.406-0.091-0.788-0.274-1.099-0.553c-1.815-1.646-3.356-3.792-4.415-6.266c-0.083-0.193-0.136-0.4-0.146-0.615c-0.019-0.387,0.075-0.766,0.236-1.107c0.455-0.969,1.289-1.747,2.357-2.227c1.219-0.547,2.549-0.528,3.748,0.039C8.78,2.491,10.478,1.982,12.298,1.984z M6.919,14.146c-0.106-0.493-0.27-1.042-0.328-1.584c-0.329-3.078,1.083-5.896,3.942-7.181c0.318-0.143,0.64-0.255,0.961-0.329c0.322-0.075,0.636-0.124,0.943-0.134c0.307-0.01,0.612,0.011,0.902,0.062c0.291,0.051,0.574,0.135,0.844,0.248c1.384,0.574,2.571,1.472,3.498,2.645c0.12,0.152,0.211,0.32,0.277,0.497c0.062,0.169,0.104,0.344,0.116,0.524c0.012,0.18-0.01,0.359-0.056,0.529c-0.388,1.435-1.206,2.699-2.371,3.656c-0.176,0.145-0.362,0.265-0.555,0.352c-0.194,0.087-0.395,0.149-0.6,0.18c-0.204,0.032-0.41-0.001-0.601-0.079c-1.195-0.485-2.21-1.293-2.951-2.37C7.086,15.112,6.979,14.621,6.919,14.146z M17.376,8.358c-0.03-0.549-0.079-1.099-0.148-1.652c-0.184-1.478-0.747-2.815-1.632-3.89c-0.12-0.145-0.266-0.278-0.436-0.376c-0.279-0.159-0.569-0.278-0.858-0.354c-0.289-0.076-0.576-0.127-0.859-0.142c-0.283-0.015-0.564-0.001-0.84,0.044c-0.579,0.095-1.121,0.298-1.617,0.602c-1.527,0.935-2.575,2.354-2.989,4.095c-0.021,0.089-0.051,0.176-0.089,0.261c-0.038,0.085-0.086,0.167-0.139,0.249c-0.087,0.141-0.156,0.287-0.198,0.437c-0.082,0.289-0.076,0.583,0.017,0.864c0.357,1.08,0.937,2.064,1.761,2.886c0.184,0.183,0.372,0.347,0.57,0.475c0.197,0.127,0.404,0.231,0.613,0.305c0.209,0.074,0.421,0.119,0.632,0.128c0.211,0.009,0.42-0.023,0.62-0.08c0.2-0.057,0.39-0.14,0.561-0.248c0.655-0.413,1.145-0.975,1.433-1.646c0.107-0.25,0.178-0.508,0.206-0.77c0.028-0.262-0.007-0.523-0.081-0.77C17.383,9.53,17.407,8.942,17.376,8.358z" />
    </svg>
  ),
  whatsapp: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.174.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a22.52 22.52 0 0 1-4.897-.43 50.023 50.023 0 0 1-4.766-3.718c-.597-.781-.845-1.685-.841-1.778a15.4 15.4 0 0 1 .337-2.036 46.53 46.53 0 0 1 2.34-5.526c.597-1.134 1.18-2.252 1.666-3.18.14-.252.207-.51.14-.74-.08-.295-.944-1.275-1.148-1.44-.204-.166-.447-.293-.686-.352-.238-.058-.477-.092-.716-.112-.35-.03-.696-.043-1.042-.063-.733-.04-1.395-.25-1.955-.673-1.045-.783-1.646-2.203-1.646-2.852 0-.667.606-1.22 1.842-1.844.465-.235.987-.41 1.45-.54.46-.13.92-.24 1.38-.31.75-.11 1.277-.18 1.557-.21.42-.04.84-.047 1.26-.047.347 0 .694.023 1.042.067.346.044.702.124 1.028.25.56.213.96.623 1.14 1.067.257.635.163 1.293-.07 1.784-.42.895-1.39 2.27-2.226 3.25-.58.678-.974 1.225-1.198 1.527-.14.195-.257.37-.36.535-.076.11-.138.208-.18.292-.06.12-.046.163.04.253.15.16.41.38.613.456.603.21 1.307.374 1.842.374.16 0 .332-.02.497-.044.194-.03.36-.06.53-.105.33-.07.64-.158.93-.28.546-.22 1.03-.44 1.44-.718.52-.354.84-.81.84-1.067 0-.25-.278-.512-.667-.82-.39-.308-.89-.518-1.39-.674-.5-.156-1.07-.24-1.58-.274-.48-.03-.96-.035-1.38-.035-.81 0-1.42.09-1.97.138-.74.06-1.28.225-1.56.39-.29.165-.5.39-.66.632-.17.25-.303.58-.34.996-.056.617.19 1.127.544 1.47.466.453.897.83 1.297 1.23.396.397.722.807.97 1.234.25.425.32.87.32 1.316 0 .458-.077.91-.227 1.36-.202.597-.57 1.1-1.09 1.49-.41.31-.89.54-1.38.72-.36.14-.78.27-1.1.38-.53.18-1.016.28-1.2.28h-.043c-.84 0-2.01-.147-3.842-.706-2.73-.832-4.392-2.682-4.506-2.84-.175-.23-.173-.456.025-.707.26-.326.82-.807 1.113-1.047.3-.24.58-.46.93-.66.36-.2.7-.39 1.04-.58.48-.27.92-.5.1.36-.81.86-1.16 1.46-1.176 1.67-.244.17-.53.34-.784.492-.384.24-.74.465-1.05.67-.31.2-.57.38-.79.52-.43.26-.82.5-.945.5-.13 0-.25-.02-.36-.06a3.17 3.17 0 0 1-.66-.312 2.53 2.53 0 0 1-.52-.45 1.38 1.38 0 0 1-.37-.45c-.18-.23-.3-.48-.36-.73-.05-.25-.02-.5.04-.74.07-.23.2-.46.4-.66.48-.44 1.24-.87 1.94-1.37 1.34-.94 2.27-1.92 2.94-2.83.44-.6.8-.8 1.34-.98.78-.25 1.58-.27 2.22-.17.77.13 1.29.52 1.57 1.02.24.43.24.88.13 1.29-.12.42-.5.71-.95.83-.6.15-1.19.19-1.61.19-.88 0-1.92-.19-3.07-.54-1.14-.35-2.19-.87-3.14-1.56-.54-.4-1.03-.85-1.43-1.37l-.05-.055H4.559v.588c0 1.107.858 2.007 1.915 2.007.43 0 .83-.08 1.21-.22l.48-.18c.26-.1.5-.2.72-.28.54-.19 1.05-.44 1.52-.76.31-.22.58-.47.8-.75.43-.54.64-1.17.64-1.88 0-.46-.12-.89-.35-1.28-.25-.42-.63-.73-1.1-.9-.37-.14-.74-.27-1.1-.39-.63-.2-.88-.25-.88-.25" />
    </svg>
  ),
  facebook: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12S0 5.446 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  ),
};

export default function Footer({ contact, whatsappPhone }: FooterProps) {
  const currentYear = new Date().getFullYear();

  // Defensive: ensure footer config exists with all required nested properties
  const defaultFooter: FooterConfig = {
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
  };

  const footer: FooterConfig = contact ? {
    ...defaultFooter,
    ...contact,
    socialLinks: (contact.socialLinks || []).map((s, i) => ({
      id: s.id || `social-${i}`,
      name: s.name,
      href: s.href,
      icon: s.icon,
    })),
    navigationLinks: contact.navigationLinks || defaultFooter.navigationLinks,
    servicesLinks: (contact.servicesLinks || []).map((s, i) => ({
      id: s.id || `svc-${i}`,
      label: s.label,
      href: s.href,
    })),
  } : defaultFooter;

  const socialLinks = footer.socialLinks.map((social: SocialLink) => ({
    name: social.name,
    href: social.href,
    icon: SOCIAL_ICONS[social.icon.toLowerCase()] || SOCIAL_ICONS.instagram,
  }));

  const navLinks = footer.navigationLinks || {
    'Navegação': [
      { label: 'Início', href: '#hero' },
      { label: 'Sobre', href: '#about' },
      { label: 'Repertório', href: '#repertoire' },
      { label: 'Galeria', href: '#gallery' },
      { label: 'Agenda', href: '#events' },
      { label: 'Depoimentos', href: '#testimonials' },
      { label: 'Contato', href: '#contact' },
    ],
  };

  const servicesLinks = footer.servicesLinks || [
    { label: 'Casamentos', href: '#' },
    { label: 'Aniversários 15 Anos', href: '#' },
    { label: 'Bodas', href: '#' },
    { label: 'Confraternizações', href: '#' },
    { label: 'Eventos Corporativos', href: '#' },
    { label: 'Shows em Bares/Resorts', href: '#' },
    { label: 'Festivais', href: '#' },
  ];

  const whatsapp = whatsappPhone || '5544999999999';
  const contactLinks = [
    { label: `WhatsApp: ${formatPhone(whatsapp)}`, href: `https://wa.me/${whatsapp}` },
    { label: `E-mail: ${footer.email || 'contato@rogerinhoshow.com.br'}`, href: `mailto:${footer.email || 'contato@rogerinhoshow.com.br'}` },
    { label: footer.address || 'Nova Fátima - PR', href: '#' },
    { label: 'Atendimento: Seg-Sex 9h-18h', href: '#' },
  ];

  function formatPhone(phone: string): string {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 13 && cleaned.startsWith('55')) {
      return `+${cleaned.slice(0, 2)} (${cleaned.slice(2, 4)}) ${cleaned.slice(4, 9)}-${cleaned.slice(9)}`;
    }
    if (cleaned.length === 11) {
      return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7)}`;
    }
    return phone;
  }

  return (
    <footer className="relative bg-stage-950 border-t border-stage-800" role="contentinfo">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2240%22%20fill%3D%22none%22%20stroke%3D%22%23eab308%22%20stroke-width%3D%220.5%22%20opacity%3D%220.03%22%2F%3E%3C%2Fsvg%3E')] opacity-50" aria-hidden="true" />

      <div className="section-container relative py-16 lg:py-24">
        {/* Brand + Social at top */}
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 mb-10 lg:mb-0">
          <div className="lg:col-span-2">
            <ScrollReveal delay={0}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 rounded-full bg-gold-gradient flex items-center justify-center shadow-gold-glow">
                  <svg className="w-8 h-8 text-stage-950" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                  </svg>
                </div>
                <span className="font-display text-2xl font-bold text-stage-50">{footer.brandName || 'Rogerinho Acústico'}</span>
              </div>
              <p className="text-stage-400 max-w-md mb-6 leading-relaxed">
                {footer.description || 'Cantor e intérprete versátil com mais de 30 anos de experiência. Especialista em MPB, Pop Rock, Samba, Reggae e Sertanejo para transformar seu evento em uma experiência inesquecível. Baseado em Nova Fátima - PR, atende toda a região Norte do Paraná.'}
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

          {/* Three sections in 3-col grid on mobile, 3 separate cols on desktop */}
          <div className="lg:col-span-3 grid grid-cols-3 gap-4 lg:grid-cols-1 lg:gap-8">
            {/* Navegação */}
            <ScrollReveal delay={100}>
              <h4 className="font-semibold text-stage-50 mb-3 text-sm">Navegação</h4>
              <ul className="space-y-2" role="list">
                {navLinks['Navegação']?.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-stage-400 hover:text-gold-500 transition-colors duration-300 text-xs leading-snug"
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            {/* Serviços */}
            <ScrollReveal delay={150}>
              <h4 className="font-semibold text-stage-50 mb-3 text-sm">Serviços</h4>
              <ul className="space-y-2" role="list">
                {servicesLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-stage-400 hover:text-gold-500 transition-colors duration-300 text-xs leading-snug truncate"
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            {/* Contato */}
            <ScrollReveal delay={200}>
              <h4 className="font-semibold text-stage-50 mb-3 text-sm">Contato</h4>
              <ul className="space-y-2" role="list">
                {contactLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-stage-400 hover:text-gold-500 transition-colors duration-300 text-xs leading-snug"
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
              © {currentYear} {footer.brandName || 'Rogerinho Acústico'} - Cantor &amp; Intérprete. Todos os direitos reservados.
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