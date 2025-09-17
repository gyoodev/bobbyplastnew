"use client";

import Image from "next/image";
import { Award, Factory, Leaf, TestTube } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";

const WhyUs = () => {
  const bgImage = PlaceHolderImages.find(p => p.id === 'why-us-background');
  const { language } = useLanguage();
  const t = translations[language].whyUs;

  const features = [
    { icon: TestTube, title: t.features.technology.title, description: t.features.technology.description },
    { icon: Award, title: t.features.quality.title, description: t.features.quality.description },
    { icon: Factory, title: t.features.range.title, description: t.features.range.description },
    { icon: Leaf, title: t.features.eco.title, description: t.features.eco.description },
  ];

  return (
    <section className="relative py-16 md:py-24 text-white">
      {bgImage && (
        <Image
          src={bgImage.imageUrl}
          alt={bgImage.description}
          fill
          className="object-cover"
          data-ai-hint={bgImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-primary/90 backdrop-blur-sm" />
      
      <div className="relative container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.title}</h2>
          <div className="w-16 h-1.5 bg-accent mx-auto mb-6"></div>
          <p className="max-w-3xl mx-auto text-lg text-primary-foreground/80">
            {t.subtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="text-center p-6 bg-white/10 rounded-lg hover:bg-white/20 transition-colors duration-300">
              <div className="flex justify-center mb-4">
                <div className="bg-accent text-accent-foreground p-4 rounded-full">
                  <feature.icon className="h-8 w-8" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-primary-foreground/80">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
