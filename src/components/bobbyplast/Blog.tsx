"use client";

import Image from "next/image";
import Link from "next/link";
import { generateBlogPreviews } from "@/ai/flows/generate-blog-previews";
import { translateText } from "@/ai/flows/translate-text";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { BlogPost as BlogPostType } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { useEffect, useState, useRef } from "react";
import { blogPosts } from "@/lib/data/blog";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


type EnrichedBlogPost = BlogPostType & { 
  preview?: string;
  translatedTitle?: string;
  translatedContent?: string;
};

const BlogPost = ({ post }: { post: EnrichedBlogPost }) => {
  const { language } = useLanguage();
  const t = translations[language].blog;
  const postImage = PlaceHolderImages.find(p => p.id === post.image);

  const isBG = language === 'BG';
  const title = isBG ? post.translatedTitle : post.title;
  const preview = isBG ? post.preview : post.preview; // Preview is already generated

  return (
    <Card className="overflow-hidden group blog-card">
       <div className="relative h-56 overflow-hidden">
          {postImage && (
          <Image
              src={postImage.imageUrl}
              alt={post.title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
              data-ai-hint={post.imageHint}
          />
          )}
      </div>
      <CardContent className="p-6">
        <p className="text-sm text-muted-foreground mb-2">{post.date}</p>
        <h3 className="text-xl font-bold text-primary mb-3 h-14 overflow-hidden">{title}</h3>
        <p className="text-muted-foreground mb-4 h-24 overflow-hidden">{preview}</p>
        <Button asChild variant="link" className="p-0 text-accent font-semibold">
          <Link href="#">{t.readMore}</Link>
        </Button>
      </CardContent>
    </Card>
  );
}


const Blog = () => {
  const { language } = useLanguage();
  const t = translations[language].blog;
  const [posts, setPosts] = useState<EnrichedBlogPost[]>([]);
  const container = useRef(null);

  useGSAP(() => {
    gsap.fromTo(".blog-title", { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".blog-title", start: "top 80%" } });
    gsap.fromTo(".blog-card", { opacity: 0, y: 50 }, { opacity: 1, y: 0, stagger: 0.2, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".blog-grid", start: "top 80%" } });
  }, { scope: container, dependencies: [posts] });

  useEffect(() => {
    const processPosts = async () => {
        const fetchedPosts: BlogPostType[] = blogPosts;

        const postsWithPreviews = await Promise.all(
            fetchedPosts.map(async (post) => {
              try {
                const previewData = await generateBlogPreviews({ title: post.title, content: post.content });
                
                let translatedTitle = post.title;
                let translatedContent = post.content;

                if (language === 'BG') {
                    try {
                        const titleTranslation = await translateText({ text: post.title, targetLang: 'BG' });
                        translatedTitle = titleTranslation.translatedText;
                    } catch (e) {
                        console.error('Title translation failed, falling back.', e);
                    }
                }

                return { 
                  ...post, 
                  preview: previewData.previewText,
                  translatedTitle,
                  translatedContent
                };
              } catch (error) {
                console.error(`Failed to process post "${post.title}":`, error);
                // Fallback to a simple truncation if AI fails
                return { 
                    ...post, 
                    preview: post.content.substring(0, 120) + '...',
                    translatedTitle: post.title,
                    translatedContent: post.content,
                };
              }
            })
          );
        setPosts(postsWithPreviews);
    }
    processPosts();
  }, [language]);
  
  return (
    <section className="py-16 md:py-24 bg-secondary" ref={container}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 blog-title">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">{t.title}</h2>
          <div className="w-16 h-1.5 bg-accent mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 blog-grid">
          {posts.map((post) => <BlogPost key={post.id} post={post} />)}
        </div>
      </div>
    </section>
  );
};

export default Blog;
