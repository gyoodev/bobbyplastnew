"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import anime from "@/lib/anime";
import { useLanguage } from "@/context/language-context";
import {
  Briefcase,
  Calculator,
  ShieldCheck,
  Star,
  Award,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import type { SiteSettings } from "@/lib/types";

const Hero = ({ settings }: { settings: SiteSettings | null }) => {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-background');
  const { language, t } = useLanguage();

  const rawTitle = language === 'BG' 
    ? settings?.hero_title_bg 
    : (language === 'NL'
        ? (settings?.hero_title_bg ? t(settings.hero_title_bg) : undefined)
        : (settings?.hero_title_en || (settings?.hero_title_bg ? t(settings.hero_title_bg) : undefined)));

  const rawSubtitle = language === 'BG' 
    ? settings?.hero_subtitle_bg 
    : (language === 'NL'
        ? (settings?.hero_subtitle_bg ? t(settings.hero_subtitle_bg) : undefined)
        : (settings?.hero_subtitle_en || (settings?.hero_subtitle_bg ? t(settings.hero_subtitle_bg) : undefined)));

  const contentRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      anime({
        targets: contentRef.current.children,
        opacity: [0, 1],
        translateY: [14, 0],
        delay: anime.stagger(120, { start: 100 }),
        duration: 600,
        easing: 'easeOutCubic',
      });
    }

    if (trustRef.current) {
      anime({
        targets: trustRef.current.children,
        opacity: [0, 1],
        translateY: [10, 0],
        delay: anime.stagger(80, { start: 500 }),
        duration: 500,
        easing: 'easeOutCubic',
      });
    }
  }, []);

  const trustPoints = [
    {
      icon: Star,
      title: t("4.9 / 5 Оценка"),
      desc: t("Над 300+ доволни клиенти"),
      badgeColor: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    },
    {
      icon: ShieldCheck,
      title: t("10 Год. Гаранция"),
      desc: t("Пълна сертификация и сигурност"),
      badgeColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    },
    {
      icon: Award,
      title: t("Немско Качество"),
      desc: "Schüco • Alumil • Rehau",
      badgeColor: "text-sky-400 bg-sky-400/10 border-sky-400/20",
    },
    {
      icon: CheckCircle2,
      title: t("Безплатен Оглед"),
      desc: t("И прецизна оферта до 24ч"),
      badgeColor: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    },
  ];

  return (
    <section className="relative min-h-[90vh] lg:min-h-[92vh] flex flex-col justify-between pt-24 sm:pt-32 pb-12 overflow-hidden bg-background">
      {/* Background Media & Cinematic Gradient */}
      <div className="absolute inset-0 z-0">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover object-center scale-105"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/75 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/25 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 relative z-10 my-auto">
        <div
          ref={contentRef}
          className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8"
        >
          {/* Eyebrow Pill Beacon */}
          <div className="inline-flex items-center justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-semibold shadow-xl">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
              </span>
              <span>
                {t('Лидер в PVC & Алуминиева Дограма от 1999 г.')}
              </span>
              <Sparkles className="h-3.5 w-3.5 text-sky-300" />
            </div>
          </div>

          {/* Master Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] text-white">
            {rawTitle ? (
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white/95 to-sky-200">
                {rawTitle}
              </span>
            ) : (
              <span>
                {t('Съвършенство в')}{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-blue-400 to-primary">
                  {t('всеки детайл')}
                </span>{" "}
                {t('на Вашия дом')}
              </span>
            )}
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed font-normal">
            {rawSubtitle || t('Производство и прецизен монтаж на енергийно-ефективни прозорци, врати, плъзгащи системи и фасади с най-висок клас немски профили.')}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-4">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto h-12 sm:h-14 px-8 rounded-full font-bold text-sm sm:text-base shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02] transition-all bg-gradient-to-r from-primary via-blue-600 to-sky-500 text-white gap-2"
            >
              <Link href="/calculator">
                <Calculator className="h-5 w-5" />
                <span>{t('Изчисли цена онлайн')}</span>
                <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto h-12 sm:h-14 px-8 rounded-full font-bold text-sm sm:text-base text-white border-white/25 bg-white/10 backdrop-blur-md hover:bg-white/20 hover:text-white hover:border-white/40 transition-all gap-2"
            >
              <Link href="/projects">
                <Briefcase className="h-5 w-5 text-sky-400" />
                <span>{t('Реализирани проекти')}</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Floating Trust Metrics Bar */}
      <div className="container mx-auto px-4 relative z-10 pt-12 sm:pt-16">
        <div ref={trustRef} className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {trustPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <div
                key={index}
                className="p-3.5 sm:p-4 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-lg flex items-center gap-3 hover:border-white/20 transition-all"
              >
                <div className={`p-2.5 rounded-xl border shrink-0 ${point.badgeColor}`}>
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div className="overflow-hidden">
                  <div className="text-xs sm:text-sm font-bold text-white truncate">
                    {point.title}
                  </div>
                  <div className="text-[11px] text-gray-300 truncate mt-0.5">
                    {point.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Hero;
