
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Footer from '@/components/bobbyplast/Footer';
import { useLanguage } from '@/context/language-context';
import { Card, CardContent } from '@/components/ui/card';
import { translations } from "@/lib/data/translations";
import { motion } from 'framer-motion';
import type { BlogPost } from "@/lib/types";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs, orderBy, query, Timestamp } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { bg, enUS } from "date-fns/locale";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function BlogPage() {
    const { language } = useLanguage();
    const t = translations[language].blog;
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const q = query(collection(firestore, "blog_posts"), orderBy("published_at", "desc"));
                const querySnapshot = await getDocs(q);
                const postsData = querySnapshot.docs.map(doc => {
                    const data = doc.data();
                    return {
                        id: doc.id,
                        ...data,
                        published_at: (data.published_at as Timestamp).toDate().toISOString(),
                    } as BlogPost;
                });
                setPosts(postsData);
            } catch (error) {
                console.error("Error fetching blog posts:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchPosts();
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
                            <div className="w-16 h-1.5 bg-accent mx-auto"></div>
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
                                        <Card className="h-[450px]"><CardContent className="p-6"><Skeleton className="w-full h-full" /></CardContent></Card>
                                    </div>
                                ))
                            ) : (
                                posts.map((post) => {
                                    const title = language === 'BG' ? post.title_bg : post.title_en;
                                    const slug = post.slug;
                                    const preview = language === 'BG' ? post.preview_bg : post.preview_en;
                                    const dateLocale = language === 'BG' ? bg : enUS;

                                    return (
                                        <motion.div key={post.id} variants={itemVariants}>
                                            <Card className="overflow-hidden group h-full flex flex-col">
                                                <div className="relative h-56 overflow-hidden">
                                                    {post.image_url && (
                                                    <Image
                                                        src={post.image_url}
                                                        alt={title}
                                                        fill
                                                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                                                        data-ai-hint={post.image_hint}
                                                    />
                                                    )}
                                                </div>
                                                <CardContent className="p-6 flex flex-col flex-grow">
                                                    <p className="text-sm text-muted-foreground mb-2">{format(new Date(post.published_at), "PPP", { locale: dateLocale })}</p>
                                                    <h3 className="text-xl font-bold text-primary mb-3 h-14 overflow-hidden">{title}</h3>
                                                    <p className="text-muted-foreground mb-4 h-24 overflow-hidden flex-grow">{preview}</p>
                                                    <Button asChild variant="link" className="p-0 text-accent font-semibold self-start">
                                                        <Link href={`/blog/${slug}`}>{t.readMore}</Link>
                                                    </Button>
                                                </CardContent>
                                            </Card>
                                        </motion.div>
                                    )
                                })
                            )}
                        </motion.div>
                    </motion.div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
