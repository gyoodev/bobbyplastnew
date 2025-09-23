

"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../ui/button";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import type { Service } from "@/lib/types";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs } from "firebase/firestore";


export const ServicesClient = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { language } = useLanguage();
  const t = translations[language].services;
  const container = useRef(null);
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const querySnapshot = await getDocs(collection(firestore, "services"));
        const servicesData = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        })) as Service[];
        setServices(servicesData);
      } catch (error) {
        console.error("Error fetching services:", error);
      }
    };
    fetchServices();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <motion.div 
      className="grid md:grid-cols-2 gap-8" 
      ref={container}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
        {services.map((service) => {
        const isSelected = selectedId === service.id;
        const title = language === 'BG' ? service.title_bg : service.title_en;
        const subtitle = language === 'BG' ? service.subtitle_bg : service.subtitle_en;
        return (
            <motion.div
              key={service.id}
              className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer service-card"
              onClick={() => setSelectedId(isSelected ? null : service.id)}
              variants={itemVariants}
            >
              <Card className="overflow-hidden border-none">
                  <div className="relative h-96">
                  <Image
                      src={service.image_url}
                      alt={title}
                      fill
                      className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                      data-ai-hint={service.image_hint}
                  />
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
                          {title}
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
                          {title}
                      </h3>
                      <p className="mb-4">{subtitle}</p>
                      <Button asChild variant="secondary">
                          <Link href={`/services/${service.id}`}>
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
    </motion.div>
  );
};
