import type { BlogPost } from '@/lib/types';

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of Sustainable Plastics',
    content:
      "Sustainability is no longer a buzzword; it's a necessity. In the plastics industry, the push for eco-friendly alternatives is stronger than ever. This post explores the latest innovations in bioplastics, recycled materials, and circular economy models that are reshaping the future. We delve into how companies are adopting these changes and what it means for consumers and the planet. From plant-based polymers to advanced chemical recycling, the landscape is evolving rapidly.",
    image: 'blog-2',
    imageHint: 'sustainable plastic',
    date: 'July 15, 2024',
    preview: {
      EN: "Discover the latest in sustainable plastics, from bioplastics to circular economy models. See how the industry is evolving for a greener planet.",
      BG: "Открийте най-новото в устойчивите пластмаси, от биопластмаси до модели на кръгова икономика. Вижте как индустрията се развива за по-зелена планета."
    },
    translatedTitle: {
      EN: 'The Future of Sustainable Plastics',
      BG: 'Бъдещето на устойчивите пластмаси'
    }
  },
  {
    id: '2',
    title: 'Innovations in Plastic Manufacturing Technology',
    content:
      'The manufacturing floor is getting a major upgrade. With the advent of Industry 4.0, plastic manufacturing is becoming smarter, faster, and more efficient. This article covers groundbreaking technologies like 3D printing with advanced polymers, AI-driven quality control systems, and robotic automation that are revolutionizing production lines. Discover how these innovations are leading to higher quality products, reduced waste, and greater design flexibility.',
    image: 'blog-1',
    imageHint: 'manufacturing machine',
    date: 'July 10, 2024',
    preview: {
      EN: "Explore how Industry 4.0, including 3D printing and AI, is revolutionizing plastic manufacturing for higher quality and efficiency.",
      BG: "Разгледайте как Индустрия 4.0, включително 3D печат и изкуствен интелект, революционизира производството на пластмаси за по-високо качество и ефективност."
    },
    translatedTitle: {
        EN: 'Innovations in Plastic Manufacturing Technology',
        BG: 'Иновации в технологиите за производство на пластмаси'
    }
  },
];
