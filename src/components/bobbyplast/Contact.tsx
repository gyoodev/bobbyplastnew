"use client";

import { Mail, MapPin, Phone, Clock, ArrowRight, MessageSquare, ExternalLink, ShieldCheck, Sparkles, CheckCircle2, Zap } from "lucide-react";
import { ContactForm } from "./ContactForm";
import { useLanguage } from "@/context/language-context";
import { useAnimeInView } from "@/lib/anime";
import type { SiteSettings } from "@/lib/types";

const Contact = ({ settings }: { settings: SiteSettings | null }) => {
  const { t } = useLanguage();

  const address = settings?.address || "гр. София, кв. Обеля 1, ул. 106, No 12";
  const phone = settings?.contactPhone || "+359 897 893 963";
  const email = settings?.contactEmail || "bobbyplast@gmail.com";
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  const headerRef = useAnimeInView<HTMLDivElement>({ translateY: [12, 0], duration: 500 });
  const leftColRef = useAnimeInView<HTMLDivElement>({ translateY: [14, 0], duration: 500, delay: 100 });
  const rightColRef = useAnimeInView<HTMLDivElement>({ translateY: [14, 0], duration: 500, delay: 150 });

  return (
    <section
      id="contact"
      className="py-20 md:py-32 bg-background relative overflow-hidden"
    >
      {/* Subtle ambient lighting - GPU accelerated without layout impact */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 max-w-6xl">
        {/* Section Header */}
        <div 
          ref={headerRef}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
            <MessageSquare className="h-3.5 w-3.5 text-accent" />
            <span>{t('Директна Връзка с Нас')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground">
            {t('Нека Обсъдим')}{" "}
            <span className="gradient-text">{t('Вашия Проект')}</span>
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {t('Свържете се с наш инженерен консултант за безплатен професионален оглед, прецизни размери или индивидуална ценова оферта.')}
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Direct Info Cards & Guarantees (5 Cols) */}
          <div 
            ref={leftColRef}
            className="lg:col-span-5 space-y-4"
          >
            {/* Phone Card with Instant Action */}
            <a
              href={`tel:${phone.replace(/\s/g, '')}`}
              className="p-5 rounded-3xl border border-primary/30 bg-gradient-to-br from-card via-card to-primary/5 hover:border-primary/60 hover:shadow-lg transition-all duration-300 flex items-center justify-between group block"
            >
              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-2xl bg-primary/10 text-primary border border-primary/20 shrink-0 group-hover:scale-105 transition-transform">
                  <Phone className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    {t("Телефон за връзка")}
                  </div>
                  <div className="text-base font-extrabold text-foreground group-hover:text-primary transition-colors mt-0.5">
                    {phone}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {t("Безплатна консултация")}
                  </div>
                </div>
              </div>
              <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground group-hover:translate-x-1 transition-all">
                <ArrowRight className="w-4 h-4" />
              </div>
            </a>

            {/* Email Card */}
            <a
              href={`mailto:${email}`}
              className="p-5 rounded-3xl border border-border/80 bg-card hover:border-primary/40 hover:shadow-md transition-all duration-300 flex items-center justify-between group block"
            >
              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-2xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 shrink-0 group-hover:scale-105 transition-transform">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                    {t("Имейл за запитвания")}
                  </div>
                  <div className="text-base font-bold text-foreground group-hover:text-primary transition-colors mt-0.5">
                    {email}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {t("Отговор до 2 работни часа")}
                  </div>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>

            {/* Address Card */}
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-3xl border border-border/80 bg-card hover:border-primary/40 hover:shadow-md transition-all duration-300 flex items-center justify-between group block"
            >
              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-2xl bg-sky-500/10 text-sky-500 border border-sky-500/20 shrink-0 group-hover:scale-105 transition-transform">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                    {t("Офис & Шоурум")}
                  </div>
                  <div className="text-sm font-bold text-foreground group-hover:text-primary transition-colors mt-0.5">
                    {address}
                  </div>
                  <div className="text-xs text-primary font-medium flex items-center gap-1 mt-0.5">
                    <span>{t("Отвори в Google Maps")}</span>
                  </div>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>

            {/* Working Hours Card */}
            <div className="p-5 rounded-3xl border border-border/80 bg-card/60 flex items-center gap-4">
              <div className="p-3.5 rounded-2xl bg-amber-500/10 text-amber-500 border border-amber-500/20 shrink-0">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                  {t("Работно време")}
                </div>
                <div className="text-sm font-bold text-foreground mt-0.5">
                  {t("Понеделник – Петък: 08:30 – 18:00 ч.")}
                </div>
                <div className="text-xs text-muted-foreground">
                  {t("Събота и неделя: с предварителна уговорка")}
                </div>
              </div>
            </div>

            {/* Reassurance Guarantee Badges */}
            <div className="p-5 rounded-3xl border border-border/60 bg-muted/30 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <Zap className="h-4 w-4 text-accent shrink-0" />
                <span>{t("Експресен отговор до 2 часа в работен ден")}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <CheckCircle2 className="h-4 w-4 text-accent shrink-0" />
                <span>{t("100% безплатен оглед и лазерно измерване на място")}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <ShieldCheck className="h-4 w-4 text-accent shrink-0" />
                <span>{t("10 години писмена гаранция за монтаж и профили")}</span>
              </div>
            </div>

          </div>

          {/* Right Column: Modern Contact Form Card (7 Cols) */}
          <div
            ref={rightColRef}
            className="lg:col-span-7 glass-panel-elevated p-6 sm:p-10 rounded-3xl border border-border/80 shadow-2xl relative overflow-hidden"
          >
            <div className="mb-6 space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5 text-accent" />
                <span>{isBG ? "Формуляр за Бързо Запитване" : "Direct Inquiry Form"}</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight text-foreground">
                {t.formTitle}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {isBG
                  ? 'Попълнете данните си и наш консултант ще се свърже с Вас за изготвяне на точна оферта.'
                  : 'Fill in your details and our technical team will contact you with a detailed estimate.'}
              </p>
            </div>

            <ContactForm />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
