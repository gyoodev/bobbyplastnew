"use client";

import { Award, Factory, Leaf, TestTube, ShieldCheck, Sparkles, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { motion } from "framer-motion";

const WhyUs = () => {
  const { language } = useLanguage();
  const t = translations[language].whyUs;

  const features = [
    {
      icon: TestTube,
      title: t.features.technology.title,
      description: t.features.technology.description,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
    },
    {
      icon: Award,
      title: t.features.quality.title,
      description: t.features.quality.description,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
      border: "border-amber-500/20",
    },
    {
      icon: Factory,
      title: t.features.range.title,
      description: t.features.range.description,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
    },
    {
      icon: Leaf,
      title: t.features.eco.title,
      description: t.features.eco.description,
      color: "text-teal-500",
      bg: "bg-teal-500/10",
      border: "border-teal-500/20",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 24, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.section
      className="py-20 md:py-32 bg-muted/20 relative overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={containerVariants}
    >
      {/* Background radial subtle ambient glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] pointer-events-none -translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div className="text-center max-w-3xl mx-auto mb-16 space-y-4" variants={itemVariants}>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{language === 'BG' ? 'Нашите Предимства' : 'Why Choose Us'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            {t.title}
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </motion.div>

        <motion.div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" variants={containerVariants}>
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              className="p-8 rounded-3xl border border-border/80 bg-card/80 backdrop-blur-xs shadow-sm hover:shadow-xl hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
              variants={itemVariants}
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
                <span>{language === 'BG' ? 'Гаранция за качество' : 'Certified standard'}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default WhyUs;
