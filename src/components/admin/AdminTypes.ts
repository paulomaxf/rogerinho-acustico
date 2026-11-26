/** Admin System Types - Centralized type definitions */

// Site Configuration Types
export interface NextEventConfig {
  enabled: boolean;
  title: string;
  date: string;      // YYYY-MM-DD
  time: string;      // HH:MM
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
  backgroundImage: string;     // Foto de capa
  backgroundVideo?: string;    // Video de capa (opcional)
  ctaText: string;
  stats: StatBadge[];
  nextEvent?: NextEventConfig;
}

export interface StatBadge {
  id: string;
  value: string;
  label: string;
}

export interface AboutConfig {
  title: string;
  subtitle: string;
  bio: string;
  highlights: Highlight[];
  journey: JourneyItem[];
}

export interface Highlight {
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

export interface RepertoireConfig {
  title: string;
  subtitle: string;
  genres: Genre[];
}

export interface Genre {
  id: string;
  label: string;
  icon: string;
  color: string;
  bgColor: string;
  songs: string[];
}

export interface GalleryConfig {
  title: string;
  subtitle: string;
  videos: VideoItem[];
  photos: PhotoItem[];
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

export interface EventsConfig {
  title: string;
  subtitle: string;
  events: EventItem[];
}

export interface EventItem {
  id: string;
  date: string;      // YYYY-MM-DD
  time: string;      // HH:MM
  venue: string;
  city: string;
  type: string;
  genre: string;
  status: string;
  statusColor: string;
  featured: boolean;
  notes?: string;
}

export interface TestimonialsConfig {
  title: string;
  subtitle: string;
  testimonials: TestimonialItem[];
  stats: TestimonialStat[];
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

export interface TestimonialStat {
  id: string;
  value: string;
  label: string;
  icon: string;
}

export interface WhatsAppConfig {
  phoneNumber: string;
  defaultMessage: string;
  preFilledMessages: Record<string, string>;
}

export interface FooterConfig {
  brandName: string;
  description: string;
  email: string;
  address: string;
  socialLinks: SocialLink[];
  navigationLinks: Record<string, NavLink[]>;
  servicesLinks: NavLink[];
}

export interface SocialLink {
  id: string;
  name: string;
  href: string;
  icon: string; // SVG path or component name
}

export interface NavLink {
  id: string;
  label: string;
  href: string;
}

// Complete Site Data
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

// Admin Auth
export interface AdminUser {
  username: string;
  passwordHash: string; // In production, use proper hashing
}

// Default Admin Credentials (email: psmaximo0008@gmail.com, password: maxf@1575)
export const DEFAULT_ADMIN_USER: AdminUser = {
  username: 'psmaximo0008@gmail.com',
  // Simple hash for "maxf@1575" - in production use bcrypt
  passwordHash: 'maxf@1575',
};

export const STORAGE_KEYS = {
  SITE_DATA: 'rogerinho-site-data',
  ADMIN_SESSION: 'rogerinho-admin-session',
  ADMIN_USER: 'rogerinho-admin-user',
} as const;

// Session duration: 24 hours
export const SESSION_DURATION = 24 * 60 * 60 * 1000;