"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../ui/button";

const services = [
  {
    id: "windows",
    title: "Windows",
    subtitle: "PVC and Aluminum frames to order",
    image: "service-windows",
    imageHint: "modern house windows",
    href: "#",
  },
  {
    id: "sliding-systems",
    title: "Sliding Systems",
    subtitle: "Modern and efficient sliding solutions",
    image: "service-sliding-systems",
    imageHint: "sliding glass doors",
    href: "#",
  },
];

const Services = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Highest-Class <span className="text-accent">Solutions</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We provide a wide range of plastic solutions, tailored for different needs and applications.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service) => {
            const serviceImage = PlaceHolderImages.find(p => p.id === service.image);
            const isSelected = selectedId === service.id;
            return (
              <motion.div
                key={service.id}
                className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer"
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
                            Read More <ArrowRight className="ml-2 h-4 w-4" />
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
