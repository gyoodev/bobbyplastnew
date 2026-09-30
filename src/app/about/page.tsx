"use client";

import { useEffect, useState } from 'react';
import Footer from '@/components/bobbyplast/Footer';
import { useLanguage } from '@/context/language-context';
import { firestore } from '@/lib/firebase/client';
import { doc, getDoc } from 'firebase/firestore';
import type { SiteSettings } from '@/lib/types';
import Image from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';
import { Dialog, DialogClose, DialogContent, DialogTrigger, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { X, Award, ShieldCheck, Factory, Sparkles, CheckCircle2, ArrowRight, Eye, PhoneCall, Calendar } from 'lucide-react';
import anime, { useAnimeInView } from '@/lib/anime';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function AboutPage() {
    const { language, t: dt } = useLanguage();
    const [settings, setSettings] = useState<SiteSettings | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    const storyRef = useAnimeInView<HTMLDivElement>({
        targets: '.about-story-card',
        translateY: [25, 0],
        opacity: [0, 1],
        delay: (el, i) => i * 120,
        duration: 600,
    });

    const pillarsRef = useAnimeInView<HTMLDivElement>({
        targets: '.pillar-card',
        translateY: [25, 0],
        opacity: [0, 1],
        delay: (el, i) => i * 90,
        duration: 550,
    });

    useEffect(() => {
        if (!loading) {
            anime({
                targets: '.about-header-anim',
                translateY: [20, 0],
                opacity: [0, 1],
                delay: anime.stagger(100),
                duration: 650,
                easing: 'easeOutCubic',
            });
        }
    }, [loading]);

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

    const title = language === 'BG' 
        ? settings?.about_page_title_bg 
        : (language === 'NL'
            ? (settings?.about_page_title_bg ? dt(settings.about_page_title_bg) : undefined)
            : (settings?.about_page_title_en || (settings?.about_page_title_bg ? dt(settings.about_page_title_bg) : undefined)));

    const subtitle = language === 'BG' 
        ? settings?.about_page_subtitle_bg 
        : (language === 'NL'
            ? (settings?.about_page_subtitle_bg ? dt(settings.about_page_subtitle_bg) : undefined)
            : (settings?.about_page_subtitle_en || (settings?.about_page_subtitle_bg ? dt(settings.about_page_subtitle_bg) : undefined)));

    const p1 = language === 'BG' 
        ? settings?.about_page_p1_bg 
        : (language === 'NL'
            ? (settings?.about_page_p1_bg ? dt(settings.about_page_p1_bg) : undefined)
            : (settings?.about_page_p1_en || (settings?.about_page_p1_bg ? dt(settings.about_page_p1_bg) : undefined)));

    const p2 = language === 'BG' 
        ? settings?.about_page_p2_bg 
        : (language === 'NL'
            ? (settings?.about_page_p2_bg ? dt(settings.about_page_p2_bg) : undefined)
            : (settings?.about_page_p2_en || (settings?.about_page_p2_bg ? dt(settings.about_page_p2_bg) : undefined)));

    const gallery = settings?.about_page_gallery || [];

    const pillars = [
        {
            icon: ShieldCheck,
            title: dt("Немско Сертифицирано Качество"),
            desc: dt("Работим ексклузивно с водещи европейски профилни системи Schüco, Alumil и Rehau за безкомпромисна дълговечност."),
        },
        {
            icon: Factory,
            title: dt("Собствена Производствена База"),
            desc: dt("Модерно оборудване с ЦПУ управление, гарантиращо микроскопична точност при сглобка и заваряване на профилите."),
        },
        {
            icon: Award,
            title: dt("25+ Години Опит и Доверие"),
            desc: dt("Над 15 000 успешно реализирани обекта – от уютни апартаменти и луксозни къщи до мащабни бизнес сгради."),
        },
        {
            icon: CheckCircle2,
            title: dt("Чист и Сертифициран Монтаж"),
            desc: dt("Собствени монтажни екипи, сертифицирани по RAL стандарти за правилно топло- и пароуплътняване."),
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
                        <div className="about-header-anim inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs md:text-sm font-semibold mb-6">
                            <Sparkles className="w-4 h-4 text-accent" />
                            <span>{dt("25+ Години Немски Стандарти в България")}</span>
                        </div>

                        <h1 className="about-header-anim text-4xl md:text-6xl font-black tracking-tight mb-6">
                            {title || t.title}
                        </h1>

                        <p className="about-header-anim text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                            {subtitle || t.subtitle}
                        </p>
                    </div>
                </div>

                {/* Editorial Story Section */}
                <div ref={storyRef} className="container mx-auto px-4 max-w-5xl mb-24">
                    <div className="grid md:grid-cols-2 gap-8 items-stretch">
                        <div className="about-story-card glass-panel-elevated p-8 md:p-10 rounded-3xl border border-border/60 relative overflow-hidden flex flex-col justify-between">
                            <div className="space-y-4 text-foreground/90 leading-relaxed text-base md:text-lg">
                                <div className="w-12 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full mb-6" />
                                <p>{p1 || t.p1}</p>
                            </div>
                            <div className="mt-8 pt-6 border-t border-border/40 flex items-center gap-4 text-xs text-muted-foreground">
                                <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                                    <Calendar className="w-5 h-5 text-accent" />
                                </div>
                                <div>
                                    <p className="font-bold text-foreground">{dt("Основана през 1999 г.")}</p>
                                    <p>{dt("Повече от две десетилетия непрекъснато развитие и прецизност")}</p>
                                </div>
                            </div>
                        </div>

                        <div className="about-story-card glass-panel-elevated p-8 md:p-10 rounded-3xl border border-primary/20 bg-gradient-to-br from-card to-primary/5 relative overflow-hidden flex flex-col justify-between">
                            <div className="space-y-4 text-foreground/90 leading-relaxed text-base md:text-lg">
                                <div className="w-12 h-1.5 bg-accent rounded-full mb-6" />
                                <p>{p2 || t.p2}</p>
                            </div>

                            <div className="mt-8 pt-6 border-t border-border/40 flex items-center justify-between">
                                <div>
                                    <span className="text-3xl font-black text-foreground">15,000+</span>
                                    <p className="text-xs text-muted-foreground">{dt("Доволни клиенти")}</p>
                                </div>
                                <Button asChild className="rounded-xl font-bold bg-primary text-primary-foreground shadow-md">
                                    <Link href="/calculator" className="inline-flex items-center gap-2">
                                        <span>{dt("Калкулатор")}</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 4 Pillars of Excellence */}
                <div className="container mx-auto px-4 max-w-6xl mb-24">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <span className="text-xs font-bold text-accent uppercase tracking-wider block mb-2">
                            {dt("Нашите Стандарти")}
                        </span>
                        <h2 className="text-2xl md:text-4xl font-extrabold text-foreground tracking-tight">
                            {dt("Защо архитекти и собственици избират BobbyPlast")}
                        </h2>
                    </div>

                    <div ref={pillarsRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {pillars.map((pillar, idx) => {
                            const Icon = pillar.icon;
                            return (
                                <div
                                    key={idx}
                                    className="pillar-card glass-panel-elevated p-6 rounded-3xl border border-border/50 hover:border-primary/40 transition-all duration-300 flex flex-col group"
                                >
                                    <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                                        <Icon className="w-6 h-6 text-accent" />
                                    </div>
                                    <h3 className="font-bold text-lg text-foreground mb-2">
                                        {pillar.title}
                                    </h3>
                                    <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                                        {pillar.desc}
                                    </p>
                                </div>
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
                                    {dt("Производство & Реализации")}
                                </span>
                                <h2 className="text-2xl md:text-4xl font-extrabold text-foreground tracking-tight">
                                    {dt("Галерия от производствения процес и обекти")}
                                </h2>
                            </div>
                            <span className="text-xs text-muted-foreground font-mono bg-muted/60 px-3 py-1.5 rounded-full self-start md:self-auto">
                                {gallery.length} {dt("Снимки")}
                            </span>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                            {gallery.map((url, index) => (
                                <Dialog key={index} onOpenChange={(isOpen) => !isOpen && setSelectedImage(null)}>
                                    <DialogTrigger asChild>
                                        <div 
                                            className="relative aspect-square rounded-2xl md:rounded-3xl overflow-hidden shadow-md group cursor-pointer border border-border/40 bg-muted hover:-translate-y-1 transition-all duration-300"
                                            onClick={() => setSelectedImage(url)}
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
                                        </div>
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
                                    {dt("Планирате проект или подмяна на дограма?")}
                                </h3>
                                <p className="text-sm md:text-base text-muted-foreground">
                                    {dt("Свържете се с нашите експерти за безплатен професионален оглед и консултация на място.")}
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                                <Button asChild size="lg" className="rounded-xl font-bold bg-primary text-primary-foreground shadow-lg shadow-primary/25">
                                    <Link href="/calculator">
                                        {dt("Към Калкулатора")}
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
