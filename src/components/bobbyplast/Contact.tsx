
"use client";

import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "./ContactForm";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import Link from "next/link";
import { motion } from "framer-motion";
import type { SiteSettings } from "@/lib/types";

const Contact = ({ settings }: { settings: SiteSettings | null }) => {
  const { language } = useLanguage();
  const t = translations[language].contact;

  const contactDetails = [
    { icon: MapPin, text: settings?.address || "ул. Вела Пеева 64, гр. Глоджево, обл. Русе", href: "#" },
    { icon: Phone, text: settings?.contactPhone || "087 697 3770", href: `tel:${settings?.contactPhone || "0876973770"}` },
    { icon: Mail, text: settings?.contactEmail || "bobby_plast2004@abv.bg", href: `mailto:${settings?.contactEmail || "bobby_plast2004@abv.bg"}` },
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
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  const formVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { duration: 0.8 } },
  };

  const detailsVariants = {
    hidden: { x: 50, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { duration: 0.8 } },
  };

  return (
    <motion.section 
      id="contact" 
      className="py-16 md:py-24 bg-card"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-12" variants={itemVariants}>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">{t.title}</h2>
          <div className="w-16 h-1.5 bg-accent mx-auto"></div>
        </motion.div>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <motion.div className="bg-secondary p-8 rounded-lg" variants={formVariants}>
            <h3 className="text-2xl font-bold text-primary mb-6">{t.formTitle}</h3>
            <ContactForm />
          </motion.div>
          <motion.div className="space-y-8" variants={detailsVariants}>
             <div>
                <h3 className="text-2xl font-bold text-primary mb-6">{t.getInTouchTitle}</h3>
                <p className="text-muted-foreground mb-6">{t.getInTouchText}</p>
             </div>
            <motion.div className="space-y-6" variants={containerVariants}>
              {contactDetails.map((detail) => (
                <motion.div key={detail.text} className="flex items-start gap-4" variants={itemVariants}>
                  <div className="bg-accent text-accent-foreground p-3 rounded-full mt-1">
                    <detail.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <Link href={detail.href} target="_blank">
                      <p className="text-lg font-semibold text-primary hover:underline">{detail.text}</p>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
