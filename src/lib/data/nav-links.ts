import type { NavLink } from '@/lib/types';

export const navLinks: NavLink[] = [
  { title: 'HOME', href: '/' },
  { title: 'ABOUT US', href: '#' },
  {
    title: 'PRODUCTS',
    href: '#',
    submenu: [
      {
        title: 'Food Packaging',
        href: '#',
        submenu: [
          { title: 'Containers', href: '#' },
          { title: 'Films', href: '#' },
          { title: 'Bottles', href: '#' },
        ],
      },
      {
        title: 'Industrial',
        href: '#',
        submenu: [
          { title: 'Pipes & Fittings', href: '#' },
          { title: 'Sheets', href: '#' },
          { title: 'Components', href: '#' },
        ],
      },
      { title: 'Automotive', href: '#' },
      { title: 'Medical', href: '#' },
    ],
  },
  { title: 'SUSTAINABILITY', href: '#' },
  { title: 'BLOG', href: '#' },
  { title: 'CONTACT', href: '#' },
];
