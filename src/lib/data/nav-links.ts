import type { NavLink } from '@/lib/types';
import { products } from './products';

const productSubmenu: NavLink[] = products.map(product => ({
  title: product.title,
  href: `/products/${product.title.EN.toLowerCase().replace(/\s+/g, '-')}`
}));

export const navLinks: NavLink[] = [
  { title: { EN: 'HOME', BG: 'НАЧАЛО' }, href: '/' },
  { title: { EN: 'ABOUT US', BG: 'ЗА НАС' }, href: '#' },
  {
    title: { EN: 'PRODUCTS', BG: 'ПРОДУКТИ' },
    href: '#',
    submenu: [
      {
        title: { EN: 'All Products', BG: 'Всички продукти' },
        href: '#',
        submenu: productSubmenu
      }
    ]
  },
  { title: { EN: 'SUSTAINABILITY', BG: 'УСТОЙЧИВОСТ' }, href: '#' , separator: true},
  { title: { EN: 'BLOG', BG: 'БЛОГ' }, href: '#' },
  { title: { EN: 'CONTACT', BG: 'КОНТАКТИ' }, href: '#' },
];
