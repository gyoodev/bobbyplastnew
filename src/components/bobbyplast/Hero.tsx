"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');
  const container = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();
  const t = translations[language].hero;

  useGSAP(() => {
    if (!container.current) return;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      ".hero-title",
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.2 }
    )
    .fromTo(
      ".hero-subtitle",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8 },
      "-=0.6"
    )
    .fromTo(
      ".hero-button",
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.5 },
      "-=0.5"
    );
  }, { scope: container });

  return (
    <section className="relative h-[60vh] min-h-[500px] md:h-[70vh] lg:h-screen text-white" ref={container}>
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative h-full flex flex-col justify-center py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-4 hero-title">
              {t.title}
            </h1>
            <p className="text-lg md:text-xl mb-8 hero-subtitle">
              {t.subtitle}
            </p>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-8">
            <div className="text-center">
                <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-200 text-lg font-bold px-8 py-6 rounded-none hero-button group">
                    <Link href="#">
                    <span>{t.button}</span>
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                </Button>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
