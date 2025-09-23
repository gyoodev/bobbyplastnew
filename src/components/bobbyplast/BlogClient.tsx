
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

const BlogPost = ({ post }: { post: BlogPostType }) => {
  const { language } = useLanguage();
  const t = translations[language].blog;
  
  const title = language === 'BG' ? post.title_bg : post.title_en;
  const slug = post.slug;
  const preview = language === 'BG' ? post.preview_bg : post.preview_en;
  const dateLocale = language === 'BG' ? bg : enUS;

  return (
    <Card className="overflow-hidden group">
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
      <CardContent className="p-6">
        <p className="text-sm text-muted-foreground mb-2">{format(new Date(post.published_at), "PPP", { locale: dateLocale })}</p>
        <h3 className="text-xl font-bold text-primary mb-3 h-14 overflow-hidden">{title}</h3>
        <p className="text-muted-foreground mb-4 h-24 overflow-hidden">{preview}</p>
        <Button asChild variant="link" className="p-0 text-accent font-semibold">
          <Link href={`/blog/${slug}`}>{t.readMore}</Link>
        </Button>
      </CardContent>
    </Card>
  );
}


export const BlogClient = () => {
  const { language } = useLanguage();
  const t = translations[language].blog;
  const [posts, setPosts] = useState<BlogPostType[]>([]);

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
            } as BlogPostType;
        });
        setPosts(postsData);
      } catch (error) {
        console.error("Error fetching blog posts:", error);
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
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  if (!posts || posts.length === 0) {
    return null; // Don't render anything if there are no posts
  }

  return (
    <motion.section 
      className="py-16 md:py-24 bg-secondary"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-12" variants={itemVariants}>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">{t.title}</h2>
          <div className="w-16 h-1.5 bg-accent mx-auto"></div>
        </motion.div>
        <motion.div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" variants={containerVariants}>
          {posts.map((post) => (
             <motion.div key={post.id} variants={itemVariants}>
                <BlogPost post={post} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};
