"use client";

import Link from "next/link";
import { Facebook, Instagram, Linkedin } from "lucide-react";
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
    { title: t.links.sustainability, href: "#" },
    { title: t.links.blog, href: "#" },
    { title: t.links.contact, href: "#" },
  ];

  const productLinks = [
    { title: t.productLinks.food, href: "#" },
    { title: t.productLinks.industrial, href: "#" },
    { title: t.productLinks.automotive, href: "#" },
    { title: t.productLinks.medical, href: "#" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div className="space-y-4">
            <Logo className="text-white"/>
            <p className="text-sm text-primary-foreground/70">
              {t.aboutText}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <Button asChild variant="ghost" size="icon" className="bg-white/10 hover:bg-white/20 text-white">
                <Link href="#" aria-label="Facebook"><Facebook size={20} /></Link>
              </Button>
               <Button asChild variant="ghost" size="icon" className="bg-white/10 hover:bg-white/20 text-white">
                <Link href="https://instagram.com/bobby_windows_production" target="_blank" aria-label="Instagram"><Instagram size={20} /></Link>
              </Button>
               <Button asChild variant="ghost" size="icon" className="bg-white/10 hover:bg-white/20 text-white">
                <Link href="#" aria-label="LinkedIn"><Linkedin size={20} /></Link>
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t.quickLinksTitle}</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.title}>
                  <Link href={link.href} className="text-sm text-primary-foreground/70 hover:text-white transition-colors">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t.productsTitle}</h3>
            <ul className="space-y-2">
              {productLinks.map((link) => (
                <li key={link.title}>
                  <Link href={link.href} className="text-sm text-primary-foreground/70 hover:text-white transition-colors">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact */}
          <div>
             <h3 className="text-lg font-semibold mb-4">{t.contactTitle}</h3>
             <div className="space-y-2 text-sm text-primary-foreground/70">
                <p>ул. Вела Пеева 64, гр. Глоджево, обл. Русе</p>
                <p>087 697 3770</p>
                <p>bobby_plast2004@abv.bg</p>
             </div>
          </div>

        </div>
      </div>
      <div className="bg-black/20 py-4">
        <div className="container mx-auto px-4 text-center text-xs text-primary-foreground/50">
          <p>&copy; {new Date().getFullYear()} BobbyPlast. {t.copyright}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
