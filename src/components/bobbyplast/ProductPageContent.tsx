"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Contact from '@/components/bobbyplast/Contact';
import { ArrowLeft, ShieldCheck, Sparkles, CheckCircle2, ArrowRight, PhoneCall, Gauge, ThermometerSun, VolumeX, Lock } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import type { Product } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';
import { Badge } from '../ui/badge';

const ProductPageContent = ({ product }: { product: Product | null }) => {
    const { language } = useLanguage();
    const isBG = language === 'BG';
  
    if (!product) {
        return (
            <section className="py-16 md:py-24 bg-background">
                <div className="container mx-auto px-4 max-w-6xl">
                    <Skeleton className="h-10 w-40 mb-8 rounded-xl" />
                    <div className="grid md:grid-cols-2 gap-10 items-center">
                        <Skeleton className="h-[460px] w-full rounded-3xl" />
                        <div className="space-y-4">
                            <Skeleton className="h-10 w-3/4" />
                            <Skeleton className="h-6 w-1/3" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-2/3" />
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    const title = isBG ? product.title_bg : product.title_en;
    const content = isBG ? product.content_bg : product.content_en;

    const technicalHighlights = [
        {
            icon: ThermometerSun,
            titleBg: "Топлинна Изолация",
            titleEn: "Thermal Insulation",
            val: "Uw до 0.85 W/m²K",
            subBg: "Клас А++ за пасивни къщи",
            subEn: "A++ Passive House standard",
        },
        {
            icon: VolumeX,
            titleBg: "Шумоизолация",
            titleEn: "Acoustic Proofing",
            val: "до 48 dB редукция",
            subBg: "Пълна тишина в дома",
            subEn: "Whisper-quiet living",
        },
        {
            icon: Lock,
            titleBg: "Защита от Взлом",
            titleEn: "Burglary Resistance",
            val: "Клас RC2 / RC3",
            subBg: "Многоточково заключване",
            subEn: "Multi-point locking security",
        },
        {
            icon: Gauge,
            titleBg: "Дълговечност",
            titleEn: "Durability",
            val: "50+ години живот",
            subBg: "10 г. пълна гаранция",
            subEn: "10-year factory warranty",
        }
    ];
    
    return (
        <div className="bg-background">
            <section className="py-12 md:py-20">
                <div className="container mx-auto px-4 max-w-6xl">
                    
                    {/* Breadcrumb Navigation */}
                    <div className="mb-8">
                        <Button asChild variant="outline" size="sm" className="rounded-xl border-border/60 hover:bg-muted">
                            <Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold">
                                <ArrowLeft className="h-4 w-4" />
                                {isBG ? '← Обратно към началната страница' : '← Back to Home'}
                            </Link>
                        </Button>
                    </div>

                    <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                        {/* Image Showcase - 6 cols */}
                        <div className="lg:col-span-6 space-y-4">
                            <div className="relative h-[380px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-border/50 bg-muted group">
                                {product.image_url ? (
                                    <Image
                                        src={product.image_url}
                                        alt={title}
                                        fill
                                        priority
                                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                                        data-ai-hint={product.image_hint}
                                    />
                                ) : (
                                    <div className="w-full h-full bg-slate-900 flex items-center justify-center text-slate-700">
                                        <Sparkles className="w-16 h-16" />
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                
                                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white">
                                    <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20">
                                        {isBG ? "Премиум профилна серия" : "Premium profile system"}
                                    </span>
                                    <span className="text-xs font-bold text-accent">
                                        10 {isBG ? "г. Гаранция" : "yr Warranty"}
                                    </span>
                                </div>
                            </div>

                            {/* Trust badges row */}
                            <div className="grid grid-cols-2 gap-3 text-xs text-muted-foreground">
                                <div className="p-3 rounded-2xl glass-panel-elevated border border-border/40 flex items-center gap-2">
                                    <ShieldCheck className="w-4 h-4 text-accent flex-shrink-0" />
                                    <span>{isBG ? "100% Оригинален европейски обков" : "100% Authentic hardware"}</span>
                                </div>
                                <div className="p-3 rounded-2xl glass-panel-elevated border border-border/40 flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                                    <span>{isBG ? "Прецизна лазерна изработка" : "Precision laser fabrication"}</span>
                                </div>
                            </div>
                        </div>

                        {/* Product Details - 6 cols */}
                        <div className="lg:col-span-6 space-y-6">
                            <div>
                                <Badge variant="outline" className="rounded-full px-3 py-1 bg-primary/10 border-primary/20 text-primary text-xs font-semibold mb-3">
                                    <Sparkles className="w-3.5 h-3.5 mr-1 text-accent" />
                                    {isBG ? "Официален Каталог" : "Official Catalog"}
                                </Badge>
                                
                                <h1 className="text-3xl md:text-5xl font-black text-foreground tracking-tight mb-4">
                                    {title}
                                </h1>

                                <div className="w-16 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full mb-6" />
                            </div>

                            {/* Content Description */}
                            <div className="prose prose-base dark:prose-invert max-w-none text-muted-foreground leading-relaxed">
                                {content ? (
                                    <div dangerouslySetInnerHTML={{ __html: content.replace(/\n/g, '<br />') }} />
                                ) : (
                                    <p>
                                        {isBG 
                                            ? "Висококачествена профилна система BobbyPlast, осигуряваща максимална енергийна ефективност, устойчивост на атмосферни влияния и елегантна съвременна визия за всяка архитектура."
                                            : "High-grade BobbyPlast architectural profile system delivering superior energy efficiency, structural weather-tightness, and clean contemporary aesthetics."}
                                    </p>
                                )}
                            </div>

                            {/* Technical Metrics Grid */}
                            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-border/60">
                                {technicalHighlights.map((th, i) => {
                                    const Icon = th.icon;
                                    return (
                                        <div key={i} className="p-3.5 rounded-2xl glass-panel-elevated border border-border/50">
                                            <div className="flex items-center gap-2 mb-1">
                                                <Icon className="w-4 h-4 text-accent" />
                                                <span className="text-xs font-semibold text-muted-foreground">{isBG ? th.titleBg : th.titleEn}</span>
                                            </div>
                                            <p className="text-sm font-bold text-foreground">{th.val}</p>
                                            <p className="text-[11px] text-muted-foreground">{isBG ? th.subBg : th.subEn}</p>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Action Buttons */}
                            <div className="pt-4 flex flex-col sm:flex-row gap-3">
                                <Button asChild size="lg" className="rounded-xl font-bold bg-primary text-primary-foreground shadow-lg shadow-primary/25 gap-2">
                                    <Link href="/calculator">
                                        <span>{isBG ? "Изчисли цена онлайн" : "Calculate Price Online"}</span>
                                        <ArrowRight className="w-4 h-4" />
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
            </section>

            {/* In-page Contact form section */}
            <Contact settings={null} />
        </div>
    );
};

export default ProductPageContent;
