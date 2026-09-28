"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Footer from '@/components/bobbyplast/Footer';
import { useLanguage } from '@/context/language-context';
import type { BlogPost } from "@/lib/types";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs, orderBy, query, Timestamp } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { bg, enUS } from "date-fns/locale";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, BookOpen, Calendar, Eye, Heart, Clock } from "lucide-react";
import anime from "@/lib/anime";

export default function BlogPage() {
    const { language, t: dt } = useLanguage();
    const isBG = language === 'BG';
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

    useEffect(() => {
        anime({
            targets: '.blog-header-anim',
            translateY: [20, 0],
            opacity: [0, 1],
            delay: anime.stagger(100),
            duration: 650,
            easing: 'easeOutCubic',
        });
    }, []);

    useEffect(() => {
        if (!loading && posts.length > 0) {
            anime({
                targets: '.blog-card',
                translateY: [20, 0],
                opacity: [0, 1],
                delay: anime.stagger(60),
                duration: 500,
                easing: 'easeOutCubic',
            });
        }
    }, [loading, posts]);

    const dateLocale = isBG ? bg : enUS;

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <main className="flex-grow pt-24 md:pt-32 pb-24">
                {/* Header */}
                <div className="container mx-auto px-4 max-w-6xl mb-14 text-center">
                    <div className="blog-header-anim inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs md:text-sm font-semibold mb-6">
                        <BookOpen className="w-4 h-4 text-accent" />
                        <span>{dt("Полезни Статии, Експертиза & Съвети")}</span>
                    </div>

                    <h1 className="blog-header-anim text-4xl md:text-6xl font-black tracking-tight mb-4">
                        {dt("Блог &")}{" "}
                        <span className="gradient-text">{dt("Полезни Съвети")}</span>
                    </h1>

                    <p className="blog-header-anim text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
                        {dt("Всичко, което трябва да знаете за избора на дограма, енергийна ефективност, стъклопакети и монтаж.")}
                    </p>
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
                                {dt("Очаквайте скоро нови статии!")}
                            </h3>
                            <p className="text-xs text-muted-foreground mb-6">
                                {dt("Подготвяме полезни ръководства за избор на дограма.")}
                            </p>
                        </div>
                    ) : (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {posts.map((post) => {
                                const title = isBG ? post.title_bg : (post.title_en || dt(post.title_bg));
                                const preview = isBG ? post.preview_bg : (post.preview_en || (post.preview_bg ? dt(post.preview_bg) : undefined));

                                return (
                                    <article 
                                        key={post.id}
                                        className="blog-card group h-full flex flex-col"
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
                                                                3 {dt("мин. четене")}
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
                                                        <span>{dt("Прочети статията")}</span>
                                                        <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground group-hover:translate-x-1 transition-all">
                                                            <ArrowRight className="w-4 h-4" />
                                                        </div>
                                                    </div>
                                                </div>

                                            </div>
                                        </Link>
                                    </article>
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
