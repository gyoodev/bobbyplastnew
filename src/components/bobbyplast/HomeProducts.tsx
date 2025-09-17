"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/data/products";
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

const HomeProducts = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { language } = useLanguage();
  const t = translations[language].products;
  const servicesT = translations[language].services;
  const container = useRef(null);

  useGSAP(() => {
    gsap.fromTo(".products-title", { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".products-title", start: "top 80%" } });
    gsap.fromTo(".product-card", { opacity: 0, y: 50 }, {
      opacity: 1, y: 0, stagger: 0.1, duration: 0.5, ease: "power3.out",
      scrollTrigger: {
        trigger: ".products-grid",
        start: "top 80%"
      }
    });
  }, { scope: container });

  return (
    <section className="py-16 md:py-24 bg-card" ref={container}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 products-title">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            {t.title}
          </h2>
          <div className="w-16 h-1.5 bg-accent mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 products-grid">
          {products.map((product) => {
            const productImage = PlaceHolderImages.find(
              (p) => p.id === product.image
            );
            const isSelected = selectedId === product.id;
            const slug = product.title.EN.toLowerCase().replace(/\s+/g, "-");

            return (
              <motion.div
                key={product.id}
                className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer product-card"
                onMouseEnter={() => setSelectedId(product.id)}
                onMouseLeave={() => setSelectedId(null)}
              >
                <Card className="overflow-hidden border-none">
                  <div className="relative h-80">
                    {productImage && (
                      <Image
                        src={productImage.imageUrl}
                        alt={product.title[language]}
                        fill
                        className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                        data-ai-hint={product.imageHint}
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
                          <h3 className="text-2xl font-bold">
                            {product.title[language]}
                          </h3>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <AnimatePresence>
                      {isSelected && (
                        <motion.div
                          className="absolute inset-0 p-6 bg-black/60 text-white flex flex-col justify-end"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{
                            duration: 0.3,
                            ease: "easeOut",
                          }}
                        >
                          <h3 className="text-2xl font-bold mb-2">
                            {product.title[language]}
                          </h3>
                          <Button asChild variant="secondary" size="sm">
                            <Link href={`/products/${slug}`}>
                              {servicesT.readMore}{" "}
                              <ArrowRight className="ml-2 h-4 w-4" />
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

export default HomeProducts;
