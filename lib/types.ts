export interface NavItem {
  label: string;
  href: string;
}

export interface CtaLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  id?: string;
  name: string;
  duration?: string;
  durationMinutes?: number;
  price: number;
  description?: string;
  idealFor?: string;
}

export interface ServiceCategory {
  name?: string;
  category?: string;
  items: ServiceItem[];
}

export interface TeamProfile {
  name: string;
  role: string;
  bio?: string;
  specialties: string[];
  credentials?: string;
  availability?: string;
  favoriteService?: string;
  funFact?: string;
}

export interface Testimonial {
  name: string;
  service: string;
  rating: number;
  quote: string;
}

export interface MembershipTier {
  name: string;
  priceMonthly: number;
  description: string;
  features: string[];
  highlighted?: boolean;
}
