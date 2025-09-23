
"use client";

import { useEffect, useRef } from 'react';
import { useInView, animate, motion } from 'framer-motion';
import { Award, Briefcase, Smile, Layers } from 'lucide-react';
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import type { SiteSettings } from '@/lib/types';

function AnimatedCounter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView && ref.current) {
      const controls = animate(0, to, {
        duration: 2,
        onUpdate(value) {
          if(ref.current) {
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
    { id: 1, icon: Briefcase, value: statsData.experience, label: t.experience },
    { id: 2, icon: Smile, value: statsData.clients, label: t.clients },
    { id: 3, icon: Layers, value: statsData.production, label: t.production },
    { id: 4, icon: Award, value: statsData.awards, label: t.awards },
  ];

  return (
    <section className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              className="text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.5 }}
            >
              <div className="flex justify-center mb-4">
                  <div className="bg-primary text-primary-foreground p-4 rounded-full">
                    <stat.icon className="h-8 w-8" />
                  </div>
              </div>
              <p className="text-4xl md:text-5xl font-extrabold text-primary">
                <AnimatedCounter to={stat.value} suffix={stat.value > 200 ? '+' : ''} />
              </p>
              <p className="text-sm font-semibold text-muted-foreground mt-2 tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;

    