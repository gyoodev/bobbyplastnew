import type { NavLink } from '@/lib/types';

export const navLinks: NavLink[] = [
  { title: { EN: 'HOME', BG: 'НАЧАЛО' }, href: '/' },
  { title: { EN: 'ABOUT US', BG: 'ЗА НАС' }, href: '#' },
  {
    title: { EN: 'PRODUCTS', BG: 'ПРОДУКТИ' },
    href: '#',
    submenu: [
      {
        title: { EN: 'Food Packaging', BG: 'Опаковки за храни' },
        href: '#',
        submenu: [
          { title: { EN: 'Containers', BG: 'Контейнери' }, href: '#' },
          { title: { EN: 'Films', BG: 'Фолиа' }, href: '#' },
          { title: { EN: 'Bottles', BG: 'Бутилки' }, href: '#' },
        ],
      },
      {
        title: { EN: 'Industrial', BG: 'Индустриални' },
        href: '#',
        submenu: [
          { title: { EN: 'Pipes & Fittings', BG: 'Тръби и фитинги' }, href: '#' },
          { title: { EN: 'Sheets', BG: 'Листове' }, href: '#' },
          { title: { EN: 'Components', BG: 'Компоненти' }, href: '#' },
        ],
      },
      { title: { EN: 'Automotive', BG: 'Автомобилни' }, href: '#' },
      { title: { EN: 'Medical', BG: 'Медицински' }, href: '#' },
    ],
  },
  { title: { EN: 'SUSTAINABILITY', BG: 'УСТОЙЧИВОСТ' }, href: '#' , separator: true},
  { title: { EN: 'BLOG', BG: 'БЛОГ' }, href: '#' },
  { title: { EN: 'CONTACT', BG: 'КОНТАКТИ' }, href: '#' },
];
