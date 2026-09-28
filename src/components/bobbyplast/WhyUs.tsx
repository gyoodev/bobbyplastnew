"use client";

import { Award, Factory, Leaf, TestTube, ShieldCheck, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { useAnimeInView } from "@/lib/anime";

const WhyUs = () => {
  const { t } = useLanguage();

  const headerRef = useAnimeInView<HTMLDivElement>({ translateY: [12, 0], duration: 500 });
  const gridRef = useAnimeInView<HTMLDivElement>({ stagger: 80, translateY: [14, 0], duration: 500 });

  const features = [
    {
      icon: TestTube,
      title: t("Модерни Технологии"),
      description: t("Високо прецизно автоматизирано оборудване и лазерно кроене за безупречно сглобяване."),
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
    },
    {
      icon: Award,
      title: t("Сертифицирано Качество"),
      description: t("Работим единствено с водещи европейски профилни системи с доказана устойчивост и надеждност."),
      color: "text-amber-500",
      bg: "bg-amber-500/10",
      border: "border-amber-500/20",
    },
    {
      icon: Factory,
      title: t("Богат Избор"),
      description: t("PVC, алуминиеви, окачени фасади, зимни градини и дизайнерски плъзгащи системи по индивидуален размер."),
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
    },
    {
      icon: Leaf,
      title: t("Енергийна Ефективност"),
      description: t("Максимално запазване на топлината през зимата и комфорт през лятото, водещи до спестяване на разходи."),
      color: "text-teal-500",
      bg: "bg-teal-500/10",
      border: "border-teal-500/20",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-muted/20 relative overflow-hidden">
      {/* Background radial subtle ambient glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] pointer-events-none -translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10 max-w-6xl">
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="h-3.5 w-3.5 text-accent" />
            <span>{t('Нашите Предимства')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            {t("Защо да изберете Боби Пласт за вашия дом или бизнес?")}
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            {t("Съчетаваме десетилетия опит в производството с най-новите немски технологии за дограма и стъклопакети.")}
          </p>
        </div>

        <div ref={gridRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="anime-child p-8 rounded-3xl border border-border/80 bg-card/80 backdrop-blur-xs shadow-sm hover:shadow-xl hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className={`p-4 rounded-2xl w-fit ${feature.bg} ${feature.color} border ${feature.border} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="h-7 w-7" />
                </div>

                <h3 className="text-xl font-bold text-foreground mb-3 leading-snug">
                  {feature.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className="pt-6 border-t border-border/50 mt-6 flex items-center gap-1.5 text-xs font-semibold text-primary">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>{t('Гаранция за качество')}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
