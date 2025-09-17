"use client";

import { Award, Factory, Leaf, TestTube } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const WhyUs = () => {
  const { language } = useLanguage();
  const t = translations[language].whyUs;
  const container = useRef(null);

  const features = [
    { icon: TestTube, title: t.features.technology.title, description: t.features.technology.description },
    { icon: Award, title: t.features.quality.title, description: t.features.quality.description },
    { icon: Factory, title: t.features.range.title, description: t.features.range.description },
    { icon: Leaf, title: t.features.eco.title, description: t.features.eco.description },
  ];

  useGSAP(() => {
    gsap.fromTo(".whyus-title", { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".whyus-title", start: "top 80%" } });
    gsap.fromTo(".feature-card", { opacity: 0, y: 50 }, {
      opacity: 1, y: 0, stagger: 0.2, duration: 0.8, ease: "power3.out",
      scrollTrigger: {
        trigger: ".features-grid",
        start: "top 80%"
      }
    });
  }, { scope: container });

  return (
    <section className="py-16 md:py-24 bg-secondary" ref={container}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 whyus-title">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">{t.title}</h2>
          <div className="w-16 h-1.5 bg-accent mx-auto mb-6"></div>
          <p className="max-w-3xl mx-auto text-lg text-muted-foreground">
            {t.subtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 features-grid">
          {features.map((feature) => (
            <div key={feature.title} className="text-center p-6 bg-card rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 feature-card">
              <div className="flex justify-center mb-4">
                <div className="bg-primary text-primary-foreground p-4 rounded-full">
                  <feature.icon className="h-8 w-8" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
