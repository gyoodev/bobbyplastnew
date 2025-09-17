import type { LucideIcon } from "lucide-react";
import type { ComponentType } from "react";

export type Language = 'EN' | 'BG';

export type TranslatedString = {
  [key in Language]: string;
}

export type NavLink = {
  title: TranslatedString;
  href: string;
  icon?: ComponentType<{ className?: string }>;
  submenu?: NavLink[];
  separator?: boolean;
};

export type Product = {
  id: string;
  title: TranslatedString;
  image: string;
  imageHint: string;
};

export type Project = {
  id: string;
  imageId: string;
  title: TranslatedString;
  description: TranslatedString;
  gallery: string[];
  hint: string;
  technologies: string[];
}

export type Testimonial = {
  id:string;
  name: string;
  company: string;
  quote: TranslatedString;
};

export type BlogPost = {
  id: string;
  title: string;
  content: string;
  image: string;
  imageHint: string;
  date: string;
  preview: TranslatedString;
  translatedTitle: TranslatedString;
};

export type ContactFormData = {
  name: string;
  phone: string;
  email: string;
  message: string;
  language: string;
};

    