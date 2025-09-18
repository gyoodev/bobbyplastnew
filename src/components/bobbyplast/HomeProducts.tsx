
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
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Product } from "@/lib/types";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs } from "firebase/firestore";

gsap.registerPlugin(ScrollTrigger);

const HomeProducts = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { language } = useLanguage();
  const t = translations[language].products;
  const servicesT = translations[language].services;
  const container = useRef(null);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(firestore, "products"));
        const productsData = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        })) as Product[];
        setProducts(productsData);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []);

  useGSAP(() => {
    gsap.fromTo(".products-title", { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".products-title", start: "top 80%" } });
    if (products.length > 0) {
      gsap.fromTo(".product-card", { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, stagger: 0.1, duration: 0.5, ease: "power3.out",
        scrollTrigger: {
          trigger: ".products-grid",
          start: "top 80%"
        }
      });
    }
  }, { scope: container, dependencies: [products] });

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
            const isSelected = selectedId === product.id;

            return (
              <motion.div
                key={product.id}
                className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer product-card"
                onMouseEnter={() => setSelectedId(product.id)}
                onMouseLeave={() => setSelectedId(null)}
              >
                <Card className="overflow-hidden border-none">
                  <div className="relative h-80">
                    {product.image_url && (
                      <Image
                        src={product.image_url}
                        alt={product[language === 'BG' ? 'title_bg' : 'title_en']}
                        fill
                        className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                        data-ai-hint={product.image_hint}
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
                            {product[language === 'BG' ? 'title_bg' : 'title_en']}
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
                             {product[language === 'BG' ? 'title_bg' : 'title_en']}
                          </h3>
                          <Button asChild variant="secondary" size="sm">
                            <Link href={`/products/${product.id}`}>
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
