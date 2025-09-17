"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";

const About = () => {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-us-image');
  const { language } = useLanguage();
  const t = translations[language].about;

  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="relative h-96 md:h-[600px] rounded-lg overflow-hidden">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                fill
                className="object-cover"
                data-ai-hint={aboutImage.imageHint}
              />
            )}
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">{t.title}</h2>
            <div className="w-16 h-1.5 bg-accent mb-6"></div>
            <p className="text-muted-foreground text-lg mb-4">
              {t.p1}
            </p>
            <p className="text-muted-foreground mb-8">
              {t.p2}
            </p>
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="#">{t.button}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
