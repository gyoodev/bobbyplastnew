
"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { User, Briefcase } from "lucide-react";

const Hero = () => {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');
  const { language } = useLanguage();
  const t = translations[language].hero;
  const tLinks = translations[language].footer.links;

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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section className="relative h-screen min-h-[600px] md:min-h-[700px]">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/60" />
      <motion.div 
        className="relative h-full flex items-end justify-center text-center pb-24 md:pb-32"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-4 text-white"
              variants={itemVariants}
            >
              {t.title}
            </motion.h1>
            <motion.p 
              className="text-lg md:text-xl mb-8 text-white"
              variants={itemVariants}
            >
              {t.subtitle}
            </motion.p>
            <motion.div className="flex justify-center gap-4" variants={itemVariants}>
              <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-200">
                  <Link href="/about">
                    <User className="mr-2 h-4 w-4" />
                    <span>{tLinks.about}</span>
                  </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-white border-white/50 hover:bg-white/10 hover:text-white">
                  <Link href="/projects">
                    <Briefcase className="mr-2 h-4 w-4" />
                    <span>{tLinks.projects}</span>
                  </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
