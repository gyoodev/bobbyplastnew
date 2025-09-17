export type NavLink = {
  title: string;
  href: string;
  submenu?: NavLink[];
};

export type Product = {
  id: string;
  title: string;
  image: string;
  imageHint: string;
};

export type Testimonial = {
  id: string;
  name: string;
  company: string;
  quote: string;
};

export type BlogPost = {
  id: string;
  title: string;
  content: string;
  image: string;
  imageHint: string;
  date: string;
};

export type ContactFormData = {
  name: string;
  phone: string;
  email: string;
  message: string;
  language: string;
};
