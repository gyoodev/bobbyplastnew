"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Footer from '@/components/bobbyplast/Footer';
import { useLanguage } from '@/context/language-context';
import { translations } from "@/lib/data/translations";
import type { BlogPost } from "@/lib/types";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs, orderBy, query, Timestamp } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { bg, enUS } from "date-fns/locale";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, BookOpen, Calendar, Eye, Heart, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function BlogPage() {
    const { language } = useLanguage();
    const isBG = language === 'BG';
    const t = translations[language]?.blog || {
        title: "Блог & Полезни Съвети",
        readMore: "Прочети статията",
    };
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
                        published_at: (data.published_at as Timestamp)?.toDate().toISOString() || new Date().toISOString(),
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

    const dateLocale = isBG ? bg : enUS;

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <main className="flex-grow pt-24 md:pt-32 pb-24">
                {/* Header */}
                <div className="container mx-auto px-4 max-w-6xl mb-14 text-center">
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs md:text-sm font-semibold mb-6"
                    >
                        <BookOpen className="w-4 h-4 text-accent" />
                        <span>{isBG ? "Полезни Статии, Експертиза & Съвети" : "Insights, Expertise & Renovation Tips"}</span>
                    </motion.div>

                    <motion.h1 
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black tracking-tight mb-4"
                    >
                        {isBG ? "Блог & " : "Blog & "}
                        <span className="gradient-text">{isBG ? "Полезни Съвети" : "Insights"}</span>
                    </motion.h1>

                    <motion.p 
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto"
                    >
                        {isBG 
                            ? "Всичко, което трябва да знаете за избора на дограма, енергийна ефективност, стъклопакети и монтаж." 
                            : "Everything you need to know about choosing windows, thermal insulation, glazing systems, and proper installation."}
                    </motion.p>
                </div>

                {/* Posts Grid */}
                <div className="container mx-auto px-4 max-w-6xl">
                    {loading ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {Array.from({ length: 6 }).map((_, i) => (
                                <div key={i} className="rounded-3xl glass-panel-elevated p-3 space-y-4">
                                    <Skeleton className="w-full h-56 rounded-2xl" />
                                    <div className="p-3 space-y-3">
                                        <Skeleton className="h-4 w-1/3" />
                                        <Skeleton className="h-6 w-full" />
                                        <Skeleton className="h-4 w-4/5" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : posts.length === 0 ? (
                        <div className="text-center py-20 glass-panel-elevated rounded-3xl p-12 max-w-md mx-auto">
                            <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                            <h3 className="text-lg font-bold text-foreground mb-2">
                                {isBG ? "Очаквайте скоро нови статии!" : "New articles coming soon!"}
                            </h3>
                            <p className="text-xs text-muted-foreground mb-6">
                                {isBG ? "Подготвяме полезни ръководства за избор на дограма." : "We are preparing in-depth guides for window selection."}
                            </p>
                        </div>
                    ) : (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {posts.map((post, idx) => {
                                const title = isBG ? post.title_bg : post.title_en;
                                const preview = isBG ? post.preview_bg : post.preview_en;

                                return (
                                    <motion.article 
                                        key={post.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.4, delay: idx * 0.05 }}
                                        className="group h-full flex flex-col"
                                    >
                                        <Link href={`/blog/${post.slug}`} className="flex flex-col h-full">
                                            <div className="flex flex-col h-full rounded-3xl overflow-hidden glass-panel-elevated border border-border/50 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500">
                                                
                                                {/* Image */}
                                                <div className="relative h-60 w-full overflow-hidden bg-muted">
                                                    {post.image_url ? (
                                                        <Image
                                                            src={post.image_url}
                                                            alt={title}
                                                            fill
                                                            className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                                                            data-ai-hint={post.image_hint}
                                                        />
                                                    ) : (
                                                        <div className="w-full h-full bg-slate-900 flex items-center justify-center text-slate-700">
                                                            <BookOpen className="w-12 h-12" />
                                                        </div>
                                                    )}
                                                    
                                                    {/* Floating Date Chip */}
                                                    <div className="absolute top-4 left-4 h-7 px-3 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-xs font-semibold flex items-center gap-1.5">
                                                        <Calendar className="w-3.5 h-3.5 text-accent" />
                                                        <span>{format(new Date(post.published_at), "dd MMM yyyy", { locale: dateLocale })}</span>
                                                    </div>
                                                </div>

                                                {/* Content */}
                                                <div className="p-6 flex flex-col flex-grow justify-between">
                                                    <div>
                                                        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                                                            <span className="flex items-center gap-1">
                                                                <Eye className="w-3.5 h-3.5" />
                                                                {post.view_count || 0}
                                                            </span>
                                                            <span className="flex items-center gap-1">
                                                                <Heart className="w-3.5 h-3.5 text-red-500" />
                                                                {post.like_count || 0}
                                                            </span>
                                                            <span className="flex items-center gap-1">
                                                                <Clock className="w-3.5 h-3.5" />
                                                                3 {isBG ? "мин. четене" : "min read"}
                                                            </span>
                                                        </div>

                                                        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-3">
                                                            {title}
                                                        </h3>

                                                        {preview && (
                                                            <p className="text-xs md:text-sm text-muted-foreground line-clamp-3 leading-relaxed mb-4">
                                                                {preview}
                                                            </p>
                                                        )}
                                                    </div>

                                                    <div className="pt-4 border-t border-border/40 flex items-center justify-between text-xs font-semibold text-accent">
                                                        <span>{t.readMore || (isBG ? "Прочети статията" : "Read more")}</span>
                                                        <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground group-hover:translate-x-1 transition-all">
                                                            <ArrowRight className="w-4 h-4" />
                                                        </div>
                                                    </div>
                                                </div>

                                            </div>
                                        </Link>
                                    </motion.article>
                                );
                            })}
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
}
