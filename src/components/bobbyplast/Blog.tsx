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
import { useEffect, useState } from "react";

// In a real app, this would be an absolute URL from an environment variable
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:9002';

type EnrichedBlogPost = BlogPostType & { 
  preview?: string; 
  translatedTitle?: string; 
  translatedPreview?: string 
};

async function fetchBlogPosts() {
  try {
    const res = await fetch(`${APP_URL}/api/blog`, { cache: 'no-store' });
    if (!res.ok) {
      console.error('Failed to fetch blog posts, status:', res.status);
      return [];
    }
    return res.json();
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return [];
  }
}

const BlogPost = ({ post }: { post: EnrichedBlogPost }) => {
  const { language } = useLanguage();
  const t = translations[language].blog;
  const postImage = PlaceHolderImages.find(p => p.id === post.image);

  const title = language === 'BG' ? post.translatedTitle : post.title;
  const preview = language === 'BG' ? post.translatedPreview : post.preview;

  return (
    <Card className="overflow-hidden group">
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

  useEffect(() => {
    const processPosts = async () => {
        const fetchedPosts: BlogPostType[] = await fetchBlogPosts();

        const postsWithPreviews = await Promise.all(
            fetchedPosts.map(async (post) => {
              try {
                const previewData = await generateBlogPreviews({ title: post.title, content: post.content });
                const translatedTitle = await translateText({ text: post.title, targetLanguage: 'Bulgarian' });
                const translatedPreview = await translateText({ text: previewData.previewText, targetLanguage: 'Bulgarian' });
                
                return { 
                  ...post, 
                  preview: previewData.previewText, 
                  translatedTitle: translatedTitle.translatedText,
                  translatedPreview: translatedPreview.translatedText,
                };
              } catch (error) {
                console.error(`Failed to process post "${post.title}":`, error);
                // Fallback to a simple truncation if AI fails
                return { 
                    ...post, 
                    preview: post.content.substring(0, 120) + '...',
                    translatedTitle: post.title,
                    translatedPreview: post.content.substring(0, 120) + '...',
                };
              }
            })
          );
        setPosts(postsWithPreviews);
    }
    processPosts();
  }, []);
  
  return (
    <section className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">{t.title}</h2>
          <div className="w-16 h-1.5 bg-accent mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => <BlogPost key={post.id} post={post} />)}
        </div>
      </div>
    </section>
  );
};

export default Blog;
