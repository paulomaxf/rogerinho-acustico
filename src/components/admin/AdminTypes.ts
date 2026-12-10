// ============ TYPE DEFINITIONS FOR ADMIN DASHBOARD ============

export interface StatItem {
  id: string;
  value: string;
  label: string;
  icon?: string;
}

export interface NextEventConfig {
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

export interface HeroConfig {
  title: string;
  subtitle: string;
  location: string;
  ctaText: string;
  backgroundImage: string;
  backgroundVideo?: string;
  stats: StatItem[];
  nextEvent: NextEventConfig;
}

export interface HighlightItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface JourneyItem {
  id: string;
  year: string;
  title: string;
  description: string;
}

export interface AboutConfig {
  title: string;
  subtitle: string;
  bio: string;
  highlights: HighlightItem[];
  journey: JourneyItem[];
}

export interface GenreItem {
  id: string;
  label: string;
  icon: string;
  color: string;
  bgColor: string;
  songs: string[];
}

export interface RepertoireConfig {
  title: string;
  subtitle: string;
  genres: GenreItem[];
}

export interface VideoItem {
  id: string;
  youtubeId: string;
  title: string;
  thumbnail?: string;
}

export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

export interface GalleryConfig {
  title: string;
  subtitle: string;
  videos: VideoItem[];
  photos: PhotoItem[];
}

export interface EventItem {
  id: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  type: string;
  genre?: string;
  status?: string;
  statusColor?: string;
  featured?: boolean;
  notes?: string;
  title?: string;
  ctaText?: string;
  ctaHref?: string;
  image?: string;
}

export interface EventsConfig {
  title: string;
  subtitle: string;
  events: EventItem[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  date: string;
  avatar: string;
  rating: number;
  text: string;
  eventType: string;
  highlight: string;
}

export interface TestimonialsConfig {
  title: string;
  subtitle: string;
  testimonials: TestimonialItem[];
  stats: StatItem[];
}

export interface PreFilledMessage {
  [key: string]: string;
}

export interface WhatsAppConfig {
  phoneNumber: string;
  defaultMessage: string;
  preFilledMessages: PreFilledMessage;
}

export interface SocialLink {
  id: string;
  name: string;
  href: string;
  icon: string;
}

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface NavLinksConfig {
  [category: string]: NavLinkItem[];
}

export interface FooterConfig {
  brandName: string;
  description: string;
  email: string;
  address: string;
  socialLinks: SocialLink[];
  navigationLinks: NavLinksConfig;
  servicesLinks: { id: string; label: string; href: string }[];
}

export interface SiteData {
  hero: HeroConfig;
  about: AboutConfig;
  repertoire: RepertoireConfig;
  gallery: GalleryConfig;
  events: EventsConfig;
  testimonials: TestimonialsConfig;
  whatsapp: WhatsAppConfig;
  footer: FooterConfig;
  updatedAt: string;
}

export interface AdminUser {
  username: string;
  passwordHash: string;
}

export interface AdminSession {
  username: string;
  loginTime: number;
  expiresAt: number;
}

export const STORAGE_KEYS = {
  SITE_DATA: 'rogerinho-site-data',
  ADMIN_SESSION: 'rogerinho-admin-session',
  ADMIN_USER: 'rogerinho-admin-user',
} as const;

export const DEFAULT_ADMIN_USER: AdminUser = {
  username: 'psmaximo0008@gmail.com',
  passwordHash: 'maxf@1575',
};

export const SESSION_DURATION = 24 * 60 * 60 * 1000;