"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight, Wrench } from "lucide-react";
import { Card } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../ui/button";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import type { Service } from "@/lib/types";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs } from "firebase/firestore";
import { Badge } from "../ui/badge";

export const ServicesClient = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { language } = useLanguage();
  const t = translations[language].services;
  const container = useRef(null);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const querySnapshot = await getDocs(collection(firestore, "services"));
        const servicesData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        })) as Service[];
        setServices(servicesData);
      } catch (error) {
        console.error("Error fetching services:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  if (loading) {
    return (
      <div className="grid md:grid-cols-2 gap-8">
        {[1, 2].map((i) => (
          <div key={i} className="h-96 rounded-3xl bg-muted/60 animate-pulse border border-border/60" />
        ))}
      </div>
    );
  }

  return (
    <motion.div
      className="grid md:grid-cols-2 gap-8"
      ref={container}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      {services.map((service, index) => {
        const isSelected = selectedId === service.id;
        const title = language === 'BG' ? service.title_bg : (service.title_en || service.title_bg);
        const subtitle = language === 'BG' ? service.subtitle_bg : (service.subtitle_en || service.subtitle_bg);

        return (
          <motion.div
            key={service.id}
            className="group relative overflow-hidden rounded-3xl border border-border/80 bg-card shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer"
            onClick={() => setSelectedId(isSelected ? null : service.id)}
            onMouseEnter={() => setSelectedId(service.id)}
            onMouseLeave={() => setSelectedId(null)}
            variants={itemVariants}
          >
            <div className="relative h-[420px] sm:h-[460px] overflow-hidden">
              {service.image_url ? (
                <Image
                  src={service.image_url}
                  alt={title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  data-ai-hint={service.image_hint}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-primary/20 via-background to-muted flex items-center justify-center">
                  <Wrench className="h-16 w-16 text-primary/40" />
                </div>
              )}

              {/* Gradient Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity group-hover:from-black/95" />

              {/* Top Service Number Index */}
              <div className="absolute top-6 left-6 z-10">
                <span className="px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white font-mono text-xs font-bold shadow-lg">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              {/* Content Panel at Bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 z-10 text-white space-y-3">
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight text-white group-hover:text-sky-300 transition-colors">
                  {title}
                </h3>

                <p className="text-sm text-gray-200 line-clamp-2 leading-relaxed">
                  {subtitle}
                </p>

                {/* Expanded Action Reveal */}
                <div className="pt-2 flex items-center justify-between">
                  <Button
                    asChild
                    variant="default"
                    size="sm"
                    className="rounded-full bg-white text-foreground hover:bg-gray-100 font-bold px-5 gap-2 shadow-lg transition-all"
                  >
                    <Link href={`/services/${service.id}`}>
                      <span>{t.readMore}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>

                  <span className="text-xs text-gray-300 hidden sm:inline-flex items-center gap-1 font-medium">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    {language === 'BG' ? 'Гарантирано качество' : 'Certified Quality'}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
};
