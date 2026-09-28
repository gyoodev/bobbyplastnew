"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, Building2, ShieldCheck, Sparkles, Check, PhoneCall, ArrowRight, Layers } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import type { Project } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';
import { Badge } from '../ui/badge';
import { TechIcon } from './TechIcon';
import { translations } from '@/lib/data/translations';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../ui/carousel';
import { motion } from 'framer-motion';

const ProjectPageContent = ({ project }: { project: Project | null }) => {
    const { language } = useLanguage();
    const isBG = language === 'BG';
    const t = translations[language]?.projects || {
        gallery: "Галерия на обекта",
        technologies: "Използвани системи и материали",
    };
    const techT = translations[language]?.technologies || {};
  
    if (!project) {
        return (
            <main className="flex-grow py-16">
                <div className="container mx-auto px-4 max-w-5xl">
                    <Skeleton className="h-10 w-40 mb-8 rounded-xl" />
                    <Skeleton className="h-[450px] w-full mb-8 rounded-3xl" />
                    <div className="space-y-4 max-w-2xl">
                        <Skeleton className="h-12 w-3/4" />
                        <Skeleton className="h-6 w-1/3" />
                        <Skeleton className="h-5 w-full" />
                    </div>
                </div>
            </main>
        );
    }

    const title = isBG ? project.title_bg : project.title_en;
    const description = isBG ? project.description_bg : project.description_en;
    
    return (
        <main className="flex-grow py-12 md:py-20">
            <div className="container mx-auto px-4 max-w-5xl">
                
                {/* Back navigation */}
                <div className="mb-8">
                    <Button asChild variant="outline" size="sm" className="rounded-xl border-border/60 hover:bg-muted">
                        <Link href="/projects" className="inline-flex items-center gap-2 text-xs font-semibold">
                            <ArrowLeft className="h-4 w-4" />
                            {isBG ? '← Всички проекти' : '← Back to Projects'}
                        </Link>
                    </Button>
                </div>

                <article className="space-y-12">
                    {/* Header info */}
                    <header className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="outline" className="rounded-full px-3 py-1 bg-primary/10 border-primary/20 text-primary text-xs font-semibold">
                                <Sparkles className="w-3.5 h-3.5 mr-1 text-accent" />
                                {project.category || (isBG ? "Завършен проект" : "Completed Project")}
                            </Badge>
                            <Badge variant="outline" className="rounded-full px-3 py-1 text-xs text-muted-foreground border-border/60">
                                10 {isBG ? "Години Гаранция" : "Years Warranty"}
                            </Badge>
                        </div>

                        <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-foreground tracking-tight leading-tight">
                            {title}
                        </h1>

                        {description && (
                            <p className="text-base md:text-xl text-muted-foreground leading-relaxed max-w-3xl">
                                {description}
                            </p>
                        )}
                    </header>

                    {/* Main Showcase Image */}
                    {project.image_url && (
                        <div className="relative w-full h-[320px] md:h-[520px] rounded-3xl overflow-hidden shadow-2xl border border-border/50">
                            <Image
                                src={project.image_url}
                                alt={title}
                                fill
                                priority
                                className="object-cover"
                                data-ai-hint={project.image_hint}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                        </div>
                    )}

                    {/* Specifications Bar */}
                    <div className="glass-panel-elevated p-6 md:p-8 rounded-3xl border border-border/50 grid grid-cols-2 md:grid-cols-4 gap-6">
                        <div>
                            <span className="text-xs text-muted-foreground uppercase font-bold tracking-wider block mb-1">
                                {isBG ? "Тип Обект" : "Project Type"}
                            </span>
                            <span className="text-sm md:text-base font-bold text-foreground">
                                {project.category || (isBG ? "Индивидуална сграда" : "Custom Building")}
                            </span>
                        </div>
                        <div>
                            <span className="text-xs text-muted-foreground uppercase font-bold tracking-wider block mb-1">
                                {isBG ? "Монтаж" : "Installation"}
                            </span>
                            <span className="text-sm md:text-base font-bold text-foreground">
                                {isBG ? "Сертифициран RAL" : "Certified RAL"}
                            </span>
                        </div>
                        <div>
                            <span className="text-xs text-muted-foreground uppercase font-bold tracking-wider block mb-1">
                                {isBG ? "Изолация" : "Insulation"}
                            </span>
                            <span className="text-sm md:text-base font-bold text-foreground">
                                Uw ≤ 0.95 W/m²K
                            </span>
                        </div>
                        <div>
                            <span className="text-xs text-muted-foreground uppercase font-bold tracking-wider block mb-1">
                                {isBG ? "Гаранция" : "Warranty"}
                            </span>
                            <span className="text-sm md:text-base font-bold text-primary">
                                {isBG ? "10 Години Пълна" : "10 Years Full"}
                            </span>
                        </div>
                    </div>

                    {/* Gallery Carousel */}
                    {project.gallery && project.gallery.length > 0 && (
                        <div className="space-y-6 pt-4">
                            <div className="flex items-center justify-between">
                                <h3 className="text-2xl font-extrabold text-foreground tracking-tight">
                                    {t.gallery || (isBG ? "Фотогалерия от обекта" : "Project Gallery")}
                                </h3>
                                <span className="text-xs text-muted-foreground font-mono">
                                    {project.gallery.length} {isBG ? "снимки" : "photos"}
                                </span>
                            </div>

                            <Carousel className="w-full">
                                <CarouselContent className="-ml-4">
                                    {project.gallery.map((imageUrl, index) => (
                                        <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/2">
                                            <div className="relative h-72 md:h-96 rounded-2xl md:rounded-3xl overflow-hidden shadow-lg border border-border/40 group">
                                                <Image
                                                    src={imageUrl}
                                                    alt={`${title} - Image ${index + 1}`}
                                                    fill
                                                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                                                />
                                            </div>
                                        </CarouselItem>
                                    ))}
                                </CarouselContent>
                                <div className="flex justify-end gap-2 mt-4">
                                    <CarouselPrevious className="static translate-y-0 rounded-xl" />
                                    <CarouselNext className="static translate-y-0 rounded-xl" />
                                </div>
                            </Carousel>
                        </div>
                    )}

                    {/* Technologies & Systems Used */}
                    {project.technologies && project.technologies.length > 0 && (
                        <div className="glass-panel-elevated p-8 rounded-3xl border border-border/50 space-y-4">
                            <h4 className="text-xl font-bold text-foreground">
                                {t.technologies || (isBG ? "Използвани системи и партньори" : "Technologies Used")}
                            </h4>
                            <div className="flex flex-wrap gap-3">
                                {project.technologies.map(tech => (
                                    <div 
                                        key={tech} 
                                        className="px-4 py-2 rounded-2xl bg-card border border-border/80 flex items-center gap-2 text-sm font-semibold shadow-sm"
                                    >
                                        <TechIcon tech={tech} className="h-5 w-5 text-accent" />
                                        <span>{(techT as any)[tech] || tech}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Project Conversion CTA */}
                    <div className="p-8 md:p-10 rounded-3xl border border-primary/30 bg-gradient-to-br from-card via-background to-primary/10 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="space-y-2 text-center md:text-left">
                            <h3 className="text-2xl font-extrabold text-foreground">
                                {isBG ? "Харесва ли ви този проект?" : "Inspired by this project?"}
                            </h3>
                            <p className="text-sm text-muted-foreground max-w-xl">
                                {isBG 
                                    ? "Можем да проектираме и реализираме същото премиум решение за вашия дом, вила или бизнес сграда." 
                                    : "We can design and build a tailored solution with the same high-standard craftsmanship for your space."}
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                            <Button asChild size="lg" className="rounded-xl font-bold bg-primary text-primary-foreground shadow-md gap-2">
                                <Link href="/calculator">
                                    <span>{isBG ? "Калкулатор за цена" : "Calculate Price"}</span>
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </Button>
                            <Button asChild variant="outline" size="lg" className="rounded-xl">
                                <a href="tel:+359897893963" className="inline-flex items-center gap-2">
                                    <PhoneCall className="w-4 h-4 text-accent" />
                                    <span>{isBG ? "Консултация" : "Call us"}</span>
                                </a>
                            </Button>
                        </div>
                    </div>

                </article>
            </div>
        </main>
    );
};

export default ProjectPageContent;
