
"use client";

import Link from "next/link";
import { Facebook, Instagram, Linkedin, Code } from "lucide-react";
import Logo from "./Logo";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";

const Footer = () => {
  const { language } = useLanguage();
  const t = translations[language].footer;

  const quickLinks = [
    { title: t.links.about, href: "#" },
    { title: t.links.products, href: "#" },
    { title: t.links.projects, href: "/projects" },
    { title: t.links.blog, href: "#" },
    { title: t.links.contact, href: "#" },
  ];

  const productLinks = [
    { title: { EN: 'PVC Profiles', BG: 'PVC Профили' }, href: '/products/pvc-profiles' },
    { title: { EN: 'Window Accessories', BG: 'Аксесоари за прозорци' }, href: '/products/window-accessories' },
    { title: { EN: 'Sliding Systems', BG: 'Плъзгащи системи' }, href: '/products/sliding-systems' },
    { title: { EN: 'Glass and Glazing', BG: 'Стъкло и остъкляване' }, href: '/products/glass-and-glazing' },
    { title: { EN: 'Shutters and Blinds', BG: 'Капаци и щори' }, href: '/products/shutters-and-blinds' },
    { title: { EN: 'Insect Screens', BG: 'Мрежи против насекоми' }, href: '/products/insect-screens' },
    { title: { EN: 'Aluminum Systems', BG: 'Алуминиеви системи' }, href: '/products/aluminum-systems' },
    { title: { EN: 'Garage Doors', BG: 'Гаражни врати' }, href: '/products/garage-doors' },
  ];
  
  const legalLinks = [
      { title: t.links.terms, href: "/terms" },
      { title: t.links.privacy, href: "/privacy" },
      { title: t.links.faq, href: "/faq" },
  ]

  return (
    <footer className="bg-secondary text-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground">
              {t.aboutText}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <Button asChild variant="ghost" size="icon" className="bg-background hover:bg-muted text-foreground">
                <Link href="#" aria-label="Facebook"><Facebook size={20} /></Link>
              </Button>
               <Button asChild variant="ghost" size="icon" className="bg-background hover:bg-muted text-foreground">
                <Link href="https://instagram.com/bobby_windows_production" target="_blank" aria-label="Instagram"><Instagram size={20} /></Link>
              </Button>
               <Button asChild variant="ghost" size="icon" className="bg-background hover:bg-muted text-foreground">
                <Link href="#" aria-label="LinkedIn"><Linkedin size={20} /></Link>
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-primary">{t.quickLinksTitle}</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.title}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.title}
                  </Link>
                </li>
              ))}
                {legalLinks.map((link) => (
                    <li key={link.title}>
                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                        {link.title}
                    </Link>
                    </li>
                ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-primary">{t.productsTitle}</h3>
            <ul className="space-y-2">
              {productLinks.map((link) => (
                <li key={link.title[language]}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.title[language]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact */}
          <div>
             <h3 className="text-lg font-semibold mb-4 text-primary">{t.contactTitle}</h3>
             <div className="space-y-2 text-sm text-muted-foreground">
                <p>ул. Вела Пеева 64, гр. Глоджево, обл. Русе</p>
                <p>087 697 3770</p>
                <p>bobby_plast2004@abv.bg</p>
             </div>
          </div>

        </div>
      </div>
      <div className="bg-background/80 py-4">
        <div className="container mx-auto px-4 text-center text-xs text-muted-foreground">
          <div className="flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-4">
            <p>&copy; {new Date().getFullYear()} BobbyPlast. {t.copyright}</p>
            <span className="hidden sm:inline">|</span>
            <div className="flex items-center gap-1.5">
                <Code size={14} />
                <Link href="https://gkdev.org" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                    Разработено от GKDEV
                </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
