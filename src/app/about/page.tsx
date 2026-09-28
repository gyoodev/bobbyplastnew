"use client";

import { useEffect, useState } from 'react';
import Footer from '@/components/bobbyplast/Footer';
import { useLanguage } from '@/context/language-context';
import { translations } from '@/lib/data/translations';
import { firestore } from '@/lib/firebase/client';
import { doc, getDoc } from 'firebase/firestore';
import type { SiteSettings } from '@/lib/types';
import Image from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';
import { Dialog, DialogClose, DialogContent, DialogTrigger, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { X, Award, ShieldCheck, Factory, Sparkles, CheckCircle2, ArrowRight, Eye, PhoneCall, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function AboutPage() {
    const { language } = useLanguage();
    const isBG = language === 'BG';
    const [settings, setSettings] = useState<SiteSettings | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const t = translations[language].aboutPage;

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const settingsRef = doc(firestore, 'site_settings', 'config');
                const docSnap = await getDoc(settingsRef);
                if (docSnap.exists()) {
                    setSettings(docSnap.data() as SiteSettings);
                }
            } catch (error) {
                console.error("Failed to fetch site settings:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchSettings();
    }, []);

    const title = language === 'BG' ? settings?.about_page_title_bg : settings?.about_page_title_en;
    const subtitle = language === 'BG' ? settings?.about_page_subtitle_bg : settings?.about_page_subtitle_en;
    const p1 = language === 'BG' ? settings?.about_page_p1_bg : settings?.about_page_p1_en;
    const p2 = language === 'BG' ? settings?.about_page_p2_bg : settings?.about_page_p2_en;
    const gallery = settings?.about_page_gallery || [];

    const pillars = [
        {
            icon: ShieldCheck,
            titleBg: "Немско Сертифицирано Качество",
            titleEn: "German Certified Quality",
            descBg: "Работим ексклузивно с водещи европейски профилни системи Schüco, Alumil и Rehau за безкомпромисна дълговечност.",
            descEn: "We work exclusively with premier European profile systems including Schüco, Alumil, and Rehau.",
        },
        {
            icon: Factory,
            titleBg: "Собствена Производствена База",
            titleEn: "In-House Precision Facility",
            descBg: "Модерно оборудване с ЦПУ управление, гарантиращо микроскопична точност при сглобка и заваряване на профилите.",
            descEn: "State-of-the-art CNC machinery guaranteeing microscopic precision in frame fabrication and welding.",
        },
        {
            icon: Award,
            titleBg: "25+ Години Опит и Доверие",
            titleEn: "25+ Years of Proven Excellence",
            descBg: "Над 15 000 успешно реализирани обекта – от уютни апартаменти и луксозни къщи до мащабни бизнес сгради.",
            descEn: "Over 15,000 completed installations spanning modern private villas to large commercial complexes.",
        },
        {
            icon: CheckCircle2,
            titleBg: "Чист и Сертифициран Монтаж",
            titleEn: "Certified Clean Installation",
            descBg: "Собствени монтажни екипи, сертифицирани по RAL стандарти за правилно топло- и пароуплътняване.",
            descEn: "In-house master installers certified to RAL standards for superior thermal and moisture sealing.",
        }
    ];

    if (loading) {
        return (
            <div className="flex flex-col min-h-screen bg-background">
                <main className="flex-grow pt-28 container mx-auto px-4 py-16">
                     <div className="text-center mb-12">
                        <Skeleton className="h-6 w-32 mx-auto mb-4 rounded-full" />
                        <Skeleton className="h-12 w-2/3 mx-auto mb-4" />
                        <Skeleton className="h-6 w-1/2 mx-auto" />
                     </div>
                     <div className="max-w-4xl mx-auto space-y-6 mb-12">
                        <Skeleton className="h-5 w-full" />
                        <Skeleton className="h-5 w-full" />
                        <Skeleton className="h-5 w-3/4" />
                     </div>
                     <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {[...Array(6)].map((_, i) => <Skeleton key={i} className="aspect-square w-full rounded-2xl" />)}
                     </div>
                </main>
                <Footer socialLinks={[]} />
            </div>
        );
    }

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <main className="flex-grow pt-24 md:pt-32 pb-24">
                {/* Hero Header */}
                <div className="relative overflow-hidden mb-16">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

                    <div className="container mx-auto px-4 text-center max-w-4xl relative z-10">
                        <motion.div 
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs md:text-sm font-semibold mb-6"
                        >
                            <Sparkles className="w-4 h-4 text-accent" />
                            <span>{isBG ? "25+ Години Немски Стандарти в България" : "25+ Years of German Standards"}</span>
                        </motion.div>

                        <motion.h1 
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="text-4xl md:text-6xl font-black tracking-tight mb-6"
                        >
                            {title || t.title}
                        </motion.h1>

                        <motion.p 
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto"
                        >
                            {subtitle || t.subtitle}
                        </motion.p>
                    </div>
                </div>

                {/* Editorial Story Section */}
                <div className="container mx-auto px-4 max-w-5xl mb-24">
                    <div className="grid md:grid-cols-2 gap-8 items-stretch">
                        <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="glass-panel-elevated p-8 md:p-10 rounded-3xl border border-border/60 relative overflow-hidden flex flex-col justify-between"
                        >
                            <div className="space-y-4 text-foreground/90 leading-relaxed text-base md:text-lg">
                                <div className="w-12 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full mb-6" />
                                <p>{p1 || t.p1}</p>
                            </div>
                            <div className="mt-8 pt-6 border-t border-border/40 flex items-center gap-4 text-xs text-muted-foreground">
                                <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                                    <Calendar className="w-5 h-5 text-accent" />
                                </div>
                                <div>
                                    <p className="font-bold text-foreground">{isBG ? "Основана през 1999 г." : "Founded in 1999"}</p>
                                    <p>{isBG ? "Повече от две десетилетия непрекъснато развитие" : "Continuous innovation and precision craft"}</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div 
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="glass-panel-elevated p-8 md:p-10 rounded-3xl border border-primary/20 bg-gradient-to-br from-card to-primary/5 relative overflow-hidden flex flex-col justify-between"
                        >
                            <div className="space-y-4 text-foreground/90 leading-relaxed text-base md:text-lg">
                                <div className="w-12 h-1.5 bg-accent rounded-full mb-6" />
                                <p>{p2 || t.p2}</p>
                            </div>

                            <div className="mt-8 pt-6 border-t border-border/40 flex items-center justify-between">
                                <div>
                                    <span className="text-3xl font-black text-foreground">15,000+</span>
                                    <p className="text-xs text-muted-foreground">{isBG ? "Доволни клиенти" : "Satisfied Clients"}</p>
                                </div>
                                <Button asChild className="rounded-xl font-bold bg-primary text-primary-foreground shadow-md">
                                    <Link href="/calculator" className="inline-flex items-center gap-2">
                                        <span>{isBG ? "Калкулатор" : "Calculator"}</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </Button>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* 4 Pillars of Excellence */}
                <div className="container mx-auto px-4 max-w-6xl mb-24">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <span className="text-xs font-bold text-accent uppercase tracking-wider block mb-2">
                            {isBG ? "Нашите Стандарти" : "Our Standards"}
                        </span>
                        <h2 className="text-2xl md:text-4xl font-extrabold text-foreground tracking-tight">
                            {isBG ? "Защо архитекти и собственици избират BobbyPlast" : "Why Architects and Owners Choose BobbyPlast"}
                        </h2>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {pillars.map((pillar, idx) => {
                            const Icon = pillar.icon;
                            return (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                    className="glass-panel-elevated p-6 rounded-3xl border border-border/50 hover:border-primary/40 transition-all duration-300 flex flex-col group"
                                >
                                    <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                                        <Icon className="w-6 h-6 text-accent" />
                                    </div>
                                    <h3 className="font-bold text-lg text-foreground mb-2">
                                        {isBG ? pillar.titleBg : pillar.titleEn}
                                    </h3>
                                    <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                                        {isBG ? pillar.descBg : pillar.descEn}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Gallery Showcase */}
                {gallery.length > 0 && (
                    <div className="container mx-auto px-4 max-w-6xl mb-24">
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
                            <div>
                                <span className="text-xs font-bold text-accent uppercase tracking-wider block mb-2">
                                    {isBG ? "Производство & Реализации" : "Production & Installations"}
                                </span>
                                <h2 className="text-2xl md:text-4xl font-extrabold text-foreground tracking-tight">
                                    {isBG ? "Галерия от производствения процес и обекти" : "Factory & Project Gallery"}
                                </h2>
                            </div>
                            <span className="text-xs text-muted-foreground font-mono bg-muted/60 px-3 py-1.5 rounded-full self-start md:self-auto">
                                {gallery.length} {isBG ? "Снимки" : "Photos"}
                            </span>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                            {gallery.map((url, index) => (
                                <Dialog key={index} onOpenChange={(isOpen) => !isOpen && setSelectedImage(null)}>
                                    <DialogTrigger asChild>
                                        <motion.div 
                                            className="relative aspect-square rounded-2xl md:rounded-3xl overflow-hidden shadow-md group cursor-pointer border border-border/40 bg-muted"
                                            onClick={() => setSelectedImage(url)}
                                            whileHover={{ y: -4 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <Image 
                                                src={url} 
                                                alt={`BobbyPlast Gallery ${index + 1}`} 
                                                fill 
                                                className="object-cover group-hover:scale-105 transition-transform duration-700" 
                                            />
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <div className="w-11 h-11 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                                                    <Eye className="w-5 h-5" />
                                                </div>
                                            </div>
                                        </motion.div>
                                    </DialogTrigger>
                                    {selectedImage === url && (
                                        <DialogContent className="max-w-5xl w-full p-2 border-0 bg-black/90 backdrop-blur-xl shadow-2xl">
                                            <DialogHeader className="sr-only">
                                                <DialogTitle>Enlarged Image</DialogTitle>
                                                <DialogDescription>A high-resolution view of the gallery image.</DialogDescription>
                                            </DialogHeader>
                                            <div className="relative">
                                                <DialogClose className="absolute top-2 right-2 z-50 h-10 w-10 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-colors">
                                                    <X className="h-5 w-5" />
                                                </DialogClose>
                                                <div className="relative h-[80vh] w-full">
                                                    <Image 
                                                        src={selectedImage} 
                                                        alt={`BobbyPlast Gallery view ${index + 1}`} 
                                                        fill 
                                                        className="object-contain" 
                                                    />
                                                </div>
                                            </div>
                                        </DialogContent>
                                    )}
                                </Dialog>
                            ))}
                        </div>
                    </div>
                )}

                {/* Bottom CTA Banner */}
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="relative rounded-3xl p-8 md:p-12 overflow-hidden border border-primary/30 bg-gradient-to-br from-card via-background to-primary/10 shadow-2xl">
                        <div className="absolute top-0 right-0 w-80 h-80 bg-primary/15 rounded-full blur-3xl pointer-events-none" />
                        
                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                            <div className="space-y-2 max-w-xl">
                                <h3 className="text-2xl md:text-3xl font-extrabold text-foreground">
                                    {isBG ? "Планирате проект или подмяна на дограма?" : "Planning a new project or window renovation?"}
                                </h3>
                                <p className="text-sm md:text-base text-muted-foreground">
                                    {isBG 
                                        ? "Свържете се с нашите експерти за безплатен професионален оглед и консултация на място." 
                                        : "Get in touch with our certified engineers for a free on-site survey and consultation."}
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                                <Button asChild size="lg" className="rounded-xl font-bold bg-primary text-primary-foreground shadow-lg shadow-primary/25">
                                    <Link href="/calculator">
                                        {isBG ? "Към Калкулатора" : "Open Calculator"}
                                    </Link>
                                </Button>
                                <Button asChild variant="outline" size="lg" className="rounded-xl border-border/80">
                                    <a href="tel:+359897893963" className="inline-flex items-center gap-2">
                                        <PhoneCall className="w-4 h-4 text-accent" />
                                        <span>+359 897 893 963</span>
                                    </a>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

            </main>
            <Footer socialLinks={settings?.socialLinks} />
        </div>
    );
}
