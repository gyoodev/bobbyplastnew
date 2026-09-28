"use client";

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, Calendar, User, Eye, Heart, Clock, Sparkles, Share2, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import type { BlogPost } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';
import { format } from "date-fns";
import { bg, enUS } from "date-fns/locale";
import { doc, updateDoc, increment } from 'firebase/firestore';
import { firestore } from '@/lib/firebase/client';
import { useToast } from '@/hooks/use-toast';
import { translations } from '@/lib/data/translations';
import { Badge } from '../ui/badge';
import { motion } from 'framer-motion';

const BlogPostPageContent = ({ post: initialPost }: { post: BlogPost | null }) => {
    const { language } = useLanguage();
    const isBG = language === 'BG';
    const t = translations[language]?.blogPostPage || {
        backToBlog: "Към всички статии",
        author: "Екип BobbyPlast",
        like: "Харесай статията",
        liked: "Харесано",
        likeToast: {
            title: "Благодарим!",
            description: "Вашият глас беше отчетен.",
        }
    };
    const { toast } = useToast();
    const [post, setPost] = useState(initialPost);
    const [isLiked, setIsLiked] = useState(false);

    useEffect(() => {
        if (post?.id) {
            // Increment view count
            const postRef = doc(firestore, 'blog_posts', post.id);
            updateDoc(postRef, {
                view_count: increment(1)
            }).then(() => {
                setPost(currentPost => currentPost ? { ...currentPost, view_count: (currentPost.view_count || 0) + 1 } : null);
            }).catch(err => console.error("Failed to increment view count", err));

            // Check if liked in localStorage
            try {
                const likedPosts = JSON.parse(localStorage.getItem('likedBlogPosts') || '[]');
                if (likedPosts.includes(post.id)) {
                    setIsLiked(true);
                }
            } catch (e) {}
        }
    }, [post?.id]);
  
    const handleLike = async () => {
        if (!post || isLiked) return;

        const postRef = doc(firestore, 'blog_posts', post.id);
        try {
            await updateDoc(postRef, {
                like_count: increment(1)
            });
            
            setPost(currentPost => currentPost ? { ...currentPost, like_count: (currentPost.like_count || 0) + 1 } : null);
            setIsLiked(true);

            const likedPosts = JSON.parse(localStorage.getItem('likedBlogPosts') || '[]');
            localStorage.setItem('likedBlogPosts', JSON.stringify([...likedPosts, post.id]));
            
            toast({
                title: t.likeToast.title,
                description: t.likeToast.description,
            });

        } catch (error) {
            console.error("Failed to increment like count", error);
            toast({
                variant: 'destructive',
                title: 'Грешка',
                description: 'Възникна проблем при гласуването.',
            });
        }
    };

    if (!post) {
        return (
            <main className="flex-grow py-16">
                <div className="container mx-auto px-4 max-w-4xl">
                    <Skeleton className="h-10 w-40 mb-8 rounded-xl" />
                    <Skeleton className="h-[400px] w-full mb-8 rounded-3xl" />
                    <div className="space-y-4">
                        <Skeleton className="h-12 w-3/4" />
                        <Skeleton className="h-6 w-1/4" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                    </div>
                </div>
            </main>
        );
    }

    const title = isBG ? post.title_bg : post.title_en;
    const content = isBG ? post.content_bg : post.content_en;
    const dateLocale = isBG ? bg : enUS;
    
    return (
        <main className="flex-grow py-12 md:py-20 bg-background">
            <div className="container mx-auto px-4 max-w-4xl">
                
                {/* Back Link */}
                <div className="mb-8">
                    <Button asChild variant="outline" size="sm" className="rounded-xl border-border/60 hover:bg-muted">
                        <Link href="/blog" className="inline-flex items-center gap-2 text-xs font-semibold">
                            <ArrowLeft className="h-4 w-4" />
                            {t.backToBlog || (isBG ? '← Към всички статии' : '← Back to Blog')}
                        </Link>
                    </Button>
                </div>

                <article className="space-y-8">
                    
                    {/* Header */}
                    <header className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="outline" className="rounded-full px-3 py-1 bg-primary/10 border-primary/20 text-primary text-xs font-semibold">
                                <Sparkles className="w-3.5 h-3.5 mr-1 text-accent" />
                                {isBG ? "Експертно Ръководство" : "Expert Guide"}
                            </Badge>
                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" />
                                3 {isBG ? "мин. четене" : "min read"}
                            </span>
                        </div>

                        <h1 className="text-3xl md:text-5xl font-black text-foreground tracking-tight leading-tight">
                            {title}
                        </h1>

                        {/* Author & Meta Bar */}
                        <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-border/50 text-xs text-muted-foreground">
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                                        BP
                                    </div>
                                    <span className="font-semibold text-foreground">{t.author}</span>
                                </div>

                                <div className="flex items-center gap-1.5">
                                    <Calendar className="h-4 w-4 text-accent" />
                                    <span>{format(new Date(post.published_at), "dd MMMM yyyy", { locale: dateLocale })}</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-1.5">
                                    <Eye className="h-4 w-4" />
                                    <span>{post.view_count || 0} {isBG ? "прегледа" : "views"}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <Heart className="h-4 w-4 text-red-500" />
                                    <span>{post.like_count || 0}</span>
                                </div>
                            </div>
                        </div>
                    </header>

                    {/* Featured Image */}
                    {post.image_url && (
                        <div className="relative h-72 md:h-[460px] rounded-3xl overflow-hidden shadow-2xl border border-border/50 bg-muted">
                            <Image
                                src={post.image_url}
                                alt={title}
                                fill
                                priority
                                className="object-cover"
                                data-ai-hint={post.image_hint}
                            />
                        </div>
                    )}

                    {/* Post Content */}
                    <div 
                        className="prose prose-lg dark:prose-invert max-w-none text-foreground/90 leading-relaxed pt-4"
                        dangerouslySetInnerHTML={{ __html: content ? content.replace(/\n/g, '<br />') : '' }}
                    />

                    {/* Likes and Interaction Footer */}
                    <div className="pt-8 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="text-xs text-muted-foreground text-center sm:text-left">
                            <p className="font-semibold text-foreground">{isBG ? "Хареса ли ви статията?" : "Did you find this helpful?"}</p>
                            <p>{isBG ? "Подкрепете нашата редакция с един лайк." : "Support our editorial team with a like."}</p>
                        </div>

                        <Button 
                            onClick={handleLike} 
                            disabled={isLiked}
                            className={`rounded-2xl px-6 h-12 font-bold shadow-md transition-all gap-2 ${
                                isLiked 
                                    ? "bg-red-500/10 text-red-500 border border-red-500/30" 
                                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                            }`}
                        >
                            <Heart className={`h-5 w-5 transition-transform ${isLiked ? 'fill-red-500 text-red-500 scale-110' : ''}`} />
                            <span>{isLiked ? t.liked : t.like} ({post.like_count || 0})</span>
                        </Button>
                    </div>

                    {/* Bottom CTA Card */}
                    <div className="p-8 rounded-3xl border border-primary/30 bg-gradient-to-br from-card via-background to-primary/10 shadow-xl mt-12 flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div className="space-y-1 text-center sm:text-left">
                            <h4 className="text-xl font-bold text-foreground">
                                {isBG ? "Имате въпроси за вашия проект?" : "Have questions about your project?"}
                            </h4>
                            <p className="text-xs text-muted-foreground">
                                {isBG 
                                    ? "Нашите консултанти ще изготвят персонализирана калкулация за нуждите на вашия имот." 
                                    : "Our technical experts will prepare a customized proposal tailored to your property."}
                            </p>
                        </div>
                        <Button asChild size="lg" className="rounded-xl font-bold bg-primary text-primary-foreground shadow-md gap-2 flex-shrink-0">
                            <Link href="/calculator">
                                <span>{isBG ? "Калкулатор за Дограма" : "Open Calculator"}</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </Button>
                    </div>

                </article>
            </div>
        </main>
    );
};

export default BlogPostPageContent;
