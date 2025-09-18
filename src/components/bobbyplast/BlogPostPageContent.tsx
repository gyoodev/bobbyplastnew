
"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Header from '@/components/bobbyplast/Header';
import Footer from '@/components/bobbyplast/Footer';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import type { BlogPost } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';
import { format } from "date-fns";
import { bg, enUS } from "date-fns/locale";

const BlogPostPageContent = ({ post }: { post: BlogPost | null }) => {
    const { language } = useLanguage();
  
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
                             <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <div className="flex items-center gap-1.5">
                                    <Calendar className="h-4 w-4" />
                                    <span>{format(new Date(post.published_at), "PPP", { locale: dateLocale })}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <User className="h-4 w-4" />
                                    <span>BobbyPlast Admin</span>
                                </div>
                             </div>
                        </header>
                        
                        <div 
                            className="prose lg:prose-xl max-w-none text-foreground"
                            dangerouslySetInnerHTML={{ __html: content.replace(/\n/g, '<br />') }}
                        />

                    </article>
                </div>
            </div>
        </main>
        <Footer socialLinks={[]} />
      </div>
    );
  }

export default BlogPostPageContent;
