"use client";

import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { ServicesClient } from "./ServicesClient";
import { Wrench, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Services = () => {
  const { language } = useLanguage();
  const t = translations[language].services;

  return (
    <section className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Subtle ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[140px] pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-sky-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
            <Wrench className="h-3.5 w-3.5" />
            <span>{language === 'BG' ? 'Комплексни Услуги' : 'Complete Services'}</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground"
            dangerouslySetInnerHTML={{ __html: t.title }}
          />

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <ServicesClient />
      </div>
    </section>
  );
};

export default Services;
