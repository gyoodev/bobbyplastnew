"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Facebook,
  Instagram,
  Linkedin,
  Code,
  Sun,
  Moon,
  Laptop,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  ShieldCheck,
  Clock,
  Sparkles,
} from "lucide-react";
import Logo from "./Logo";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import type { SocialLink, SiteSettings } from "@/lib/types";
import { useTheme } from "next-themes";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";
import { firestore } from "@/lib/firebase/client";
import { doc, getDoc } from "firebase/firestore";

const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 1200 1227" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path
      d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L114.011 38.3179H318.639L602.114 558.561L649.582 626.455L1099.11 1195.26H894.48L569.165 687.854V687.828Z"
      fill="currentColor"
    />
  </svg>
);

const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path
      d="M19.589 6.687a4.102 4.102 0 0 1-3.43-2.032c-.07-.123-.139-.248-.206-.374a.5.5 0 0 0-.898.448c.07.13.14.257.21.385a3.102 3.102 0 0 0 2.623 1.556c.163.01.326.016.488.02a.5.5 0 0 0 .5-.5v-1.5a.5.5 0 0 0-.294-.453Zm-3.43-2.032a4.102 4.102 0 0 1-3.43-2.032A.5.5 0 0 0 12.436 2a.5.5 0 0 0-.294.453v11.517a3.53 3.53 0 1 1-3.53-3.53a.5.5 0 0 0 .5-.5V8.953a.5.5 0 0 0-.854-.353a6.53 6.53 0 1 0 6.53 6.53V2.453a.5.5 0 0 0-.294-.453Z"
      fill="currentColor"
    />
  </svg>
);

const getSocialIcon = (platform: string) => {
  const p = (platform || '').trim().toLowerCase();
  if (p === 'facebook') return Facebook;
  if (p === 'instagram') return Instagram;
  if (p === 'tiktok') return TikTokIcon;
  if (p === 'x' || p === 'twitter') return XIcon;
  if (p === 'linkedin') return Linkedin;
  return null;
};

const formatSocialUrl = (url: string) => {
  const trimmed = (url || '').trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('//')) {
    return trimmed;
  }
  return `https://${trimmed}`;
};

// In-memory cache across client navigations
let cachedSiteSettings: SiteSettings | null = null;

export interface FooterProps {
  socialLinks?: SocialLink[];
  settings?: SiteSettings | null;
}

const ThemeSwitcher = () => {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();
  const { t: dt } = useLanguage();

  if (!mounted) {
    return <div className="h-9 w-40 rounded-full bg-muted/60 animate-pulse" />;
  }

  return (
    <div className="inline-flex h-9 items-center justify-center rounded-full bg-muted/50 p-1 text-muted-foreground border border-border/60">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setTheme("light")}
        className={cn(
          "rounded-full w-auto px-3 h-7 text-xs font-semibold",
          theme === "light" && "bg-background text-foreground shadow-xs"
        )}
      >
        <Sun className="mr-1.5 h-3.5 w-3.5 text-amber-500" /> {dt("Светла")}
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setTheme("dark")}
        className={cn(
          "rounded-full w-auto px-3 h-7 text-xs font-semibold",
          theme === "dark" && "bg-background text-foreground shadow-xs"
        )}
      >
        <Moon className="mr-1.5 h-3.5 w-3.5 text-sky-400" /> {dt("Тъмна")}
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setTheme("system")}
        className={cn(
          "rounded-full w-auto px-3 h-7 text-xs font-semibold",
          theme === "system" && "bg-background text-foreground shadow-xs"
        )}
      >
        <Laptop className="mr-1.5 h-3.5 w-3.5" /> {dt("Системна")}
      </Button>
    </div>
  );
};

