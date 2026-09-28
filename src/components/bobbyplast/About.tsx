"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { motion } from "framer-motion";
import type { SiteSettings } from "@/lib/types";
import { CheckCircle2, ShieldCheck, Sparkles, ArrowRight, Building2, Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const About = ({ settings }: { settings: SiteSettings | null }) => {
  const { language } = useLanguage();
  const t = translations[language].about;

  const p1 = language === 'BG' ? settings?.about_p1_bg : settings?.about_p1_en;
  const p2 = language === 'BG' ? settings?.about_p2_bg : settings?.about_p2_en;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const benefits = [
    language === 'BG'
      ? "Енергийна ефективност Клас A++ — до 40% по-ниски разходи за отопление"
      : "Class A++ Energy Efficiency — up to 40% lower heating & cooling costs",
    language === 'BG'
      ? "Акустична изолация до 48 dB за абсолютна тишина и комфорт"
      : "Acoustic soundproofing up to 48 dB for pure tranquility",
    language === 'BG'
      ? "Собствена модерна производствена база и директен гаранционен сервиз"
      : "In-house manufacturing facility with direct certified warranty service",
  ];

  return (
    <motion.section
      className="py-20 md:py-32 bg-card relative overflow-hidden"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image with Overlapping Floating Badge */}
          <motion.div className="lg:col-span-6 relative" variants={imageVariants}>
            <div className="relative h-[380px] sm:h-[480px] md:h-[540px] rounded-3xl overflow-hidden shadow-2xl border border-border/80 group">
              <Image
                src="https://i.postimg.cc/CKq3BFHh/Sch-co-PVC.jpg"
                alt="BobbyPlast premium window production and installation"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                data-ai-hint="pvc window"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>

            {/* Overlapping Floating Badge */}
            <div className="absolute -bottom-6 -right-2 sm:bottom-8 sm:-right-6 p-4 sm:p-5 rounded-2xl bg-background/95 backdrop-blur-xl border border-border/80 shadow-2xl max-w-xs flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-black text-xl shrink-0 shadow-md">
                25+
              </div>
              <div>
                <div className="text-sm font-bold text-foreground">
                  {language === 'BG' ? 'Години Опит' : 'Years Experience'}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {language === 'BG' ? 'Немски стандарт и безкомпромисно качество' : 'German precision standard'}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Copy */}
          <motion.div className="lg:col-span-6 space-y-6" variants={containerVariants}>
            <motion.div variants={contentVariants}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-4">
                <Building2 className="h-3.5 w-3.5" />
                <span>{language === 'BG' ? 'За BobbyPlast' : 'About BobbyPlast'}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground leading-[1.15]">
                {t.title}
              </h2>
            </motion.div>

            <motion.p
              className="text-base sm:text-lg text-muted-foreground leading-relaxed font-normal"
              variants={contentVariants}
            >
              {p1 || t.p1}
            </motion.p>

            <motion.p
              className="text-sm sm:text-base text-muted-foreground leading-relaxed"
              variants={contentVariants}
            >
              {p2 || t.p2}
            </motion.p>

            {/* Benefits Checkmarks */}
            <motion.div className="space-y-3 pt-2" variants={contentVariants}>
              {benefits.map((benefit, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-foreground">{benefit}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Action */}
            <motion.div className="pt-4" variants={contentVariants}>
              <Button
                asChild
                size="lg"
                className="rounded-full px-7 font-bold shadow-md hover:shadow-lg transition-all gap-2"
              >
                <Link href="/about">
                  <span>{t.button}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
