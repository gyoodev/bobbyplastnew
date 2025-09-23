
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
  const footerT = translations[language].footer;

  const address = settings?.address || footerT.address;
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  const contactDetails = [
    { icon: MapPin, text: address, href: googleMapsUrl },
    { icon: Phone, text: settings?.contactPhone || footerT.phone, href: `tel:${(settings?.contactPhone || footerT.phone).replace(/\s/g, '')}` },
    { icon: Mail, text: settings?.contactEmail || footerT.email, href: `mailto:${settings?.contactEmail || footerT.email}` },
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
          <motion.div className="bg-secondary p-8 rounded-lg" variants={itemVariants}>
            <h3 className="text-2xl font-bold text-primary mb-6">{t.formTitle}</h3>
            <ContactForm />
          </motion.div>
          <motion.div className="space-y-8" variants={itemVariants}>
             <div>
                <h3 className="text-2xl font-bold text-primary mb-6">{t.getInTouchTitle}</h3>
                <p className="text-muted-foreground mb-6">{t.getInTouchText}</p>
             </div>
            <motion.div className="space-y-4" variants={containerVariants}>
              {contactDetails.map((detail) => (
                <motion.div key={detail.text} variants={itemVariants}>
                    <Link
                        href={detail.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 bg-secondary p-2 pr-4 rounded-full text-base font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition-colors group"
                    >
                         <div className="bg-accent text-accent-foreground p-3 rounded-full group-hover:bg-primary-foreground group-hover:text-primary transition-colors">
                            <detail.icon className="h-5 w-5" />
                        </div>
                        <span>{detail.text}</span>
                    </Link>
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
