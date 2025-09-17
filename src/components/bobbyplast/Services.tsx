"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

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
            return (
              <Link href={service.href} key={service.id}>
                <motion.div
                  className="group relative overflow-hidden rounded-lg shadow-lg"
                  whileHover="hover"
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
                      
                      <div className="absolute bottom-0 left-0 p-6 text-white">
                        <h3 className="text-3xl font-bold">
                          {service.title}
                        </h3>
                      </div>

                      <motion.div
                        className="absolute bottom-0 left-0 right-0 p-6 bg-black/50 text-white"
                        initial={{ y: "100%" }}
                        variants={{
                          hover: { y: 0 }
                        }}
                        transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
                      >
                         <h3 className="text-3xl font-bold mb-2">
                          {service.title}
                        </h3>
                        <div className="flex justify-between items-center">
                            <p>{service.subtitle}</p>
                            <ArrowRight className="h-6 w-6" />
                        </div>
                      </motion.div>
                    </div>
                  </Card>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