const Footer = ({ socialLinks: propSocialLinks, settings: propSettings }: FooterProps = {}) => {
  const { t: dt } = useLanguage();
  const [settings, setSettings] = useState<SiteSettings | null>(propSettings || cachedSiteSettings);

  useEffect(() => {
    if (propSettings) {
      cachedSiteSettings = propSettings;
      setSettings(propSettings);
      return;
    }

    const fetchSettings = async () => {
      try {
        const settingsRef = doc(firestore, 'site_settings', 'config');
        const docSnap = await getDoc(settingsRef);
        if (docSnap.exists()) {
          const data = docSnap.data() as SiteSettings;
          cachedSiteSettings = data;
          setSettings(data);
        }
      } catch (error) {
        console.error("Failed to fetch settings for Footer:", error);
      }
    };

    fetchSettings();
  }, [propSettings]);

  const quickLinks = [
    { title: dt("За нас"), href: "/about" },
    { title: dt("Продукти"), href: "/#products" },
    { title: dt("Проекти"), href: "/projects" },
    { title: dt("Каталог 2026"), href: "/catalog" },
    { title: dt("Блог"), href: "/blog" },
    { title: dt("Контакти"), href: "/#contact" },
  ];

  const productLinks = [
    { title: dt("PVC Профили"), href: "/products" },
    { title: dt("Аксесоари за прозорци"), href: "/products" },
    { title: dt("Плъзгащи системи"), href: "/products" },
    { title: dt("Стъкло и остъкляване"), href: "/products" },
    { title: dt("Капаци и щори"), href: "/products" },
    { title: dt("Мрежи против насекоми"), href: "/products" },
    { title: dt("Алуминиеви системи"), href: "/products" },
  ];

  const legalLinks = [
    { title: dt("Условия за ползване"), href: "/terms" },
    { title: dt("Поверителност"), href: "/privacy" },
    { title: dt("Често задавани въпроси"), href: "/faq" },
  ];

  // Social links priority: 1) database settings, 2) passed props (if non-empty)
  const effectiveSocialLinks: SocialLink[] =
    (settings?.socialLinks && settings.socialLinks.length > 0)
      ? settings.socialLinks
      : ((propSocialLinks && propSocialLinks.length > 0)
        ? propSocialLinks
        : []);

  const activeSocialLinks = effectiveSocialLinks.filter(
    (link) => link && link.url && link.url.trim()
  );

  const address = (settings?.address || propSettings?.address || "").trim() || "гр. София, кв. Обеля 1, ул. 106, No 12";
  const phone = (settings?.contactPhone || propSettings?.contactPhone || "").trim() || "+359 897 893 963";
  const email = (settings?.contactEmail || propSettings?.contactEmail || "").trim() || "bobbyplast@gmail.com";
  const cleanPhone = phone.replace(/\s/g, '');
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <footer className="bg-muted/30 text-foreground border-t border-border/80 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Footer Links */}
      <div className="container mx-auto px-4 py-16 sm:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center">
              <Logo />
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              {dt("Водещ производител на висок клас PVC и алуминиева дограма. 25+ години немски стандарти за енергийна ефективност и архитектурна прецизност.")}
            </p>

            {/* Social Icons from Database */}
            {activeSocialLinks.length > 0 && (
              <div className="flex items-center gap-2 pt-2">
                {activeSocialLinks.map((link, idx) => {
                  const Icon = getSocialIcon(link.platform);
                  if (!Icon) return null;
                  const formattedUrl = formatSocialUrl(link.url);
                  return (
                    <Button
                      asChild
                      key={link.id || idx}
                      variant="ghost"
                      size="icon"
                      className="rounded-xl h-10 w-10 bg-card border border-border/60 hover:border-primary/40 hover:text-primary transition-all shadow-xs"
                    >
                      <a
                        href={formattedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.platform}
                      >
                        <Icon className={link.platform?.toLowerCase() === 'x' ? 'h-4 w-4' : 'h-4 w-4'} />
                      </a>
                    </Button>
                  );
                })}
              </div>
            )}

            <div className="pt-2">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 text-xs font-semibold border border-emerald-500/20">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>{dt("100% Сертифициран монтаж")}</span>
              </span>
            </div>
          </div>

          {/* Quick Links Col */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
              {dt("Бързи връзки")}
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 group"
                  >
                    <ArrowRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
                    <span>{link.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Catalog Products Col */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
              {dt("Продукти & Системи")}
            </h3>
            <ul className="space-y-2.5">
              {productLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 group"
                  >
                    <ArrowRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
                    <span>{link.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Theme Col */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
              {dt("Контакти")}
            </h3>
            <div className="space-y-3.5 text-sm text-muted-foreground">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 hover:text-primary transition-colors group"
              >
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                <span className="leading-snug">{dt(address)}</span>
              </a>

              <a
                href={`tel:${phone.replace(/\s/g, '')}`}
                className="flex items-center gap-3 hover:text-primary transition-colors"
              >
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <span className="font-semibold text-foreground">{phone}</span>
              </a>

              <a
                href={`mailto:${email}`}
                className="flex items-center gap-3 hover:text-primary transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <span>{email}</span>
              </a>
            </div>

            <div className="pt-4 border-t border-border/50 space-y-2">
              <span className="text-xs font-semibold text-muted-foreground block">
                {dt("Тема на сайта")}
              </span>
              <ThemeSwitcher />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sub-footer */}
      <div className="border-t border-border/60 bg-background/80 py-6">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} BobbyPlast. {dt("Всички права запазени.")}</p>

          <div className="flex items-center gap-4">
            {legalLinks.map((link, idx) => (
              <Link key={idx} href={link.href} className="hover:text-primary transition-colors">
                {link.title}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <Code size={14} className="text-primary" />
            <Link
              href="https://gkdev.org"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors font-medium"
            >
              {dt("Разработено от GKDEV")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
