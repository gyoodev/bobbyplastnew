
import type { BlogPost } from '@/lib/types';

// This data is now fetched from Firestore. This file can be kept for reference or removed.
export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title_en: 'The Future of Sustainable Plastics',
    title_bg: 'Бъдещето на устойчивите пластмаси',
    content_en:
      "Sustainability is no longer a buzzword; it's a necessity. In the plastics industry, the push for eco-friendly alternatives is stronger than ever. This post explores the latest innovations in bioplastics, recycled materials, and circular economy models that are reshaping the future. We delve into how companies are adopting these changes and what it means for consumers and the planet. From plant-based polymers to advanced chemical recycling, the landscape is evolving rapidly.",
    content_bg: "Устойчивостта вече не е просто модерна дума, а необходимост...",
    image_url: 'https://picsum.photos/seed/b2/600/400',
    image_hint: 'sustainable plastic',
    published_at: '2024-07-15T10:00:00Z',
    preview_en: "Discover the latest in sustainable plastics, from bioplastics to circular economy models. See how the industry is evolving for a greener planet.",
    preview_bg: "Открийте най-новото в устойчивите пластмаси, от биопластмаси до модели на кръгова икономика. Вижте как индустрията се развива за по-зелена планета."
  },
  {
    id: '2',
    title_en: 'Innovations in Plastic Manufacturing Technology',
    title_bg: 'Иновации в технологиите за производство на пластмаси',
    content_en:
      'The manufacturing floor is getting a major upgrade. With the advent of Industry 4.0, plastic manufacturing is becoming smarter, faster, and more efficient. This article covers groundbreaking technologies like 3D printing with advanced polymers, AI-driven quality control systems, and robotic automation that are revolutionizing production lines. Discover how these innovations are leading to higher quality products, reduced waste, and greater design flexibility.',
    content_bg: "Производственият цех получава голямо подобрение...",
    image_url: 'https://picsum.photos/seed/b1/600/400',
    image_hint: 'manufacturing machine',
    published_at: '2024-07-10T10:00:00Z',
    preview_en: "Explore how Industry 4.0, including 3D printing and AI, is revolutionizing plastic manufacturing for higher quality and efficiency.",
    preview_bg: "Разгледайте как Индустрия 4.0, включително 3D печат и изкуствен интелект, революционизира производството на пластмаси за по-високо качество и ефективност."
  },
];
