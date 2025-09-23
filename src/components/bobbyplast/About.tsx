
"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { motion } from "framer-motion";
import type { SiteSettings } from "@/lib/types";

const About = ({ settings }: { settings: SiteSettings | null }) => {
  const { language } = useLanguage();
  const t = translations[language].about;

  const p1 = language === 'BG' ? settings?.about_p1_bg : settings?.about_p1_en;
  const p2 = language === 'BG' ? settings?.about_p2_bg : settings?.about_p2_en;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 1, ease: "easeOut" } },
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <motion.section 
      className="py-16 md:py-24 bg-card"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div className="relative h-96 md:h-[600px] rounded-lg overflow-hidden" variants={imageVariants}>
              <Image
                src="https://i.postimg.cc/CKq3BFHh/Sch-co-PVC.jpg"
                alt="Schüco PVC profiles"
                fill
                className="object-cover"
                data-ai-hint="pvc window"
              />
          </motion.div>
          <motion.div variants={containerVariants}>
            <motion.h2 className="text-3xl md:text-4xl font-bold text-primary mb-4" variants={contentVariants}>{t.title}</motion.h2>
            <motion.div className="w-16 h-1.5 bg-accent mb-6" variants={contentVariants}></motion.div>
            <motion.p className="text-muted-foreground text-lg mb-4" variants={contentVariants}>
              {p1 || t.p1}
            </motion.p>
            <motion.p className="text-muted-foreground mb-8" variants={contentVariants}>
              {p2 || t.p2}
            </motion.p>
            <motion.div variants={contentVariants}>
                <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/about">{t.button}</Link>
                </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
