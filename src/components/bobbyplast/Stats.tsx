"use client";

import { Award, Briefcase, Smile, Layers } from 'lucide-react';
import { useLanguage } from "@/context/language-context";
import { useAnimeInView, useAnimeCounter } from "@/lib/anime";
import type { SiteSettings } from '@/lib/types';

function CounterItem({ value, suffix }: { value: number; suffix?: string }) {
  const countRef = useAnimeCounter(value, 1800, suffix);
  return <span ref={countRef}>0</span>;
}

const Stats = ({ settings }: { settings: SiteSettings | null }) => {
  const { t } = useLanguage();

  const containerRef = useAnimeInView<HTMLDivElement>({
    stagger: 90,
    translateY: [14, 0],
    duration: 500,
  });

  const statsData = settings?.stats || {
    experience: 25,
    clients: 300,
    production: 5000,
    awards: 15,
  };

  const stats = [
    {
      id: 1,
      icon: Briefcase,
      value: statsData.experience,
      label: t("Години Опит"),
      suffix: "+",
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
    },
    {
      id: 2,
      icon: Smile,
      value: statsData.clients,
      label: t("Доволни Клиенти"),
      suffix: "+",
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
    },
    {
      id: 3,
      icon: Layers,
      value: statsData.production,
      label: t("Произведени кв.м"),
      suffix: " m²",
      color: "text-sky-500",
      bg: "bg-sky-500/10",
      border: "border-sky-500/20",
    },
    {
      id: 4,
      icon: Award,
      value: statsData.awards,
      label: t("Спечелени Награди"),
      suffix: "+",
      color: "text-amber-500",
      bg: "bg-amber-500/10",
      border: "border-amber-500/20",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-muted/30 relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(14,165,233,0.1),rgba(255,255,255,0))] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(14,165,233,0.15),rgba(0,0,0,0))] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 max-w-6xl">
        <div ref={containerRef} className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="anime-child p-6 sm:p-8 rounded-3xl border border-border/80 bg-card/80 backdrop-blur-md shadow-sm hover:shadow-xl hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 text-center flex flex-col items-center justify-center group"
            >
              <div className={`p-3.5 rounded-2xl ${stat.bg} ${stat.color} border ${stat.border} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>

              <div className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground">
                <CounterItem value={stat.value} suffix={stat.suffix} />
              </div>

              <div className="text-xs sm:text-sm font-semibold text-muted-foreground mt-2 tracking-wide uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;