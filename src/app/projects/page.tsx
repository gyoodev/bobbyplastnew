
"use client";

import { useRef } from "react";
import Image from "next/image";
import Header from '@/components/bobbyplast/Header';
import Footer from '@/components/bobbyplast/Footer';
import { LanguageProvider, useLanguage } from '@/context/language-context';
import { Card, CardContent } from '@/components/ui/card';
import { translations } from "@/lib/data/translations";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Layers, MoveHorizontal, Leaf, ShieldCheck, DoorOpen, Wind, FolderKanban } from "lucide-react";
import { Frame } from "lucide-react";
import { projects } from "@/lib/data/projects";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"


gsap.registerPlugin(ScrollTrigger);

const TechIcon = ({ tech }: { tech: string }) => {
    switch (tech.toLowerCase()) {
        case 'pvc': return <Frame className="h-6 w-6" />;
        case 'aluminum': return <Frame className="h-6 w-6 text-blue-500" />;
        case 'double glazing': return <Layers className="h-6 w-6" />;
        case 'sliding systems': return <MoveHorizontal className="h-6 w-6" />;
        case 'energy efficient': return <Leaf className="h-6 w-6 text-green-500" />;
        case 'interior glazing': return <Layers className="h-6 w-6" />;
        case 'safety glass': return <ShieldCheck className="h-6 w-6 text-green-600" />;
        case 'installation': return <Wind className="h-6 w-6" />;
        case 'renovation': return <Wind className="h-6 w-6" />;
        case 'automatic doors': return <DoorOpen className="h-6 w-6" />;
        default: return <div className="w-6 h-6 bg-gray-200 rounded-full" />;
    }
}


const ProjectsContent = () => {
    const { language } = useLanguage();
    const t = translations[language].projects;
    const container = useRef(null);

    useGSAP(() => {
        gsap.fromTo(".project-title", 
            { opacity: 0, y: -50 },
            { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
        );
        gsap.fromTo(".project-card-container",
            { opacity: 0, scale: 0.9, y: 50 },
            {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.5,
                stagger: 0.1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".projects-grid",
                    start: "top 80%",
                    end: "bottom 60%",
                    toggleActions: "play none none none"
                }
            }
        );
    }, { scope: container });

    return (
        <div className="flex flex-col min-h-screen" ref={container}>
            <Header />
            <main className="flex-grow">
                <section className="py-16 md:py-24 bg-secondary">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-12 project-title">
                            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">{t.title}</h1>
                            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                                {t.subtitle}
                            </p>
                        </div>
                        <TooltipProvider>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-8 projects-grid">
                                {projects.map((project) => {
                                    const projectImage = PlaceHolderImages.find(p => p.id === project.imageId);
                                    return (
                                        <div key={project.id} className="relative project-card-container px-4">
                                            <Card className="overflow-visible group project-card bg-card shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
                                                <div className="relative h-56 overflow-hidden rounded-t-lg">
                                                    {projectImage && (
                                                        <Image
                                                            src={projectImage.imageUrl}
                                                            alt={`Project ${project.id}`}
                                                            fill
                                                            className="object-cover"
                                                            data-ai-hint={project.hint}
                                                        />
                                                    )}
                                                </div>
                                                <CardContent className="p-6 flex-grow flex flex-col">
                                                <p className="text-sm text-muted-foreground mb-1">{t.category}</p>
                                                <h3 className="text-xl font-bold text-card-foreground mb-4 flex-grow">{project.title[language]}</h3>
                                                </CardContent>
                                            </Card>
                                            <div className="absolute top-1/2 right-0 -translate-y-1/2 z-10">
                                                <div className="bg-white rounded-full shadow-md p-2 flex flex-col gap-2">
                                                    {project.technologies.slice(0, 3).map(tech => (
                                                        <Tooltip key={tech}>
                                                            <TooltipTrigger asChild>
                                                                <div className="p-1.5 bg-gray-100 rounded-full">
                                                                    <TechIcon tech={tech} />
                                                                </div>
                                                            </TooltipTrigger>
                                                            <TooltipContent>
                                                                <p>{tech}</p>
                                                            </TooltipContent>
                                                        </Tooltip>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </TooltipProvider>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}

export default function ProjectsPage() {
    return (
        <LanguageProvider>
            <ProjectsContent />
        </LanguageProvider>
    );
}
