"use client";

import { Mail, MapPin, Phone, Clock, ArrowRight, MessageSquare, ExternalLink } from "lucide-react";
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
  const phone = settings?.contactPhone || footerT.phone;
  const email = settings?.contactEmail || footerT.email;
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  const contactCards = [
    {
      icon: Phone,
      label: language === 'BG' ? "Телефон за контакт" : "Direct Phone",
      text: phone,
      href: `tel:${phone.replace(/\s/g, '')}`,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
    },
    {
      icon: Mail,
      label: language === 'BG' ? "Имейл адрес" : "Email Inquiry",
      text: email,
      href: `mailto:${email}`,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
    },
    {
      icon: MapPin,
      label: language === 'BG' ? "Офис и шоурум" : "Office & Showroom",
      text: address,
      href: googleMapsUrl,
      isExternal: true,
      color: "text-sky-500",
      bg: "bg-sky-500/10",
      border: "border-sky-500/20",
    },
    {
      icon: Clock,
      label: language === 'BG' ? "Работно време" : "Working Hours",
      text: language === 'BG' ? "Понеделник – Петък: 08:30 – 18:00 ч." : "Mon – Fri: 08:30 – 18:00",
      color: "text-amber-500",
      bg: "bg-amber-500/10",
      border: "border-amber-500/20",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 24, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <motion.section
      id="contact"
      className="py-20 md:py-32 bg-card relative overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={containerVariants}
    >
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div className="text-center max-w-3xl mx-auto mb-16 space-y-4" variants={itemVariants}>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
            <MessageSquare className="h-3.5 w-3.5" />
            <span>{language === 'BG' ? 'Свържете се с нас' : 'Contact Us'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            {t.title}
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {t.getInTouchText}
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct Info Cards */}
          <motion.div className="lg:col-span-5 space-y-4" variants={containerVariants}>
            <div className="p-6 rounded-3xl border border-border/80 bg-muted/20 space-y-2 mb-6">
              <h3 className="text-xl font-bold text-foreground">{t.getInTouchTitle}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {language === 'BG'
                  ? 'Свържете се с нашите експерти за безплатна професионална консултация, точни измервания или персонализирана ценова оферта.'
                  : 'Get in touch with our specialists for a free on-site survey, custom measurements or personalized project quotation.'}
              </p>
            </div>

            {contactCards.map((card, idx) => {
              const Icon = card.icon;
              const content = (
                <div className="p-4 sm:p-5 rounded-2xl border border-border/70 bg-card hover:border-primary/40 hover:shadow-md transition-all duration-300 flex items-center gap-4 group">
                  <div className={`p-3.5 rounded-2xl ${card.bg} ${card.color} border ${card.border} shrink-0 group-hover:scale-110 transition-transform`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="overflow-hidden flex-1">
                    <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                      {card.label}
                    </div>
                    <div className="text-sm font-bold text-foreground mt-0.5 truncate group-hover:text-primary transition-colors flex items-center gap-1.5">
                      <span className="truncate">{card.text}</span>
                      {card.isExternal && <ExternalLink className="h-3 w-3 shrink-0 text-muted-foreground opacity-70" />}
                    </div>
                  </div>
                </div>
              );

              return card.href ? (
                <motion.div key={idx} variants={itemVariants}>
                  <Link
                    href={card.href}
                    target={card.isExternal ? "_blank" : undefined}
                    rel={card.isExternal ? "noopener noreferrer" : undefined}
                    className="block"
                  >
                    {content}
                  </Link>
                </motion.div>
              ) : (
                <motion.div key={idx} variants={itemVariants}>
                  {content}
                </motion.div>
              );
            })}
          </motion.div>

          {/* Right Column: Modern Contact Form Card */}
          <motion.div
            className="lg:col-span-7 p-6 sm:p-10 rounded-3xl border border-border/80 bg-background/95 backdrop-blur-xl shadow-xl space-y-6"
            variants={itemVariants}
          >
            <div>
              <h3 className="text-2xl font-bold tracking-tight text-foreground">
                {t.formTitle}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                {language === 'BG'
                  ? 'Попълнете кратката форма и наш консултант ще се свърже с Вас в рамките на 24 часа.'
                  : 'Fill in the form and an advisor will contact you within 24 hours.'}
              </p>
            </div>

            <ContactForm />
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
