
import type { LucideIcon } from "lucide-react";
import type { ComponentType } from "react";

export type Language = 'BG' | 'EN' | 'NL';

export type TranslatedString = {
  BG: string;
  EN?: string;
  NL?: string;
};

export type NavLink = {
  title: TranslatedString;
  href: string;
  icon?: ComponentType<{ className?: string }>;
  submenu?: NavLink[];
  separator?: boolean;
};

export type Product = {
  id: string;
  title_en: string;
  title_bg: string;
  image_url: string;
  image_hint: string;
  content_en?: string;
  content_bg?: string;
};

export type Technology = {
    name: string;
}

export type Project = {
  id: string;
  slug: string;
  image_url: string; 
  title_en: string;
  title_bg: string;
  description_en: string;
  description_bg: string;
  gallery: string[];
  image_hint: string;
  technologies: string[];
  createdAt?: string; // ISO string
};

export type Testimonial = {
  id: string;
  name: string;
  company: string;
  quote_en: string;
  quote_bg: string;
  rating?: number;
  createdAt?: string; // ISO string
};

export type BlogPost = {
  id: string;
  slug: string;
  title_en: string;
  title_bg: string;
  content_en: string;
  content_bg: string;
  preview_en: string;
  preview_bg: string;
  image_url: string;
  image_hint: string;
  published_at: string; // ISO string
  view_count?: number;
  like_count?: number;
};

export type Service = {
    id: string;
    slug: string;
    title_en: string;
    title_bg: string;
    subtitle_en: string;
    subtitle_bg: string;
    image_url: string;
    image_hint: string;
    content_en?: string;
    content_bg?: string;
}

export type ContactFormData = {
  name: string;
  phone: string;
  email: string;
  message: string;
  language: string;
};

export type ContactSubmission = {
    id: string;
    createdAt: string; // ISO string
    name: string;
    phone: string;
    email: string;
    message: string;
    language: string;
}

export type OfferRequestFormData = {
    name: string;
    phone: string;
    email: string;
    message: string;
    service: string;
    language: string;
};

export type OfferSubmission = {
    id: string;
    createdAt: string;
    name: string;
    phone: string;
    email: string;
    message: string;
    service: string;
    language: string;
}

export type TestimonialSubmissionFormData = {
    name: string;
    email: string;
    rating: number;
    message: string;
}

export type TestimonialSubmission = {
    id: string;
    createdAt: string;
    name: string;
    email: string;
    rating: number;
    message: string;
}

export type SocialLink = {
    id: string;
    platform: string;
    url: string;
}

export type SiteSettings = {
    id: 'config';
    siteName: string;
    metaDescription: string;
    metaAuthor: string;
    contactEmail: string;
    contactPhone: string;
    address: string;
    socialLinks: SocialLink[];
    developmentMode: boolean;
    calculatorEnabled: boolean;
    systemMessageBanner: {
        enabled: boolean;
        message_en: string;
        message_bg: string;
    },
    stats: {
        experience: number;
        clients: number;
        production: number;
        awards: number;
    },
    hero_title_bg: string,
    hero_title_en: string,
    hero_subtitle_bg: string,
    hero_subtitle_en: string,
    about_p1_bg: string;
    about_p1_en: string;
    about_p2_bg: string;
    about_p2_en: string;
    about_page_title_en: string;
    about_page_title_bg: string;
    about_page_subtitle_en: string;
    about_page_subtitle_bg: string;
    about_page_p1_en: string;
    about_page_p1_bg: string;
    about_page_p2_en: string;
    about_page_p2_bg: string;
    about_page_gallery: string[];
}

export type UserRole = 'Admin' | 'Developer';

export type AdminUser = {
  uid: string;
  email?: string;
  role: UserRole | null;
  is_admin?: boolean;
  is_developer?: boolean;
  lastLogin?: string; // ISO string
}

export type CalculatorSettings = {
    id: 'config';
    basePricePerSqMeter: number;
    frameType: {
        pvc: number;
        aluminum: number;
    };
    windowTypeMultiplier: {
        single: number;
        double: number;
        triple: number;
        door: number;
    };
    profileSystem: {
        '5-chamber': number;
        '6-chamber': number;
        'sliding': number;
    };
    glazingType: {
        single: number;
        double: number;
        triple: number;
    };
    colorMultiplier: {
        white: number;
        colored: number;
    };
    extras: {
        insectScreen: number;
        blinds: number;
        windowsill: number;
        installation: number;
    };
};
