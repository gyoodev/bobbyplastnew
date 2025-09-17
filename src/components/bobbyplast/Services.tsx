"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../ui/button";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { language } = useLanguage();
  const t = translations[language].services;
  const container = useRef(null);

  const services = [
    {
      id: "windows",
      title: t.windows.title,
      subtitle: t.windows.subtitle,
      image: "service-windows",
      imageHint: "modern house windows",
      href: "#",
    },
    {
      id: "sliding-systems",
      title: t.slidingSystems.title,
      subtitle: t.slidingSystems.subtitle,
      image: "service-sliding-systems",
      imageHint: "sliding glass doors",
      href: "#",
    },
  ];

  useGSAP(() => {
    gsap.fromTo(".services-title", { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".services-title", start: "top 80%" } });
    gsap.fromTo(".service-card", { opacity: 0, y: 50 }, { opacity: 1, y: 0, stagger: 0.2, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".services-grid", start: "top 80%" } });
  }, { scope: container });

  return (
    <section className="py-16 md:py-24 bg-background" ref={container}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 services-title">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4"
            dangerouslySetInnerHTML={{ __html: t.title }}
           />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 services-grid">
          {services.map((service) => {
            const serviceImage = PlaceHolderImages.find(p => p.id === service.image);
            const isSelected = selectedId === service.id;
            return (
              <motion.div
                key={service.id}
                className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer service-card"
                onClick={() => setSelectedId(isSelected ? null : service.id)}
              >
                <Card className="overflow-hidden border-none">
                  <div className="relative h-96">
                    {serviceImage && (
                      <Image
                        src={serviceImage.imageUrl}
                        alt={service.title}
                        fill
                        className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                        data-ai-hint={serviceImage.imageHint}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                    
                    <AnimatePresence>
                      {!isSelected && (
                        <motion.div
                          className="absolute bottom-0 left-0 p-6 text-white"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 20 }}
                          transition={{ duration: 0.3 }}
                        >
                          <h3 className="text-3xl font-bold">
                            {service.title}
                          </h3>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 p-6 bg-black/60 text-white"
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
                      >
                         <h3 className="text-3xl font-bold mb-2">
                          {service.title}
                        </h3>
                        <p className="mb-4">{service.subtitle}</p>
                        <Button asChild variant="secondary">
                           <Link href={service.href}>
                            {t.readMore} <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </motion.div>
                    )}
                    </AnimatePresence>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
