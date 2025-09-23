
"use client"

import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { ServicesClient } from "./ServicesClient";

const Services = () => {
  const { language } = useLanguage();
  const t = translations[language].services;

  return (
    <section className="py-16 md:py-24 bg-background pt-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 services-title">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4"
            dangerouslySetInnerHTML={{ __html: t.title }}
           />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>
        <ServicesClient />
      </div>
    </section>
  );
};

export default Services;
