
"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Header from '@/components/bobbyplast/Header';
import Footer from '@/components/bobbyplast/Footer';
import { useLanguage } from '@/context/language-context';
import { Card, CardContent } from '@/components/ui/card';
import { translations } from "@/lib/data/translations";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { BlogPost } from "@/lib/types";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs, orderBy, query, Timestamp } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { bg, enUS } from "date-fns/locale";
import Link from "next/link";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

const slugify = (text: string) => {
    return text.toString().toLowerCase()
        .replace(/\s+/g, '-')           // Replace spaces with -
        .replace(/[^\w\-]+/g, '')       // Remove all non-word chars
        .replace(/\-\-+/g, '-')         // Replace multiple - with single -
        .replace(/^-+/, '')             // Trim - from start of text
        .replace(/-+$/, '');            // Trim - from end of text
}

const BlogPageContent = () => {
    const { language } = useLanguage();
    const t = translations[language].blog;
    const container = useRef(null);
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

    useGSAP(() => {
        gsap.fromTo(".blog-title", 
            { opacity: 0, y: -50 },
            { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
        );
        if (!loading) {
            gsap.fromTo(".blog-card-container",
                { opacity: 0, scale: 0.9, y: 50 },
                {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    duration: 0.5,
                    stagger: 0.1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: ".blog-grid",
                        start: "top 80%",
                        end: "bottom 60%",
                        toggleActions: "play none none none"
                    }
                }
            );
        }
    }, { scope: container, dependencies: [loading] });

    return (
        <div className="flex flex-col min-h-screen" ref={container}>
            <Header />
            <main className="flex-grow">
                <section className="py-16 md:py-24 bg-secondary">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-12 blog-title">
                            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">{t.title}</h1>
                            <div className="w-16 h-1.5 bg-accent mx-auto"></div>
                        </div>
                        
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 blog-grid">
                            {loading ? (
                                Array.from({ length: 6 }).map((_, i) => (
                                    <div key={i} className="blog-card-container">
                                        <Card className="h-[450px]"><CardContent className="p-6"><Skeleton className="w-full h-full" /></CardContent></Card>
                                    </div>
                                ))
                            ) : (
                                posts.map((post) => {
                                    const title = language === 'BG' ? post.title_bg : post.title_en;
                                    const slug = slugify(post.title_en);
                                    const preview = language === 'BG' ? post.preview_bg : post.preview_en;
                                    const dateLocale = language === 'BG' ? bg : enUS;

                                    return (
                                        <div key={post.id} className="blog-card-container">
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
                                        </div>
                                    )
                                })
                            )}
                        </div>
                    </div>
                </section>
            </main>
            <Footer socialLinks={[]} />
        </div>
    );
}


export default function BlogPage() {
    return (
        <BlogPageContent />
    );
}
