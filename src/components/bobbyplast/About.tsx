
"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import type { SiteSettings } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

const About = ({ settings }: { settings: SiteSettings | null }) => {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-us-image');
  const { language } = useLanguage();
  const t = translations[language].about;
  const container = useRef(null);

  const p1 = language === 'BG' ? settings?.about_p1_bg : settings?.about_p1_en;
  const p2 = language === 'BG' ? settings?.about_p2_bg : settings?.about_p2_en;

  useGSAP(() => {
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: container.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none none"
        }
    });
    tl.fromTo(".about-image", { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: 1, ease: "power3.out" })
      .fromTo(".about-content > *", { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.2, duration: 0.8, ease: "power3.out" }, "-=0.5");
  }, { scope: container });

  return (
    <section className="py-16 md:py-24 bg-card" ref={container}>
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="relative h-96 md:h-[600px] rounded-lg overflow-hidden about-image">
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
          <div className="about-content">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">{t.title}</h2>
            <div className="w-16 h-1.5 bg-accent mb-6"></div>
            <p className="text-muted-foreground text-lg mb-4">
              {p1 || t.p1}
            </p>
            <p className="text-muted-foreground mb-8">
              {p2 || t.p2}
            </p>
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/about">{t.button}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
