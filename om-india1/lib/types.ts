export interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  image?: string;
  features?: string[];
  applications?: string[];
  isDynamic?: boolean;
  createdAt?: string;
}

export interface Testimonial {
  id: number;
  name: string;
  company: string;
  role: string;
  quote: string;
  rating: number;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
}

export interface ServiceItem {
  id: number;
  title: string;
  slug: string;
  icon: string;
  description: string;

  features: string[];
  applications: string[];

  // ✅ ADD THESE
  benefits?: string[];
  process?: {
  title: string;
  image: string;
  description: string;
}[];
  specifications?: string[];

  faqs?: {
    q: string;
    a: string;
  }[];
}

export interface Stat {
  label: string;
  value: string;
  suffix?: string;
}

export interface Client {
  name: string;
  industry: string;
}

export interface GalleryItem {
  id: number;
  src: string;
  alt: string;
  category: string;
  width: number;
  height: number;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

export interface NavLink {
  label: string;
  href: string;
}
