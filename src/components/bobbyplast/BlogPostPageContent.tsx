

"use client";

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Header from '@/components/bobbyplast/Header';
import Footer from '@/components/bobbyplast/Footer';
import { ArrowLeft, Calendar, User, Eye, Heart } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import type { BlogPost } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';
import { format } from "date-fns";
import { bg, enUS } from "date-fns/locale";
import { doc, getDoc, updateDoc, increment } from 'firebase/firestore';
import { firestore } from '@/lib/firebase/client';
import { useToast } from '@/hooks/use-toast';

const BlogPostPageContent = ({ post: initialPost }: { post: BlogPost | null }) => {
    const { language } = useLanguage();
    const { toast } = useToast();
    const [post, setPost] = useState(initialPost);
    const [isLiked, setIsLiked] = useState(false);

    useEffect(() => {
        if (post) {
            // Increment view count
            const postRef = doc(firestore, 'blog_posts', post.id);
            updateDoc(postRef, {
                view_count: increment(1)
            }).then(() => {
                setPost(currentPost => currentPost ? { ...currentPost, view_count: (currentPost.view_count || 0) + 1 } : null);
            }).catch(err => console.error("Failed to increment view count", err));

            // Check if liked
            const likedPosts = JSON.parse(localStorage.getItem('likedBlogPosts') || '[]');
            if (likedPosts.includes(post.id)) {
                setIsLiked(true);
            }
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
                title: language === 'BG' ? 'Благодарим ви!' : 'Thank you!',
                description: language === 'BG' ? 'Радваме се, че статията ви е харесала.' : 'We are glad you liked the article.',
            });

        } catch (error) {
            console.error("Failed to increment like count", error);
            toast({
                variant: 'destructive',
                title: 'Error',
                description: 'Failed to register like.',
            });
        }
    };


    if (!post) {
        return (
             <div className="flex flex-col min-h-screen">
                <Header />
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
                <Footer socialLinks={[]} />
            </div>
        )
    }

    const title = language === 'BG' ? post.title_bg : post.title_en;
    const content = language === 'BG' ? post.content_bg : post.content_en;
    const dateLocale = language === 'BG' ? bg : enUS;
    
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow py-16 md:py-24">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-8">
                        <Button asChild variant="outline" size="sm">
                            <Link href="/blog" className="inline-flex items-center gap-2">
                                <ArrowLeft className="h-4 w-4" />
                                Back to Blog
                            </Link>
                        </Button>
                    </div>

                    <article>
                        {post.image_url && (
                             <div className="relative h-64 md:h-96 rounded-lg overflow-hidden shadow-lg mb-8">
                                <Image
                                    src={post.image_url}
                                    alt={title}
                                    fill
                                    className="object-cover"
                                    data-ai-hint={post.image_hint}
                                    priority
                                />
                            </div>
                        )}

                        <header className="mb-8">
                             <h1 className="text-3xl md:text-5xl font-extrabold text-primary mb-4 leading-tight">{title}</h1>
                             <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                                <div className="flex items-center gap-1.5">
                                    <Calendar className="h-4 w-4" />
                                    <span>{format(new Date(post.published_at), "PPP", { locale: dateLocale })}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <User className="h-4 w-4" />
                                    <span>BobbyPlast Admin</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <Eye className="h-4 w-4" />
                                    <span>{post.view_count || 0}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <Heart className="h-4 w-4" />
                                    <span>{post.like_count || 0}</span>
                                </div>
                             </div>
                        </header>
                        
                        <div 
                            className="prose lg:prose-xl max-w-none text-foreground mb-8"
                            dangerouslySetInnerHTML={{ __html: content.replace(/\n/g, '<br />') }}
                        />

                        <div className="flex justify-end">
                            <Button onClick={handleLike} disabled={isLiked}>
                                <Heart className={`mr-2 h-4 w-4 ${isLiked ? 'fill-destructive text-destructive' : ''}`} />
                                {isLiked ? (language === 'BG' ? 'Харесано' : 'Liked') : (language === 'BG' ? 'Харесай' : 'Like')}
                            </Button>
                        </div>

                    </article>
                </div>
            </div>
        </main>
        <Footer socialLinks={[]} />
      </div>
    );
  }

export default BlogPostPageContent;
