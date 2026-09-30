"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import { useAnimeInView } from "@/lib/anime";
import type { SiteSettings } from "@/lib/types";
import { CheckCircle2, Building2, ArrowRight } from "lucide-react";

const About = ({ settings }: { settings: SiteSettings | null }) => {
  const { language, t } = useLanguage();

  const p1 = language === 'BG' 
    ? settings?.about_p1_bg 
    : (language === 'NL' 
        ? (settings?.about_p1_bg ? t(settings.about_p1_bg) : undefined)
        : (settings?.about_p1_en || (settings?.about_p1_bg ? t(settings.about_p1_bg) : undefined)));

  const p2 = language === 'BG' 
    ? settings?.about_p2_bg 
    : (language === 'NL' 
        ? (settings?.about_p2_bg ? t(settings.about_p2_bg) : undefined)
        : (settings?.about_p2_en || (settings?.about_p2_bg ? t(settings.about_p2_bg) : undefined)));

  const leftRef = useAnimeInView<HTMLDivElement>({ translateY: [14, 0], duration: 500 });
  const rightRef = useAnimeInView<HTMLDivElement>({ translateY: [14, 0], duration: 500, delay: 100 });

  const benefits = [
    t("Енергийна ефективност Клас A++ — до 40% по-ниски разходи за отопление"),
    t("Акустична изолация до 48 dB за абсолютна тишина и комфорт"),
    t("Собствена модерна производствена база и директен гаранционен сервиз"),
  ];

  return (
    <section className="py-20 md:py-32 bg-card relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10 max-w-6xl">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with Overlapping Floating Badge */}
          <div ref={leftRef} className="lg:col-span-6 relative">
            <div className="relative h-[380px] sm:h-[480px] md:h-[540px] rounded-3xl overflow-hidden shadow-2xl border border-border/80 group bg-muted">
              <Image
                src="https://i.postimg.cc/CKq3BFHh/Sch-co-PVC.jpg"
                alt="BobbyPlast premium window production and installation"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                data-ai-hint="pvc window"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>

            {/* Overlapping Floating Badge */}
            <div className="absolute -bottom-6 -right-2 sm:bottom-8 sm:-right-6 p-4 sm:p-5 rounded-2xl bg-background/95 backdrop-blur-xl border border-border/80 shadow-2xl max-w-xs flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-black text-xl shrink-0 shadow-md">
                25+
              </div>
              <div>
                <div className="text-sm font-bold text-foreground">
                  {t('Години Опит')}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {t('Немски стандарт и безкомпромисно качество')}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Copy */}
          <div ref={rightRef} className="lg:col-span-6 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-4">
                <Building2 className="h-3.5 w-3.5 text-accent" />
                <span>{t('За BobbyPlast')}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground leading-[1.15]">
                {t("Инженеринг и Прецизност в Производството на Дограма")}
              </h2>
            </div>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed font-normal">
              {p1 || t("Повече от 25 години BobbyPlast е доверен партньор за хиляди домакинства и водещи строителни инвеститори в България. Специализирани сме в проектиране, фабрично производство и прецизен монтаж на висок клас PVC и алуминиеви системи.")}
            </p>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {p2 || t("Работим в пряко сътрудничество с лидерите в бранша — Schüco, Aluplast, Rehau и Profilink, гарантирайки ненадминати нива на топлоизолация, звукоизолация и дълговечност на всяка монтирана система.")}
            </p>

            {/* Benefits Checkmarks */}
            <div className="space-y-3 pt-2">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-foreground">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTA Action */}
            <div className="pt-4">
              <Button
                asChild
                size="lg"
                className="rounded-full px-7 font-bold shadow-md hover:shadow-lg transition-all gap-2"
              >
                <Link href="/about">
                  <span>{t("Научете повече за нас")}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
