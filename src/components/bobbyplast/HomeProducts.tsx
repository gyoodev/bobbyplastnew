"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, LayoutGrid, Package, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../ui/button";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import type { Product } from "@/lib/types";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs } from "firebase/firestore";
import { Badge } from "../ui/badge";

const HomeProducts = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { language } = useLanguage();
  const t = translations[language].products;
  const servicesT = translations[language].services;
  const container = useRef(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(firestore, "products"));
        const productsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        })) as Product[];
        setProducts(productsData);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  return (
    <motion.section
      className="py-20 md:py-32 bg-background relative overflow-hidden"
      ref={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={containerVariants}
    >
      <div className="container mx-auto px-4 relative z-10">
        <motion.div className="text-center max-w-3xl mx-auto mb-16 space-y-4" variants={itemVariants}>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
            <Package className="h-3.5 w-3.5" />
            <span>{language === 'BG' ? 'Продуктова Гама' : 'Product Portfolio'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            {t.title}
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {language === 'BG'
              ? 'Високотехнологични профилни системи, изработени по поръчка за максимална издръжливост и енергийна ефективност.'
              : 'High-tech architectural systems custom-crafted for long-lasting durability and superior thermal insulation.'}
          </p>
        </motion.div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-80 rounded-3xl bg-muted/60 animate-pulse border border-border/60" />
            ))}
          </div>
        ) : (
          <motion.div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" variants={containerVariants}>
            {products.map((product) => {
              const title = language === 'BG' ? product.title_bg : (product.title_en || product.title_bg);

              return (
                <motion.div
                  key={product.id}
                  className="group relative overflow-hidden rounded-3xl border border-border/80 bg-card shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer flex flex-col justify-end"
                  onMouseEnter={() => setSelectedId(product.id)}
                  onMouseLeave={() => setSelectedId(null)}
                  variants={itemVariants}
                >
                  <div className="relative h-80 sm:h-96 overflow-hidden">
                    {product.image_url ? (
                      <Image
                        src={product.image_url}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                        data-ai-hint={product.image_hint}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary/10 via-background to-muted flex items-center justify-center">
                        <Package className="h-12 w-12 text-primary/40" />
                      </div>
                    )}

                    {/* Gradient Dark Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent transition-opacity group-hover:from-black/90" />

                    {/* Content Panel at Bottom */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 z-10 text-white space-y-3">
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-sky-300 transition-colors">
                        {title}
                      </h3>

                      <Button
                        asChild
                        variant="secondary"
                        size="sm"
                        className="rounded-full bg-white/95 hover:bg-white text-foreground font-bold px-4 gap-1.5 shadow-md transition-all text-xs"
                      >
                        <Link href={`/products/${product.id}`}>
                          <span>{servicesT.readMore}</span>
                          <ArrowRight className="h-3.5 w-3.5 ml-1 text-primary" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </motion.section>
  );
};

export default HomeProducts;
