"use client";

import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "./ContactForm";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import Link from "next/link";

const Contact = () => {
  const { language } = useLanguage();
  const t = translations[language].contact;
  
  const contactDetails = [
    { icon: MapPin, text: "ул. Вела Пеева 64, гр. Глоджево, обл. Русе", href: "#" },
    { icon: Phone, text: "087 697 3770", href: "tel:0876973770" },
    { icon: Mail, text: "bobby_plast2004@abv.bg", href: "mailto:bobby_plast2004@abv.bg" },
    { icon: Instagram, text: "bobby_windows_production", href: "https://instagram.com/bobby_windows_production" },
  ];

  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">{t.title}</h2>
          <div className="w-16 h-1.5 bg-accent mx-auto"></div>
        </div>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="bg-secondary p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-primary mb-6">{t.formTitle}</h3>
            <ContactForm />
          </div>
          <div className="space-y-8">
             <div>
                <h3 className="text-2xl font-bold text-primary mb-6">{t.getInTouchTitle}</h3>
                <p className="text-muted-foreground mb-6">{t.getInTouchText}</p>
             </div>
            <div className="space-y-6">
              {contactDetails.map((detail) => (
                <div key={detail.text} className="flex items-start gap-4">
                  <div className="bg-accent text-accent-foreground p-3 rounded-full mt-1">
                    <detail.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <Link href={detail.href} target="_blank">
                      <p className="text-lg font-semibold text-primary hover:underline">{detail.text}</p>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
