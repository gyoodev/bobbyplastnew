
"use client";

import { useEffect, useState } from 'react';
import Header from '@/components/bobbyplast/Header';
import Footer from '@/components/bobbyplast/Footer';
import { useLanguage } from '@/context/language-context';
import { translations } from '@/lib/data/translations';
import { firestore } from '@/lib/firebase/client';
import { doc, getDoc } from 'firebase/firestore';
import type { SiteSettings } from '@/lib/types';
import Image from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Dialog, DialogClose, DialogContent, DialogTrigger, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { X } from 'lucide-react';

export default function AboutPage() {
    const { language } = useLanguage();
    const [settings, setSettings] = useState<SiteSettings | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const t = translations[language].aboutPage;

    useGSAP(() => {
        if (!loading) {
            const tl = gsap.timeline();
            tl.fromTo(".about-page-title", { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out" })
              .fromTo(".about-page-content > *", { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.2, duration: 0.8, ease: "power3.out" }, "-=0.5")
              .fromTo(".about-page-gallery-item", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, stagger: 0.1, duration: 0.5, ease: "power3.out" }, "-=0.5");
        }
    }, { dependencies: [loading] });
    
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
                <Header />
                <main className="flex-grow container mx-auto px-4 py-16">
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

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow bg-secondary">
                <div className="container mx-auto px-4 py-12 md:py-24">
                    <div className="text-center mb-12 about-page-title">
                        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">{title || t.title}</h1>
                        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{subtitle || t.subtitle}</p>
                    </div>

                    <div className="max-w-4xl mx-auto prose lg:prose-xl text-foreground mb-12 about-page-content">
                        <p>{p1 || t.p1}</p>
                        <p>{p2 || t.p2}</p>
                    </div>
                    
                    {gallery.length > 0 && (
                        <div className="max-w-6xl mx-auto">
                             <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {gallery.map((url, index) => (
                                    <Dialog key={index} onOpenChange={(isOpen) => !isOpen && setSelectedImage(null)}>
                                        <DialogTrigger asChild>
                                            <div 
                                                className="relative aspect-square rounded-lg overflow-hidden shadow-lg about-page-gallery-item group cursor-pointer"
                                                onClick={() => setSelectedImage(url)}
                                            >
                                                <Image 
                                                    src={url} 
                                                    alt={`About us gallery image ${index + 1}`} 
                                                    fill 
                                                    className="object-cover transition-transform duration-300 group-hover:scale-105" 
                                                />
                                            </div>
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
                        </div>
                    )}
                </div>
            </main>
            <Footer socialLinks={settings?.socialLinks} />
        </div>
    );
};
