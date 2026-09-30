"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import Footer from '@/components/bobbyplast/Footer';
import { useLanguage } from '@/context/language-context';
import anime from "@/lib/anime";
import type { Project } from "@/lib/types";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs, orderBy, query, Timestamp } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { TechIcon } from "@/components/bobbyplast/TechIcon";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, Building2, Layers, CheckCircle2 } from "lucide-react";

export default function ProjectsPage() {
    const { language, t: dt } = useLanguage();
    const isBG = language === 'BG';
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState<string>("all");

    useEffect(() => {
        const fetchProjects = async () => {
            setLoading(true);
            try {
                const q = query(collection(firestore, "projects"), orderBy("createdAt", "desc"));
                const querySnapshot = await getDocs(q);
                const projectsData = querySnapshot.docs.map(doc => {
                    const data = doc.data();
                    return { 
                        id: doc.id,
                        ...data,
                        createdAt: (data.createdAt as Timestamp)?.toDate().toISOString() || new Date().toISOString(),
                    } as Project;
                });
                setProjects(projectsData);
            } catch (error) {
                console.error("Error fetching projects:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProjects();
    }, []);

    const categories = useMemo(() => [
        { id: "all", label: dt("Всички проекти") },
        { id: "residential", label: dt("Жилищни комплекси & Къщи") },
        { id: "commercial", label: dt("Офиси & Бизнес сгради") },
        { id: "doors_windows", label: dt("Дограма & Плъзгане") },
    ], [dt]);

    const filteredProjects = useMemo(() => {
        if (selectedCategory === "all") return projects;
        return projects.filter(p => {
            const cat = (p.category || "").toLowerCase();
            if (selectedCategory === "residential") return cat.includes("жилищ") || cat.includes("resid") || cat.includes("house") || cat.includes("villa");
            if (selectedCategory === "commercial") return cat.includes("бизнес") || cat.includes("comm") || cat.includes("facade") || cat.includes("офис");
            return true;
        });
    }, [projects, selectedCategory]);

    useEffect(() => {
        anime({
            targets: '.projects-header-anim',
            translateY: [20, 0],
            opacity: [0, 1],
            delay: anime.stagger(100),
            duration: 650,
            easing: 'easeOutCubic',
        });
    }, []);

    useEffect(() => {
        if (!loading && filteredProjects.length > 0) {
            anime({
                targets: '.project-card',
                translateY: [15, 0],
                opacity: [0, 1],
                delay: anime.stagger(40),
                duration: 450,
                easing: 'easeOutCubic',
            });
        }
    }, [loading, selectedCategory, filteredProjects.length]);

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <main className="flex-grow pt-24 md:pt-32 pb-24">
                {/* Header Section */}
                <div className="container mx-auto px-4 max-w-6xl mb-12 text-center">
                    <div className="projects-header-anim inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs md:text-sm font-semibold mb-6">
                        <Building2 className="w-4 h-4 text-accent" />
                        <span>{dt("Архитектурно Портфолио BobbyPlast")}</span>
                    </div>

                    <h1 className="projects-header-anim text-4xl md:text-6xl font-black tracking-tight mb-4">
                        {dt("Нашите Реализирани")}{" "}
                        <span className="gradient-text">{dt("Проекти")}</span>
                    </h1>

                    <p className="projects-header-anim text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
                        {dt("Разгледайте нашите завършени обекти – пример за прецизност, естетика и надеждност.")}
                    </p>

                    {/* Category Filter Tabs */}
                    <div className="projects-header-anim flex flex-wrap items-center justify-center gap-2 mt-8">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => setSelectedCategory(cat.id)}
                                className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-300 ${
                                    selectedCategory === cat.id
                                        ? "bg-primary text-primary-foreground shadow-md shadow-primary/20 scale-105"
                                        : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
                                }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Projects Grid */}
                <div className="container mx-auto px-4 max-w-6xl">
                    {loading ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {Array.from({ length: 6 }).map((_, i) => (
                                <div key={i} className="rounded-3xl overflow-hidden glass-panel-elevated p-2">
                                    <Skeleton className="w-full h-72 rounded-2xl mb-4" />
                                    <div className="p-4 space-y-3">
                                        <Skeleton className="h-6 w-3/4" />
                                        <Skeleton className="h-4 w-1/2" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : filteredProjects.length === 0 ? (
                        <div className="text-center py-20 glass-panel-elevated rounded-3xl p-12 max-w-lg mx-auto">
                            <Layers className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                            <h3 className="text-lg font-bold text-foreground mb-2">
                                {dt("Няма намерени проекти в тази категория")}
                            </h3>
                            <p className="text-xs text-muted-foreground mb-6">
                                {dt("Моля изберете друга категория или разгледайте всички проекти.")}
                            </p>
                            <Button variant="outline" onClick={() => setSelectedCategory("all")}>
                                {dt("Покажи всички")}
                            </Button>
                        </div>
                    ) : (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredProjects.map((project) => {
                                const title = isBG 
                                    ? project.title_bg 
                                    : (language === 'NL' ? dt(project.title_bg) : (project.title_en || dt(project.title_bg)));
                                const description = isBG 
                                    ? project.description_bg 
                                    : (language === 'NL' 
                                        ? (project.description_bg ? dt(project.description_bg) : undefined) 
                                        : (project.description_en || (project.description_bg ? dt(project.description_bg) : undefined)));

                                return (
                                    <div
                                        key={project.id}
                                        className="project-card group"
                                    >
                                            <Link href={`/projects/${project.slug}`} className="block h-full">
                                                <div className="relative h-full flex flex-col rounded-3xl overflow-hidden glass-panel-elevated border border-border/50 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500">
                                                    
                                                    {/* Image Container with Zoom */}
                                                    <div className="relative h-64 md:h-72 w-full overflow-hidden bg-muted">
                                                        {project.image_url ? (
                                                             <Image
                                                                src={project.image_url}
                                                                alt={title}
                                                                fill
                                                                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                                                                data-ai-hint={project.image_hint}
                                                            />
                                                        ) : (
                                                            <div className="w-full h-full bg-slate-900 flex items-center justify-center text-slate-700">
                                                                <Building2 className="w-12 h-12" />
                                                            </div>
                                                        )}

                                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                                                        {/* Tech Badges Chip */}
                                                        {project.technologies && project.technologies.length > 0 && (
                                                            <div className="absolute top-4 left-4 flex flex-wrap gap-1.5 z-10">
                                                                {project.technologies.slice(0, 2).map((tech) => (
                                                                    <div 
                                                                        key={tech} 
                                                                        className="h-8 px-2.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white flex items-center gap-1.5 text-xs font-semibold"
                                                                    >
                                                                        <TechIcon tech={tech} className="h-3.5 w-3.5 text-accent" />
                                                                        <span className="capitalize">{tech}</span>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        )}

                                                        {/* Gallery Count Chip */}
                                                        {project.gallery && project.gallery.length > 0 && (
                                                            <div className="absolute top-4 right-4 h-7 px-2 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-[11px] font-mono flex items-center gap-1">
                                                                <span>+{project.gallery.length}</span>
                                                            </div>
                                                        )}
                                                    </div>

                                                    {/* Card Content */}
                                                    <div className="p-6 flex flex-col flex-grow justify-between">
                                                        <div>
                                                            <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1 mb-2">
                                                                {title}
                                                            </h3>
                                                            {description && (
                                                                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed mb-4">
                                                                    {description}
                                                                </p>
                                                            )}
                                                        </div>

                                                        <div className="pt-4 border-t border-border/40 flex items-center justify-between">
                                                            <span className="text-xs font-semibold text-accent group-hover:underline inline-flex items-center gap-1">
                                                                {dt("Виж проекта")}
                                                            </span>
                                                            <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground group-hover:translate-x-1 transition-all">
                                                                <ArrowRight className="w-4 h-4" />
                                                            </div>
                                                        </div>
                                                    </div>

                                                </div>
                                            </Link>
                                        </div>
                                    );
                                })}
                        </div>
                    )}
                </div>
            </main>
            <Footer socialLinks={[]} />
        </div>
    );
}
