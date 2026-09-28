"use client";

import Image from "next/image";
import Link from "next/link";
import type { BlogPost as BlogPostType } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { bg, enUS } from "date-fns/locale";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs, orderBy, query, Timestamp } from "firebase/firestore";
import { ArrowRight, BookOpen, Calendar, Newspaper } from "lucide-react";
import { Badge } from "../ui/badge";

const BlogPost = ({ post }: { post: BlogPostType }) => {
  const { language } = useLanguage();
  const t = translations[language].blog;

  const title = language === 'BG' ? post.title_bg : (post.title_en || post.title_bg);
  const preview = language === 'BG' ? post.preview_bg : (post.preview_en || post.preview_bg);
  const dateLocale = language === 'BG' ? bg : enUS;

  return (
    <Card className="rounded-3xl border border-border/80 bg-card overflow-hidden shadow-sm hover:shadow-xl hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group h-full">
      <div>
        <div className="relative h-60 overflow-hidden bg-muted">
          {post.image_url ? (
            <Image
              src={post.image_url}
              alt={title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              data-ai-hint={post.image_hint}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary">
              <Newspaper className="h-12 w-12" />
            </div>
          )}

          <div className="absolute top-4 left-4 z-10">
            <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-semibold flex items-center gap-1.5 shadow-md">
              <Calendar className="h-3 w-3 text-sky-400" />
              <span>{format(new Date(post.published_at), "PPP", { locale: dateLocale })}</span>
            </span>
          </div>
        </div>

        <CardContent className="p-6 space-y-3">
          <h3 className="text-xl font-bold text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
            {preview}
          </p>
        </CardContent>
      </div>

      <div className="px-6 pb-6 pt-0">
        <Button
          asChild
          variant="link"
          className="p-0 text-primary font-bold text-sm gap-1.5 hover:no-underline group/btn"
        >
          <Link href={`/blog/${post.slug}`}>
            <span>{t.readMore}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
          </Link>
        </Button>
      </div>
    </Card>
  );
};

export const BlogClient = () => {
  const { language } = useLanguage();
  const t = translations[language].blog;
  const [posts, setPosts] = useState<BlogPostType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const q = query(collection(firestore, "blog_posts"), orderBy("published_at", "desc"));
        const querySnapshot = await getDocs(q);
        const postsData = querySnapshot.docs.map(doc => {
          const data = doc.data();
          let pubDate = new Date().toISOString();
          if (data.published_at instanceof Timestamp) {
            pubDate = data.published_at.toDate().toISOString();
          } else if (data.published_at) {
            pubDate = new Date(data.published_at).toISOString();
          }
          return {
            id: doc.id,
            ...data,
            published_at: pubDate,
          } as BlogPostType;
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

  if (!loading && (!posts || posts.length === 0)) {
    return null;
  }

  return (
    <section className="py-20 md:py-32 bg-muted/20 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
            <BookOpen className="h-3.5 w-3.5" />
            <span>{language === 'BG' ? 'Блог и Статии' : 'Blog & Insights'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            {t.title}
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {language === 'BG'
              ? 'Полезни съвети за избор на дограма, енергийна ефективност и актуални архитектурни тенденции.'
              : 'Expert tips on window selection, thermal efficiency, and modern architectural solutions.'}
          </p>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-96 rounded-3xl bg-muted/60 animate-pulse border border-border/60" />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <div key={post.id}>
                <BlogPost post={post} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
