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
import { ArrowUpRight, Code, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

gsap.registerPlugin(ScrollTrigger);

const projects = [
    { id: 1, imageId: 'project-1', hint: 'modern building facade', technologies: ['PVC', 'Aluminum', 'Double Glazing'] },
    { id: 2, imageId: 'project-2', hint: 'house with large windows', technologies: ['Sliding Systems', 'Energy Efficient'] },
    { id: 3, imageId: 'project-3', hint: 'office interior glass wall', technologies: ['Interior Glazing', 'Safety Glass'] },
    { id: 4, imageId: 'project-4', hint: 'residential window installation', technologies: ['PVC', 'Installation', 'Renovation'] },
    { id: 5, imageId: 'project-5', hint: 'commercial building entrance', technologies: ['Aluminum', 'Automatic Doors'] },
    { id: 6, imageId: 'project-6', hint: 'sunroom with glass roof', technologies: ['Glass Roofs', 'Custom Design'] },
]

const ProjectsContent = () => {
    const { language } = useLanguage();
    const t = translations[language].projects;
    const container = useRef(null);

    useGSAP(() => {
        gsap.fromTo(".project-title", 
            { opacity: 0, y: -50 },
            { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
        );
        gsap.fromTo(".project-card",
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
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 projects-grid">
                            {projects.map((project) => {
                                const projectImage = PlaceHolderImages.find(p => p.id === project.imageId);
                                return (
                                    <Card key={project.id} className="overflow-hidden group project-card bg-card shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col">
                                        <div className="relative h-56 overflow-hidden">
                                            {projectImage && (
                                                <Image
                                                    src={projectImage.imageUrl}
                                                    alt={`Project ${project.id}`}
                                                    fill
                                                    className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                                                    data-ai-hint={project.hint}
                                                />
                                            )}
                                        </div>
                                        <CardContent className="p-6 flex-grow flex flex-col">
                                          <p className="text-sm text-muted-foreground mb-1">{t.category}</p>
                                          <h3 className="text-xl font-bold text-primary mb-3">{t.cardTitle} {project.id}</h3>
                                          <p className="text-muted-foreground mb-4 flex-grow">{t.description}</p>
                                          
                                          <div className="flex flex-wrap gap-2 mb-6">
                                            {project.technologies.map(tech => (
                                                <Badge key={tech} variant="secondary">{tech}</Badge>
                                            ))}
                                          </div>
                                          
                                          <div className="flex items-center gap-2 mt-auto">
                                            <Button variant="default" size="sm" className="flex-1">
                                                <Eye className="mr-2 h-4 w-4" />
                                                {t.liveDemo}
                                            </Button>
                                          </div>
                                        </CardContent>
                                    </Card>
                                )
                            })}
                        </div>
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
