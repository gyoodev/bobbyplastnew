"use client";

import { useEffect, useRef } from 'react';
import { useInView, animate, motion } from 'framer-motion';
import { Award, Briefcase, Smile, Layers } from 'lucide-react';
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import type { SiteSettings } from '@/lib/types';

function AnimatedCounter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (isInView && ref.current) {
      const controls = animate(0, to, {
        duration: 1.8,
        ease: [0.16, 1, 0.3, 1],
        onUpdate(value) {
          if (ref.current) {
            ref.current.textContent = Math.round(value).toLocaleString() + suffix;
          }
        },
      });
      return () => controls.stop();
    }
  }, [isInView, to, suffix]);

  return <span ref={ref}>0</span>;
}

const Stats = ({ settings }: { settings: SiteSettings | null }) => {
  const { language } = useLanguage();
  const t = translations[language].stats;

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
      label: t.experience,
      suffix: "+",
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
    },
    {
      id: 2,
      icon: Smile,
      value: statsData.clients,
      label: t.clients,
      suffix: "+",
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
    },
    {
      id: 3,
      icon: Layers,
      value: statsData.production,
      label: t.production,
      suffix: " m²",
      color: "text-sky-500",
      bg: "bg-sky-500/10",
      border: "border-sky-500/20",
    },
    {
      id: 4,
      icon: Award,
      value: statsData.awards,
      label: t.awards,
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
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              className="p-6 sm:p-8 rounded-3xl border border-border/80 bg-card/80 backdrop-blur-md shadow-sm hover:shadow-xl hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 text-center flex flex-col items-center justify-center group"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
              viewport={{ once: true, margin: "0px 0px -40px 0px" }}
            >
              <div className={`p-3.5 rounded-2xl ${stat.bg} ${stat.color} border ${stat.border} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>

              <div className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground">
                <AnimatedCounter to={stat.value} suffix={stat.suffix} />
              </div>

              <div className="text-xs sm:text-sm font-semibold text-muted-foreground mt-2 tracking-wide uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;