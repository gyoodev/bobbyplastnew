
"use client";

import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "./ContactForm";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import type { SiteSettings } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

const Contact = ({ settings }: { settings: SiteSettings | null }) => {
  const { language } = useLanguage();
  const t = translations[language].contact;
  const container = useRef(null);

  const contactDetails = [
    { icon: MapPin, text: settings?.address || "ул. Вела Пеева 64, гр. Глоджево, обл. Русе", href: "#" },
    { icon: Phone, text: settings?.contactPhone || "087 697 3770", href: `tel:${settings?.contactPhone || "0876973770"}` },
    { icon: Mail, text: settings?.contactEmail || "bobby_plast2004@abv.bg", href: `mailto:${settings?.contactEmail || "bobby_plast2004@abv.bg"}` },
  ];

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    tl.fromTo(".contact-title", { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out" })
      .fromTo(".contact-form-container", { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: 1, ease: "power3.out" }, "-=0.5")
      .fromTo(".contact-details-container > *", { opacity: 0, x: 50 }, { opacity: 1, x: 0, stagger: 0.2, duration: 0.8, ease: "power3.out" }, "-=0.5");
  }, { scope: container, dependencies: [settings] });

  return (
    <section id="contact" className="py-16 md:py-24 bg-card" ref={container}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 contact-title">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">{t.title}</h2>
          <div className="w-16 h-1.5 bg-accent mx-auto"></div>
        </div>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="bg-secondary p-8 rounded-lg contact-form-container">
            <h3 className="text-2xl font-bold text-primary mb-6">{t.formTitle}</h3>
            <ContactForm />
          </div>
          <div className="space-y-8 contact-details-container">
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
