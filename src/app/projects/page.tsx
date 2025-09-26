
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Footer from '@/components/bobbyplast/Footer';
import { useLanguage } from '@/context/language-context';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { translations } from "@/lib/data/translations";
import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/lib/types";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { TechIcon } from "@/components/bobbyplast/TechIcon";
import { Button } from "@/components/ui/button";

export default function ProjectsPage() {
    const { language } = useLanguage();
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    useEffect(() => {
        const fetchProjects = async () => {
            setLoading(true);
            try {
                const querySnapshot = await getDocs(collection(firestore, "projects"));
                const projectsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
                setProjects(projectsData);
            } catch (error) {
                console.error("Error fetching projects:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProjects();
    }, []);

    const handleOpenDialog = (project: Project) => {
      setSelectedProject(project);
    };
  
    const handleCloseDialog = () => {
      setSelectedProject(null);
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.5,
            },
        },
    };
    
    if (!language) return null;
    
    const t = translations[language].projects;
    const techT = translations[language].technologies;

    return (
        <div className="flex flex-col min-h-screen">
            <main className="flex-grow pt-20">
                <section className="py-16 md:py-24 bg-secondary">
                    <motion.div 
                        className="container mx-auto px-4"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.div className="text-center mb-12" variants={itemVariants}>
                            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">{t.title}</h1>
                            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                                {t.subtitle}
                            </p>
                        </motion.div>
                        
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {loading ? (
                                Array.from({ length: 6 }).map((_, i) => (
                                    <motion.div key={i} variants={itemVariants}>
                                        <Skeleton className="w-full h-96 rounded-lg" />
                                    </motion.div>
                                ))
                            ) : (
                                projects.map((project) => (
                                    <motion.div
                                        key={project.id}
                                        variants={itemVariants}
                                        className="group"
                                        onClick={() => handleOpenDialog(project)}
                                    >
                                        <div className="relative w-full h-96 rounded-2xl shadow-lg overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-105">
                                            {project.image_url && (
                                                <Image
                                                    src={project.image_url}
                                                    alt={project[language === 'BG' ? 'title_bg' : 'title_en']}
                                                    fill
                                                    className="object-cover"
                                                    data-ai-hint={project.image_hint}
                                                />
                                            )}
                                            <div className="absolute bottom-0 left-0 w-full h-2/3 bg-gradient-to-t from-black/80 via-black/50 to-transparent"></div>
                                            <div 
                                                className="absolute bottom-0 left-0 w-full h-auto p-5 text-white"
                                                style={{ 
                                                    background: 'linear-gradient(150deg, hsl(var(--primary)) 0%, hsl(var(--accent)) 100%)', 
                                                    clipPath: 'polygon(0 25%, 100% 0, 100% 100%, 0% 100%)' 
                                                }}
                                            >
                                                {project.technologies?.[0] && (
                                                    <div className="absolute -top-5 left-5 h-12 w-12 rounded-lg bg-background/90 backdrop-blur-sm shadow-md flex items-center justify-center">
                                                        <TechIcon tech={project.technologies[0]} className="h-7 w-7 text-primary" />
                                                    </div>
                                                )}
                                                <p className="mt-8 text-sm font-semibold text-primary-foreground/90 line-clamp-2">{project[language === 'BG' ? 'description_bg' : 'description_en']}</p>
                                                <div className="mt-4 flex justify-between items-center">
                                                    <p className="text-xs font-bold text-primary-foreground/70">{t.cardTitle} #{project.id.substring(0, 4)}</p>
                                                    <Button variant="ghost" size="sm" className="h-8 px-3 text-primary-foreground/90 border border-primary-foreground/50 hover:bg-primary-foreground/10">Learn More</Button>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>
                        
                    </motion.div>
                </section>
            </main>
            <Footer socialLinks={[]} />
            {selectedProject && (
              <ProjectDetailsDialog
                project={selectedProject}
                isOpen={!!selectedProject}
                onClose={handleCloseDialog}
                language={language}
                t={t}
                techT={techT}
              />
            )}
        </div>
    );
}

const ProjectDetailsDialog = ({ project, isOpen, onClose, language, t, techT }: { project: Project; isOpen: boolean; onClose: () => void; language: string; t: any, techT: any}) => {

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-3xl p-0">
                <DialogHeader className="p-6 pb-0">
                    <DialogTitle className="text-2xl text-primary">{project[language === 'BG' ? 'title_bg' : 'title_en']}</DialogTitle>
                     <DialogDescription>{project[language === 'BG' ? 'description_bg' : 'description_en']}</DialogDescription>
                </DialogHeader>
                <div className="grid gap-6 p-6">
                    <div>
                        <h4 className="text-lg font-semibold mb-4">{t.gallery}</h4>
                         <Carousel className="w-full">
                            <CarouselContent>
                                {project.gallery?.map((imageUrl, index) => (
                                    <CarouselItem key={index}>
                                        <div className="relative h-64 md:h-80 rounded-lg overflow-hidden">
                                            <Image
                                            src={imageUrl}
                                            alt={`${project.title_bg} - Image ${index + 1}`}
                                            fill
                                            className="object-contain"
                                            />
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                            <CarouselPrevious className="left-2" />
                            <CarouselNext className="right-2" />
                        </Carousel>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4">{t.technologies}</h4>
                        <div className="flex flex-wrap gap-2">
                            {project.technologies?.map(tech => (
                                <Badge key={tech} variant="secondary" className="flex items-center gap-2 text-sm">
                                    <TechIcon tech={tech} className="h-4 w-4" />
                                    <span>{techT[tech as keyof typeof techT] || tech}</span>
                                </Badge>
                            ))}
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
