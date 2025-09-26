
"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import type { Project } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';
import { Badge } from '../ui/badge';
import { TechIcon } from './TechIcon';
import { translations } from '@/lib/data/translations';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../ui/carousel';

const ProjectPageContent = ({ project }: { project: Project | null }) => {
    const { language } = useLanguage();
    const t = translations[language].projects;
    const techT = translations[language].technologies;
  
    if (!project) {
        return (
            <main className="flex-grow">
                <div className="container mx-auto px-4 py-12">
                    <Skeleton className="h-10 w-40 mb-8" />
                    <Skeleton className="h-96 w-full mb-8" />
                    <div className="space-y-4">
                        <Skeleton className="h-12 w-2/3" />
                        <Skeleton className="h-6 w-1/4" />
                        <Skeleton className="h-5 w-full" />
                        <Skeleton className="h-5 w-full" />
                        <Skeleton className="h-5 w-4/5" />
                    </div>
                </div>
            </main>
        )
    }

    const title = language === 'BG' ? project.title_bg : project.title_en;
    const description = language === 'BG' ? project.description_bg : project.description_en;
    
    return (
        <main className="flex-grow py-16 md:py-24">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-8">
                        <Button asChild variant="outline" size="sm">
                            <Link href="/projects" className="inline-flex items-center gap-2">
                                <ArrowLeft className="h-4 w-4" />
                                {language === 'BG' ? 'Към проектите' : 'Back to Projects'}
                            </Link>
                        </Button>
                    </div>

                    <article>
                         <header className="mb-8">
                             <h1 className="text-3xl md:text-5xl font-extrabold text-primary mb-4 leading-tight">{title}</h1>
                             <p className="text-lg text-muted-foreground">{description}</p>
                        </header>
                        
                        {project.gallery && project.gallery.length > 0 && (
                             <div className="mb-8">
                                <h4 className="text-2xl font-semibold mb-4">{t.gallery}</h4>
                                <Carousel className="w-full">
                                    <CarouselContent>
                                        {project.gallery?.map((imageUrl, index) => (
                                            <CarouselItem key={index}>
                                                <div className="relative h-64 md:h-96 rounded-lg overflow-hidden">
                                                    <Image
                                                    src={imageUrl}
                                                    alt={`${title} - Image ${index + 1}`}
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
                        )}

                        {project.technologies && project.technologies.length > 0 && (
                            <div>
                                <h4 className="text-2xl font-semibold mb-4">{t.technologies}</h4>
                                <div className="flex flex-wrap gap-2">
                                    {project.technologies?.map(tech => (
                                        <Badge key={tech} variant="secondary" className="flex items-center gap-2 text-sm">
                                            <TechIcon tech={tech} className="h-4 w-4" />
                                            <span>{techT[tech as keyof typeof techT] || tech}</span>
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        )}

                    </article>
                </div>
            </div>
        </main>
    );
  }

export default ProjectPageContent;
