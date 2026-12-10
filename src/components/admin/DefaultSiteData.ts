import type { SiteData } from './AdminTypes';

export const DEFAULT_SITE_DATA: SiteData = {
  hero: {
    title: 'Rogerinho Acústico',
    subtitle: 'Mais de 30 anos transformando eventos em experiências inesquecíveis com MPB, Pop Rock, Samba, Reggae e Sertanejo.',
    location: 'Nova Fátima - Paraná',
    ctaText: 'Solicitar Orçamento',
    backgroundImage: '/rogerio-capa.png',
    backgroundVideo: '',
    stats: [
      { id: 'stat-1', value: '30+', label: 'Anos de Música', icon: '🎵' },
      { id: 'stat-2', value: '500+', label: 'Shows Realizados', icon: '🎤' },
      { id: 'stat-3', value: '5', label: 'Estilos Musicais', icon: '🎸' },
      { id: 'stat-4', value: '100%', label: 'Clientes Satisfeitos', icon: '⭐' },
    ],
    nextEvent: {
      enabled: true,
      title: 'Show de Fim de Ano',
      date: '2025-12-31',
      time: '22:00',
      venue: 'Casa de Shows',
      city: 'Nova Fátima - PR',
      type: 'Show Privado',
      ctaText: 'Reservar Ingresso',
      ctaHref: 'https://wa.me/5544999999999',
    },
  },
  about: {
    title: 'Rogerinho Acústico',
    subtitle: 'Músico, cantor e compositor com mais de 30 anos de estrada',
    bio: '<p>Rogerinho é um músico versátil que domina diversos estilos musicais, desde MPB e Pop Rock até Samba, Reggae e Sertanejo.</p><p>Com uma carreira sólida de mais de três décadas, já se apresentou nos mais variados palcos: casamentos, eventos corporativos, bares, festas privadas e grandes festivais.</p><p>Seu repertório eclético e a capacidade de ler o público tornam cada apresentação única e memorável.</p>',
    highlights: [
      { id: 'hl-1', icon: '🎤', title: 'Voz & Violão', description: 'Formato íntimo e acolhedor para eventos menores' },
      { id: 'hl-2', icon: '🎵', title: 'Repertório Vasto', description: 'Mais de 500 músicas nos principais estilos brasileiros' },
      { id: 'hl-3', icon: '🎪', title: 'Eventos Personalizados', description: 'Adaptação total ao perfil e gosto do cliente' },
      { id: 'hl-4', icon: '⭐', title: 'Experiência Comprovada', description: '30+ anos de palco e centenas de clientes satisfeitos' },
    ],
    journey: [
      { id: 'jr-1', year: '1994', title: 'Início da Carreira', description: 'Primeiras apresentações em bares e festas da região' },
      { id: 'jr-2', year: '2005', title: 'Consolidação', description: 'Tornei-me referência em eventos corporativos e casamentos' },
      { id: 'jr-3', year: '2015', title: 'Expansão de Repertório', description: 'Inclusão de novos estilos: Reggae, Pop Rock, Samba' },
      { id: 'jr-4', year: '2024', title: 'Rogerinho Acústico', description: 'Marca consolidada, agenda lotada e reconhecimento regional' },
    ],
  },
  repertoire: {
    title: 'Repertório Musical',
    subtitle: 'Uma seleção diversa dos maiores sucessos nacionais e internacionais',
    genres: [
      { id: 'mpb', label: 'MPB', icon: '🎵', color: 'from-amber-500 to-orange-500', bgColor: 'bg-amber-500/10 border-amber-500/20', songs: ['Garota de Ipanema', 'Chega de Saudade', 'Águas de Março', 'Wave', 'Desafinado'] },
      { id: 'pop', label: 'Pop Rock', icon: '🎸', color: 'from-purple-500 to-pink-500', bgColor: 'bg-purple-500/10 border-purple-500/20', songs: ['Wonderwall', 'Sweet Child O\' Mine', 'Bohemian Rhapsody', 'Hotel California', 'Stairway to Heaven'] },
      { id: 'samba', label: 'Samba', icon: '🥁', color: 'from-green-500 to-teal-500', bgColor: 'bg-green-500/10 border-green-500/20', songs: ['Trem das Onze', 'Não Deixe o Samba Morrer', 'O Show Tem Que Continuar', 'Vou Festejar', 'Aquarela do Brasil'] },
      { id: 'reggae', label: 'Reggae', icon: '🌿', color: 'from-emerald-500 to-green-600', bgColor: 'bg-emerald-500/10 border-emerald-500/20', songs: ['No Woman No Cry', 'Three Little Birds', 'Redemption Song', 'Is This Love', 'One Love'] },
      { id: 'sertanejo', label: 'Sertanejo', icon: '🤠', color: 'from-yellow-500 to-amber-600', bgColor: 'bg-yellow-500/10 border-yellow-500/20', songs: ['Evidências', 'Fio de Cabelo', 'Boate Azul', 'Chora Não Coração', 'É o Amor'] },
    ],
  },
  gallery: {
    title: 'Galeria de Fotos e Vídeos',
    subtitle: 'Momentos especiais registrados em eventos ao vivo',
    videos: [
      { id: 'vid-1', youtubeId: 'dQw4w9WgXcQ', title: 'Trecho de Show ao Vivo', thumbnail: '' },
    ],
    photos: [
      { id: 'ph-1', src: '/rogerio-capa.png', alt: 'Rogerinho no palco', caption: 'Show ao vivo em evento corporativo' },
      { id: 'ph-2', src: '/gallery-1.jpg', alt: 'Rogerinho cantando', caption: 'Apresentação intimista voz e violão' },
    ],
  },
  events: {
    title: 'Próximos Eventos',
    subtitle: 'Confira a agenda e garanta seu ingresso',
    events: [
      { id: 'evt-1', date: '2025-12-31', time: '22:00', venue: 'Casa de Shows', city: 'Nova Fátima - PR', type: 'Show Privado', genre: 'MPB / Pop Rock', status: 'Confirmado', statusColor: 'text-green-500 bg-green-500/10 border-green-500/20', featured: true, notes: 'Virada do ano especial' },
    ],
  },
  testimonials: {
    title: 'O que dizem os clientes',
    subtitle: 'Depoimentos reais de quem já viveu a experiência Rogerinho Acústico',
    testimonials: [
      { id: 'test-1', name: 'Maria Silva', role: 'Noiva', date: 'Dezembro 2024', avatar: '', rating: 5, text: 'O Rogerinho tornou nosso casamento inesquecível! A entrada com Evidências foi emocionante demais.', eventType: 'Casamento', highlight: 'Entrada dos noivos com Evidências' },
    ],
    stats: [
      { id: 'st-1', value: '4.9/5', label: 'Avaliação Média', icon: '⭐' },
      { id: 'st-2', value: '200+', label: 'Depoimentos', icon: '💬' },
      { id: 'st-3', value: '98%', label: 'Recomendam', icon: '👍' },
    ],
  },
  whatsapp: {
    phoneNumber: '5544999999999',
    defaultMessage: 'Olá, Rogerinho! Gostaria de saber mais sobre seu trabalho e disponibilidade para um evento.',
    preFilledMessages: {
      orcamento: 'Olá! Gostaria de solicitar um orçamento para [tipo de evento] em [data] na cidade de [cidade].',
      casamento: 'Olá, Rogerinho! Estou organizando meu casamento para [data] e adoraria ter sua música na cerimônia/festa.',
      corporativo: 'Olá! Represento a empresa [nome] e gostaríamos de contratar seu show para nosso evento corporativo.',
      aniversario: 'Oi, Rogerinho! Quero fazer uma surpresa de aniversário com música ao vivo. Como funciona?',
    },
  },
  footer: {
    brandName: 'Rogerinho Acústico',
    description: 'Músico profissional com mais de 30 anos de experiência, levando a melhor trilha sonora para seu evento.',
    email: 'contato@rogerinhoshow.com.br',
    address: 'Nova Fátima - PR',
    socialLinks: [
      { id: 'sl-1', name: 'Instagram', href: 'https://instagram.com/rogerinhoshow', icon: 'instagram' },
      { id: 'sl-2', name: 'YouTube', href: 'https://youtube.com/@rogerinhoshow', icon: 'youtube' },
      { id: 'sl-3', name: 'WhatsApp', href: 'https://wa.me/5544999999999', icon: 'whatsapp' },
    ],
    navigationLinks: {
      'Navegação': [
        { id: 'nl-1', label: 'Início', href: '#hero' },
        { id: 'nl-2', label: 'Sobre', href: '#about' },
        { id: 'nl-3', label: 'Repertório', href: '#repertoire' },
        { id: 'nl-4', label: 'Galeria', href: '#gallery' },
        { id: 'nl-5', label: 'Agenda', href: '#events' },
        { id: 'nl-6', label: 'Depoimentos', href: '#testimonials' },
        { id: 'nl-7', label: 'Contato', href: '#contact' },
      ],
    },
    servicesLinks: [
      { id: 'svc-1', label: 'Casamentos', href: '#' },
      { id: 'svc-2', label: 'Eventos Corporativos', href: '#' },
      { id: 'svc-3', label: 'Aniversários', href: '#' },
      { id: 'svc-4', label: 'Bares e Restaurantes', href: '#' },
      { id: 'svc-5', label: 'Formaturas', href: '#' },
    ],
  },
  updatedAt: new Date().toISOString(),
};