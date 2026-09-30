"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Contact from '@/components/bobbyplast/Contact';
import { ArrowLeft, CheckCircle2, Sparkles, ArrowRight, PhoneCall, ShieldCheck, Ruler, Wrench, Clock, Award } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import type { Service } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';
import { Badge } from '../ui/badge';

const ServicePageContent = ({ service }: { service: Service | null }) => {
    const { language, t: dt } = useLanguage();
    const isBG = language === 'BG';
  
    if (!service) {
        return (
            <section className="py-16 md:py-24 bg-background">
                <div className="container mx-auto px-4 max-w-6xl">
                    <Skeleton className="h-10 w-40 mb-8 rounded-xl" />
                    <div className="grid md:grid-cols-2 gap-10 items-center">
                        <Skeleton className="h-[460px] w-full rounded-3xl" />
                        <div className="space-y-4">
                            <Skeleton className="h-6 w-1/4" />
                            <Skeleton className="h-10 w-3/4" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-full" />
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    const title = isBG 
        ? service.title_bg 
        : (language === 'NL' ? dt(service.title_bg) : (service.title_en || dt(service.title_bg)));
    const subtitle = isBG 
        ? service.subtitle_bg 
        : (language === 'NL' 
            ? (service.subtitle_bg ? dt(service.subtitle_bg) : undefined) 
            : (service.subtitle_en || (service.subtitle_bg ? dt(service.subtitle_bg) : undefined)));
    const content = isBG 
        ? service.content_bg 
        : (language === 'NL' 
            ? (service.content_bg ? dt(service.content_bg) : undefined) 
            : (service.content_en || (service.content_bg ? dt(service.content_bg) : undefined)));

    const processSteps = [
        {
            num: "01",
            icon: Ruler,
            title: dt("Безплатен Оглед"),
            desc: dt("Посещение на обекта от опитен специалист и прецизно лазерно измерване на светлите отвори."),
        },
        {
            num: "02",
            icon: Sparkles,
            title: dt("Проектиране & Оферта"),
            desc: dt("Избор на оптимални профили, стъклопакети и обков съобразно изложението и бюджета."),
        },
        {
            num: "03",
            icon: Wrench,
            title: dt("Заводско Производство"),
            desc: dt("Изработка на високотехнологични ЦПУ машини с микроскопична точност на заварките."),
        },
        {
            num: "04",
            icon: ShieldCheck,
            title: dt("Сертифициран Монтаж"),
            desc: dt("Професионално анкериране, нивелиране и уплътняване от собствени квалифицирани монтажници."),
        },
        {
            num: "05",
            icon: Award,
            title: dt("10 Години Гаранция"),
            desc: dt("Пълна гаранция на конструкциите и обкова с гарантиран следгаранционен сервиз."),
        }
    ];
    
    return (
        <div className="bg-background">
            <section className="py-12 md:py-20">
                <div className="container mx-auto px-4 max-w-6xl">
                    
                    {/* Breadcrumbs */}
                    <div className="mb-8">
                        <Button asChild variant="outline" size="sm" className="rounded-xl border-border/60 hover:bg-muted">
                            <Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold">
                                <ArrowLeft className="h-4 w-4" />
                                {dt('← Обратно към началната страница')}
                            </Link>
                        </Button>
                    </div>

                    <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-20">
                        {/* Image Showcase - 6 cols */}
                        <div className="lg:col-span-6 space-y-4">
                            <div className="relative h-[380px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-border/50 bg-muted group">
                                {service.image_url ? (
                                    <Image
                                        src={service.image_url}
                                        alt={title}
                                        fill
                                        priority
                                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                                        data-ai-hint={service.image_hint}
                                    />
                                ) : (
                                    <div className="w-full h-full bg-slate-900 flex items-center justify-center text-slate-700">
                                        <Wrench className="w-16 h-16" />
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                
                                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white">
                                    <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20">
                                        {dt("Цялостна услуга до ключ")}
                                    </span>
                                    <span className="text-xs font-bold text-accent">
                                        100% {dt("Сертифициран монтаж")}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Service Description - 6 cols */}
                        <div className="lg:col-span-6 space-y-6">
                            <div>
                                <Badge variant="outline" className="rounded-full px-3 py-1 bg-primary/10 border-primary/20 text-primary text-xs font-semibold mb-3">
                                    <Sparkles className="w-3.5 h-3.5 mr-1 text-accent" />
                                    {dt("Професионални Услуги")}
                                </Badge>
                                
                                {subtitle && (
                                    <p className="text-base text-accent font-semibold mb-2">
                                        {subtitle}
                                    </p>
                                )}

                                <h1 className="text-3xl md:text-5xl font-black text-foreground tracking-tight mb-4">
                                    {title}
                                </h1>

                                <div className="w-16 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full mb-6" />
                            </div>

                            {/* Content */}
                            <div className="prose prose-base dark:prose-invert max-w-none text-muted-foreground leading-relaxed">
                                {content ? (
                                    <div dangerouslySetInnerHTML={{ __html: content.replace(/\n/g, '<br />') }} />
                                ) : (
                                    <p>
                                        {dt("BobbyPlast осигурява пълен цикъл на обслужване – от безплатен консултативен оглед и измерване на място до прецизна фабрична изработка и бърз, чист монтаж с дългогодишна гаранция.")}
                                    </p>
                                )}
                            </div>

                            {/* Key Highlights */}
                            <div className="space-y-3 pt-4 border-t border-border/60">
                                {[
                                    dt("Безплатен оглед и вземане на точни размери"),
                                    dt("Официален сертифициран партньор на Schüco, Alumil и Rehau"),
                                    dt("Монтажни екипи с над 15 години среден професионален опит"),
                                    dt("10 години писмена заводска гаранция за дограма и монтаж"),
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-2.5 text-sm text-foreground">
                                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Action Buttons */}
                            <div className="pt-4 flex flex-col sm:flex-row gap-3">
                                <Button asChild size="lg" className="rounded-xl font-bold bg-primary text-primary-foreground shadow-lg shadow-primary/25 gap-2">
                                    <Link href="/calculator">
                                        <span>{dt("Изчисли цена за услугата")}</span>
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

                    {/* 5-Step Process Timeline */}
                    <div className="pt-12 border-t border-border/40">
                        <div className="text-center max-w-2xl mx-auto mb-12">
                            <span className="text-xs font-bold text-accent uppercase tracking-wider block mb-2">
                                {dt("Работен Процес")}
                            </span>
                            <h2 className="text-2xl md:text-4xl font-extrabold text-foreground tracking-tight">
                                {dt("Как реализираме вашия проект в 5 стъпки")}
                            </h2>
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                            {processSteps.map((step, i) => {
                                const Icon = step.icon;
                                return (
                                    <div key={i} className="glass-panel-elevated p-6 rounded-3xl border border-border/50 relative flex flex-col justify-between group hover:border-primary/40 transition-all">
                                        <div>
                                            <div className="flex items-center justify-between mb-4">
                                                <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                                                    <Icon className="w-5 h-5 text-accent" />
                                                </div>
                                                <span className="font-mono text-xs font-bold text-muted-foreground/60">{step.num}</span>
                                            </div>
                                            <h3 className="font-bold text-base text-foreground mb-2">
                                                {step.title}
                                            </h3>
                                            <p className="text-xs text-muted-foreground leading-relaxed">
                                                {step.desc}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                </div>
            </section>

            {/* In-page Contact form section */}
            <Contact settings={null} />
        </div>
    );
};

export default ServicePageContent;
