

"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Footer from '@/components/bobbyplast/Footer';
import { useLanguage } from '@/context/language-context';
import { translations } from "@/lib/data/translations";
import { motion } from "framer-motion";
import type { Project } from "@/lib/types";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs, orderBy, query, Timestamp } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { TechIcon } from "@/components/bobbyplast/TechIcon";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { bg, enUS } from "date-fns/locale";

export default function ProjectsPage() {
    const { language } = useLanguage();
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);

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
                    } as Project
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
                                    >
                                        <Link href={`/projects/${project.slug}`} className="block">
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
                                                >
                                                    {project.technologies?.[0] && (
                                                        <div className="absolute -top-5 left-5 h-12 w-12 rounded-lg bg-background/90 shadow-md flex items-center justify-center">
                                                            <TechIcon tech={project.technologies[0]} className="h-7 w-7 text-primary" />
                                                        </div>
                                                    )}
                                                    <h3 className="mt-8 text-xl font-bold text-primary-foreground line-clamp-2">{project[language === 'BG' ? 'title_bg' : 'title_en']}</h3>
                                                    <div className="mt-4 flex justify-between items-center">
                                                         <Button variant="ghost" size="sm" className="h-8 px-3 text-primary-foreground/90 border border-primary-foreground/50 hover:bg-primary-foreground/10">{t.learnMore}</Button>
                                                    </div>
                                                </div>
                                            </div>
                                        </Link>
                                    </motion.div>
                                ))
                            )}
                        </div>
                        
                    </motion.div>
                </section>
            </main>
            <Footer socialLinks={[]} />
        </div>
    );
}
