
"use client";

import Link from "next/link";
import { Facebook, Instagram, Linkedin, Code, Sun, Moon, Laptop, Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import type { SocialLink } from "@/lib/types";
import { useTheme } from "next-themes";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";

const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 1200 1227" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L114.011 38.3179H318.639L602.114 558.561L649.582 626.455L1099.11 1195.26H894.48L569.165 687.854V687.828Z" fill="currentColor"/>
    </svg>
)

const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M19.589 6.687a4.102 4.102 0 0 1-3.43-2.032c-.07-.123-.139-.248-.206-.374a.5.5 0 0 0-.898.448c.07.13.14.257.21.385a3.102 3.102 0 0 0 2.623 1.556c.163.01.326.016.488.02a.5.5 0 0 0 .5-.5v-1.5a.5.5 0 0 0-.294-.453Zm-3.43-2.032a4.102 4.102 0 0 1-3.43-2.032A.5.5 0 0 0 12.436 2a.5.5 0 0 0-.294.453v11.517a3.53 3.53 0 1 1-3.53-3.53a.5.5 0 0 0 .5-.5V8.953a.5.5 0 0 0-.854-.353a6.53 6.53 0 1 0 6.53 6.53V2.453a.5.5 0 0 0-.294-.453Z" fill="currentColor"/>
    </svg>
)

const socialIcons: { [key: string]: React.ComponentType<any> } = {
  Facebook: Facebook,
  Instagram: Instagram,
  TikTok: TikTokIcon,
  X: XIcon,
  LinkedIn: Linkedin
};

const ThemeSwitcher = () => {
    const { theme, setTheme } = useTheme();
    const mounted = useMounted();
    const { language } = useLanguage();
    const t = translations[language].footer.theme;
  
    if (!mounted) {
      return <div className="h-9 w-40 rounded-full bg-muted animate-pulse" />;
    }
  
    return (
        <div className="inline-flex h-9 items-center justify-center rounded-full bg-muted p-1 text-muted-foreground">
            <Button
                variant="ghost"
                size="sm"
                onClick={() => setTheme("light")}
                className={cn("rounded-full w-auto px-3 h-7 text-sm", theme === "light" && "bg-background text-foreground shadow-sm")}
            >
                <Sun className="mr-2 h-4 w-4" /> {t.light}
            </Button>
            <Button
                variant="ghost"
                size="sm"
                onClick={() => setTheme("dark")}
                className={cn("rounded-full w-auto px-3 h-7 text-sm", theme === "dark" && "bg-background text-foreground shadow-sm")}
            >
                <Moon className="mr-2 h-4 w-4" /> {t.dark}
            </Button>
            <Button
                variant="ghost"
                size="sm"
                onClick={() => setTheme("system")}
                className={cn("rounded-full w-auto px-3 h-7 text-sm", theme === "system" && "bg-background text-foreground shadow-sm")}
            >
                <Laptop className="mr-2 h-4 w-4" /> {t.system}
            </Button>
        </div>
    )
}

const Footer = ({ socialLinks = [] }: { socialLinks?: SocialLink[] }) => {
  const { language } = useLanguage();
  const t = translations[language].footer;

  const quickLinks = [
    { title: t.links.about, href: "/about" },
    { title: t.links.products, href: "#" },
    { title: t.links.projects, href: "/projects" },
    { title: t.links.blog, href: "/blog" },
    { title: t.links.contact, href: "/#contact" },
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
  
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(t.address)}`;

  return (
    <footer className="bg-secondary text-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div className="space-y-4 flex flex-col items-center text-center md:items-start md:text-left">
            <Logo />
            <p className="text-sm text-muted-foreground">
              {t.aboutText}
            </p>
            <div className="flex items-center gap-3 pt-2">
               {socialLinks.map(link => {
                  const Icon = socialIcons[link.platform];
                  if (!Icon) return null;
                  return (
                    <Button asChild key={link.id} variant="ghost" size="icon" className="bg-background hover:bg-muted text-foreground">
                      <Link href={link.url} target="_blank" aria-label={link.platform}>
                          <Icon className={link.platform.toLowerCase() === 'x' ? 'h-4 w-4' : 'h-5 w-5'} />
                      </Link>
                    </Button>
                  )
               })}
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
          
          {/* Contact & Theme */}
          <div>
             <h3 className="text-lg font-semibold mb-4 text-primary">{t.contactTitle}</h3>
             <div className="space-y-4 text-sm text-muted-foreground">
                <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-primary transition-colors">
                    <MapPin className="h-5 w-5 mt-0.5 shrink-0" />
                    <span>{t.address}</span>
                </a>
                <a href={`tel:${t.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 hover:text-primary transition-colors">
                    <Phone className="h-5 w-5" />
                    <span>{t.phone}</span>
                </a>
                <a href={`mailto:${t.email}`} className="flex items-center gap-3 hover:text-primary transition-colors">
                    <Mail className="h-5 w-5" />
                    <span>{t.email}</span>
                </a>
             </div>
             <div className="mt-6">
                <h3 className="text-lg font-semibold mb-4 text-primary">{t.themeTitle || 'Theme'}</h3>
                <ThemeSwitcher />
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
