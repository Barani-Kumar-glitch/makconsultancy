export interface FAQItem {
  question: string;
  answer: string;
}

export interface Technology {
  id: number;
  name: string;
  slug: string;
  category: "Frontend" | "Backend" | "Mobile" | "Databases" | "Cloud/DevOps" | "AI/ML" | "Security";
  logo_url?: string;
  description: string;
  website_url?: string;
  is_featured: boolean;
}

export interface ServiceBrief {
  id: number;
  name: string;
  slug: string;
  division_slug: string;
  division_name: string;
  short_description: string;
  pricing_model: string;
  is_featured: boolean;
}

export interface Division {
  id: number;
  name: string;
  slug: string;
  short_description: string;
  full_description: string;
  icon_name: string;
  hero_image_url?: string;
  faqs: FAQItem[];
  services: ServiceBrief[];
  order: number;
  meta_title?: string;
  meta_description?: string;
}

export interface Service {
  id: number;
  division: number;
  division_slug: string;
  division_name: string;
  name: string;
  slug: string;
  short_description: string;
  overview: string;
  features: string[];
  benefits: string[];
  technologies: Technology[];
  delivery_process: string[];
  pricing_model: string;
  faqs: FAQItem[];
  hero_image_url?: string;
  is_featured: boolean;
  meta_title?: string;
  meta_description?: string;
}

export interface PricingTier {
  name: string;
  price: string;
  highlights: string[];
}

export interface Product {
  id: number;
  division: number;
  division_slug: string;
  division_name: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  key_features: string[];
  screenshots: string[];
  demo_video_url?: string;
  pricing_tiers: PricingTier[];
  technologies: Technology[];
  faqs: FAQItem[];
  is_featured: boolean;
  meta_title?: string;
  meta_description?: string;
}

export interface Solution {
  id: number;
  name: string;
  slug: string;
  problem_statement: string;
  summary: string;
  overview: string;
  approach_steps: string[];
  benefits: string[];
  related_services: ServiceBrief[];
  related_products: Product[];
  icon_name: string;
  meta_title?: string;
  meta_description?: string;
}

export interface Industry {
  id: number;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  tailored_messaging: string;
  challenges: string[];
  relevant_services: ServiceBrief[];
  icon_name: string;
  hero_image_url?: string;
  faqs?: FAQItem[];
  meta_title?: string;
  meta_description?: string;
}

export interface Project {
  id: number;
  title: string;
  slug: string;
  client_name: string;
  division_name: string;
  division_slug: string;
  industry_name: string;
  industry_slug: string;
  technologies: Technology[];
  summary: string;
  challenge: string;
  solution: string;
  results: string;
  screenshots: string[];
  launch_date: string;
  status: "draft" | "published";
  is_featured: boolean;
  meta_title?: string;
  meta_description?: string;
}

export interface CaseStudy {
  id: number;
  title: string;
  slug: string;
  client_name: string;
  client_website?: string;
  industry_name: string;
  industry_slug: string;
  division_name: string;
  services_provided: string[];
  technologies: Technology[];
  client_overview: string;
  challenge: string;
  solution: string;
  results: string[];
  testimonial_quote?: string;
  testimonial_author?: string;
  hero_image_url?: string;
  screenshots: string[];
  launch_date: string;
  is_featured: boolean;
  meta_title?: string;
  meta_description?: string;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  category_name: string;
  category_slug: string;
  tags: { id: number; name: string; slug: string }[];
  author_name: string;
  author_role: string;
  excerpt: string;
  content_html: string;
  cover_image_url?: string;
  reading_time_minutes: number;
  status: string;
  published_at: string;
  is_featured: boolean;
  meta_title?: string;
  meta_description?: string;
}

export interface JobOpening {
  id: number;
  title: string;
  slug: string;
  department: string;
  location: string;
  employment_type: string;
  experience_level: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  is_open: boolean;
  created_at: string;
}

export interface Testimonial {
  id: number;
  client_name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  avatar_url?: string;
  is_featured: boolean;
}

export interface Partner {
  id: number;
  name: string;
  partner_type: "technology" | "reseller" | "alliance" | "academic";
  partner_type_display: string;
  logo_url?: string;
  website_url?: string;
  description: string;
}

export interface SiteSettings {
  company_name: string;
  tagline: string;
  founder_name: string;
  founder_credentials: string;
  founder_title: string;
  phone: string;
  email: string;
  whatsapp_number: string;
  office_address: string;
  google_maps_url?: string;
  google_maps_embed_url?: string;
  calendly_url?: string;
  social_links: Record<string, string>;
  default_meta_title: string;
  default_meta_description: string;
  ga4_measurement_id?: string;
  gtm_container_id?: string;
}
