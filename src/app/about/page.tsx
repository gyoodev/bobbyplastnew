
"use client";

import { useEffect, useState } from 'react';
import Footer from '@/components/bobbyplast/Footer';
import { useLanguage } from '@/context/language-context';
import { translations } from '@/lib/data/translations';
import { firestore } from '@/lib/firebase/client';
import { doc, getDoc } from 'firebase/firestore';
import type { SiteSettings } from '@/lib/types';
import Image from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';
import { Dialog, DialogClose, DialogContent, DialogTrigger, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { X } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AboutPage() {
    const { language } = useLanguage();
    const [settings, setSettings] = useState<SiteSettings | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const t = translations[language].aboutPage;

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const settingsRef = doc(firestore, 'site_settings', 'config');
                const docSnap = await getDoc(settingsRef);
                if (docSnap.exists()) {
                    setSettings(docSnap.data() as SiteSettings);
                }
            } catch (error) {
                console.error("Failed to fetch site settings:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchSettings();
    }, []);

    const title = language === 'BG' ? settings?.about_page_title_bg : settings?.about_page_title_en;
    const subtitle = language === 'BG' ? settings?.about_page_subtitle_bg : settings?.about_page_subtitle_en;
    const p1 = language === 'BG' ? settings?.about_page_p1_bg : settings?.about_page_p1_en;
    const p2 = language === 'BG' ? settings?.about_page_p2_bg : settings?.about_page_p2_en;
    const gallery = settings?.about_page_gallery || [];

    if (loading) {
        return (
            <div className="flex flex-col min-h-screen">
                <main className="flex-grow pt-20 container mx-auto px-4 py-16">
                     <div className="text-center mb-12">
                        <Skeleton className="h-12 w-2/3 mx-auto mb-4" />
                        <Skeleton className="h-6 w-1/2 mx-auto" />
                     </div>
                     <div className="max-w-4xl mx-auto space-y-6 mb-12">
                        <Skeleton className="h-5 w-full" />
                        <Skeleton className="h-5 w-full" />
                        <Skeleton className="h-5 w-3/4" />
                         <Skeleton className="h-5 w-full" />
                        <Skeleton className="h-5 w-full" />
                     </div>
                     <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {[...Array(6)].map((_, i) => <Skeleton key={i} className="aspect-square w-full" />)}
                     </div>
                </main>
                <Footer socialLinks={[]} />
            </div>
        )
    }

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


    return (
        <div className="flex flex-col min-h-screen">
            <main className="flex-grow pt-20 bg-secondary">
                <motion.div 
                    className="container mx-auto px-4 py-12 md:py-24"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.div className="text-center mb-12" variants={itemVariants}>
                        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">{title || t.title}</h1>
                        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{subtitle || t.subtitle}</p>
                    </motion.div>

                    <motion.div className="max-w-4xl mx-auto prose lg:prose-xl text-foreground mb-12" variants={containerVariants}>
                        <motion.p variants={itemVariants}>{p1 || t.p1}</motion.p>
                        <motion.p variants={itemVariants}>{p2 || t.p2}</motion.p>
                    </motion.div>
                    
                    {gallery.length > 0 && (
                        <motion.div 
                            className="max-w-6xl mx-auto"
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                             <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {gallery.map((url, index) => (
                                    <Dialog key={index} onOpenChange={(isOpen) => !isOpen && setSelectedImage(null)}>
                                        <DialogTrigger asChild>
                                            <motion.div 
                                                className="relative aspect-square rounded-lg overflow-hidden shadow-lg group cursor-pointer"
                                                onClick={() => setSelectedImage(url)}
                                                variants={itemVariants}
                                                whileHover={{ scale: 1.05 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                <Image 
                                                    src={url} 
                                                    alt={`About us gallery image ${index + 1}`} 
                                                    fill 
                                                    className="object-cover" 
                                                />
                                            </motion.div>
                                        </DialogTrigger>
                                        {selectedImage === url && (
                                            <DialogContent className="max-w-5xl w-full p-0 border-0 bg-transparent shadow-none">
                                                <DialogHeader className="sr-only">
                                                    <DialogTitle>Enlarged Image</DialogTitle>
                                                    <DialogDescription>
                                                        A larger view of the selected gallery image.
                                                    </DialogDescription>
                                                </DialogHeader>
                                                 <div className="relative">
                                                     <DialogClose className="absolute -top-10 left-1/2 -translate-x-1/2 z-50 h-9 w-9 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center text-foreground hover:bg-background transition-colors">
                                                        <X className="h-5 w-5" />
                                                        <span className="sr-only">Close</span>
                                                     </DialogClose>
                                                     <div className="relative h-[90vh] w-full">
                                                        <Image src={selectedImage} alt={`Enlarged about us gallery image ${index + 1}`} fill className="object-contain rounded-md" />
                                                     </div>
                                                </div>
                                            </DialogContent>
                                        )}
                                    </Dialog>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </motion.div>
            </main>
            <Footer socialLinks={settings?.socialLinks} />
        </div>
    );
};

    
