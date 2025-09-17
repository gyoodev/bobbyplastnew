import type { NavLink } from '@/lib/types';
import { products } from './products';
import { Home, Rss, LayoutGrid, ShieldCheck, Wrench, Mail, type LucideIcon } from 'lucide-react';
import type { ComponentType } from 'react';

const productSubmenu: NavLink[] = products.map(product => ({
  title: product.title,
  href: `/products/${product.title.EN.toLowerCase().replace(/\s+/g, '-')}`
}));

export const navLinks: NavLink[] = [
  { title: { EN: 'Home', BG: 'Начало' }, href: '/', icon: Home },
  { title: { EN: 'Blog', BG: 'Блог' }, href: '#', icon: Rss },
  { title: { EN: 'Projects', BG: 'Проекти' }, href: '/projects', icon: LayoutGrid },
  { title: { EN: 'Why Us', BG: 'Защо нас' }, href: '#', icon: ShieldCheck },
  {
    title: { EN: 'Services', BG: 'Услуги' },
    href: '#',
    icon: Wrench,
    submenu: [
        { title: { EN: 'Windows', BG: 'Прозорци' }, href: '#' },
        { title: { EN: 'Sliding Systems', BG: 'Плъзгащи системи' }, href: '#' },
    ]
  },
  { title: { EN: 'Contact', BG: 'Контакти' }, href: '#', icon: Mail },
];
