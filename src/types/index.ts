// Safari Types
export interface Safari {
  id: string;
  slug: string;
  title: string;
  description: string;
  shortDescription: string;
  nights: number;
  priceFrom: number;
  currency: string;
  destinations: string[];
  highlights: string[];
  included: string[];
  excluded: string[];
  featuredImage: string;
  gallery: string[];
  category: "expedition" | "signature" | "icon";
  featured: boolean;
}

// Experience Types
export interface Experience {
  id: string;
  slug: string;
  title: string;
  description: string;
  shortDescription: string;
  featuredImage: string;
  gallery: string[];
  category: string;
  destinations: string[];
  duration: string;
  highlights: string[];
}

// Destination Types
export interface Destination {
  id: string;
  slug: string;
  name: string;
  country: string;
  countrySlug: string;
  description: string;
  shortDescription: string;
  featuredImage: string;
  gallery: string[];
  camps: Camp[];
  highlights: string[];
  bestTimeToVisit: string;
  wildlife: string[];
}

// Camp Types
export interface Camp {
  id: string;
  slug: string;
  name: string;
  destination: string;
  description: string;
  shortDescription: string;
  featuredImage: string;
  gallery: string[];
  amenities: string[];
  roomTypes: RoomType[];
  experiences: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
}

// Room Type
export interface RoomType {
  id: string;
  name: string;
  description: string;
  maxOccupancy: number;
  amenities: string[];
  image: string;
}

// Navigation Types
export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  children?: NavigationChild[];
  featured?: FeaturedItem[];
  description?: string;
}

export interface NavigationChild {
  id: string;
  label: string;
  href: string;
  description?: string;
  image?: string;
}

export interface FeaturedItem {
  id: string;
  title: string;
  description: string;
  href: string;
  image: string;
}

// Lead Form Types
export interface LeadFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  destinations: string[];
  travelDates: {
    startDate: string;
    endDate: string;
    flexible: boolean;
  };
  travelers: {
    adults: number;
    children: number;
    childrenAges: number[];
  };
  budget: {
    min: number;
    max: number;
    currency: string;
  };
  interests: string[];
  specialRequests: string;
  howHeard: string;
  marketingConsent: boolean;
}

// Blog/Article Types
export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  author: Author;
  publishedAt: string;
  updatedAt: string;
  categories: string[];
  tags: string[];
  readingTime: number;
}

export interface Author {
  id: string;
  name: string;
  avatar: string;
  bio: string;
}

// Special Offer Types
export interface SpecialOffer {
  id: string;
  slug: string;
  title: string;
  description: string;
  shortDescription: string;
  discount: {
    type: "percentage" | "fixed" | "nights";
    value: number;
    description: string;
  };
  validFrom: string;
  validUntil: string;
  destinations: string[];
  camps: string[];
  terms: string[];
  featuredImage: string;
  featured: boolean;
}

// Testimonial Types
export interface Testimonial {
  id: string;
  name: string;
  location: string;
  content: string;
  rating: number;
  camp: string;
  date: string;
  avatar?: string;
}

// Instagram Post Types
export interface InstagramPost {
  id: string;
  imageUrl: string;
  caption: string;
  likes: number;
  permalink: string;
}

// Award Types
export interface Award {
  id: string;
  name: string;
  year: number;
  organization: string;
  image: string;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  meta?: {
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
  };
  error?: {
    message: string;
    code: string;
  };
}

// Form Field Types
export interface FormField {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea" | "select" | "checkbox" | "radio" | "date" | "number" | "slider";
  placeholder?: string;
  required?: boolean;
  options?: { value: string; label: string }[];
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
    message?: string;
  };
}
