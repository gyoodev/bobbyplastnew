
"use client";

import { Award, Factory, Leaf, TestTube } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { motion } from "framer-motion";

const WhyUs = () => {
  const { language } = useLanguage();
  const t = translations[language].whyUs;

  const features = [
    { icon: TestTube, title: t.features.technology.title, description: t.features.technology.description },
    { icon: Award, title: t.features.quality.title, description: t.features.quality.description },
    { icon: Factory, title: t.features.range.title, description: t.features.range.description },
    { icon: Leaf, title: t.features.eco.title, description: t.features.eco.description },
  ];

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
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.section 
      className="py-16 md:py-24 bg-secondary"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-12" variants={itemVariants}>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">{t.title}</h2>
          <div className="w-16 h-1.5 bg-accent mx-auto mb-6"></div>
          <p className="max-w-3xl mx-auto text-lg text-muted-foreground">
            {t.subtitle}
          </p>
        </motion.div>

        <motion.div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8" variants={containerVariants}>
          {features.map((feature) => (
            <motion.div key={feature.title} className="text-center p-6 bg-card rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300" variants={itemVariants}>
              <div className="flex justify-center mb-4">
                <div className="bg-primary text-primary-foreground p-4 rounded-full">
                  <feature.icon className="h-8 w-8" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default WhyUs;
