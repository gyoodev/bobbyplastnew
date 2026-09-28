"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import {
  Briefcase,
  Calculator,
  ShieldCheck,
  Star,
  Award,
  ArrowRight,
  Sparkles,
  PhoneCall,
  CheckCircle2,
} from "lucide-react";
import type { SiteSettings } from "@/lib/types";

const Hero = ({ settings }: { settings: SiteSettings | null }) => {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-background');
  const { language } = useLanguage();
  const t = translations[language].hero;

  const title = language === 'BG' ? settings?.hero_title_bg : settings?.hero_title_en;
  const subtitle = language === 'BG' ? settings?.hero_subtitle_bg : settings?.hero_subtitle_en;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const trustPoints = [
    {
      icon: Star,
      title: language === 'BG' ? "4.9 / 5 Оценка" : "4.9 / 5 Rating",
      desc: language === 'BG' ? "Над 300+ доволни клиенти" : "Over 300+ happy clients",
      badgeColor: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    },
    {
      icon: ShieldCheck,
      title: language === 'BG' ? "10 Год. Гаранция" : "10 Years Warranty",
      desc: language === 'BG' ? "Пълна сертификация и сигурност" : "Fully certified systems",
      badgeColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    },
    {
      icon: Award,
      title: language === 'BG' ? "Немско Качество" : "German Precision",
      desc: language === 'BG' ? "Schüco • Alumil • Rehau" : "Certified components",
      badgeColor: "text-sky-400 bg-sky-400/10 border-sky-400/20",
    },
    {
      icon: CheckCircle2,
      title: language === 'BG' ? "Безплатен Оглед" : "Free On-Site Survey",
      desc: language === 'BG' ? "И прецизна оферта до 24ч" : "And custom quote in 24h",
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
            className="object-cover object-center scale-105 animate-in fade-in duration-1000"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/75 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/25 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 relative z-10 my-auto">
        <motion.div
          className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Eyebrow Pill Beacon */}
          <motion.div variants={itemVariants} className="inline-flex items-center justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-semibold shadow-xl">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
              </span>
              <span>
                {language === 'BG'
                  ? 'Лидер в PVC & Алуминиева Дограма от 1999 г.'
                  : 'Leading PVC & Aluminum Solutions Since 1999'}
              </span>
              <Sparkles className="h-3.5 w-3.5 text-sky-300" />
            </div>
          </motion.div>

          {/* Master Headline */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] text-white"
            variants={itemVariants}
          >
            {title ? (
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white/95 to-sky-200">
                {title}
              </span>
            ) : (
              <span>
                {language === 'BG' ? (
                  <>
                    Съвършенство в{" "}
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-blue-400 to-primary">
                      всеки детайл
                    </span>{" "}
                    на Вашия дом
                  </>
                ) : (
                  <>
                    Precision Crafted{" "}
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-blue-400 to-primary">
                      Architectural Windows
                    </span>{" "}
                    & Doors
                  </>
                )}
              </span>
            )}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-base sm:text-lg md:text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed font-normal"
            variants={itemVariants}
          >
            {subtitle || t.subtitle || (
              language === 'BG'
                ? 'Производство и прецизен монтаж на енергийно-ефективни прозорци, врати, плъзгащи системи и фасади с най-висок клас немски профили.'
                : 'Custom manufacturing and installation of energy-efficient windows, doors, sliding systems and facades with premium German profiles.'
            )}
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-4"
            variants={itemVariants}
          >
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto h-12 sm:h-14 px-8 rounded-full font-bold text-sm sm:text-base shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02] transition-all bg-gradient-to-r from-primary via-blue-600 to-sky-500 text-white gap-2"
            >
              <Link href="/calculator">
                <Calculator className="h-5 w-5" />
                <span>{language === 'BG' ? 'Изчисли цена онлайн' : 'Estimate Cost Online'}</span>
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
                <span>{language === 'BG' ? 'Реализирани проекти' : 'Our Projects'}</span>
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Trust Metrics Bar */}
      <div className="container mx-auto px-4 relative z-10 pt-12 sm:pt-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {trustPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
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
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Hero;
