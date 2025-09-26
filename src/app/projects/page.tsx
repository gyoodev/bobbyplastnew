
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Footer from '@/components/bobbyplast/Footer';
import { useLanguage } from '@/context/language-context';
import { Card } from '@/components/ui/card';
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
                        
                        <motion.div 
                            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                             variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            {loading ? (
                                Array.from({ length: 6 }).map((_, i) => (
                                    <div key={i}>
                                        <Card className="h-[360px]"><Skeleton className="w-full h-full" /></Card>
                                    </div>
                                ))
                            ) : (
                                projects.map((project) => (
                                    <motion.div
                                        key={project.id}
                                        variants={itemVariants}
                                        className="group"
                                        onClick={() => handleOpenDialog(project)}
                                    >
                                        <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 h-[360px] flex flex-col cursor-pointer bg-card">
                                            <div className="relative h-full">
                                                {project.image_url && (
                                                    <Image
                                                        src={project.image_url}
                                                        alt={project.title_bg}
                                                        fill
                                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                                        data-ai-hint={project.image_hint}
                                                    />
                                                )}
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                                                <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                                                    <h3 className="text-2xl font-bold text-white transition-transform duration-300 group-hover:-translate-y-1">
                                                        {project[language === 'BG' ? 'title_bg' : 'title_en']}
                                                    </h3>
                                                    <div className="transition-all duration-300 ease-in-out opacity-0 group-hover:opacity-100 max-h-0 group-hover:max-h-40 group-hover:mt-2">
                                                        <p className="text-sm text-white/90 line-clamp-2">
                                                            {project[language === 'BG' ? 'description_bg' : 'description_en']}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                    </motion.div>
                                ))
                            )}
                        </motion.div>
                        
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
                                            className="object-cover"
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
