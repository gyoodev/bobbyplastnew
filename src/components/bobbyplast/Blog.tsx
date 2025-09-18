
import { firestore } from "@/lib/firebase/server";
import { BlogClient } from "./BlogClient";
import type { BlogPost } from "@/lib/types";
import type { Timestamp } from "firebase-admin/firestore";

async function getBlogPosts(): Promise<BlogPost[]> {
    if (!firestore) {
        console.error("Firestore not initialized on the server.");
        return [];
    }
    try {
        const postsSnapshot = await firestore.collection("blog_posts").orderBy("published_at", "desc").get();
        
        if (postsSnapshot.empty) {
            return [];
        }

        const posts = postsSnapshot.docs.map(doc => {
            const data = doc.data();
            const publishedAt = data.published_at as Timestamp;
            return {
                id: doc.id,
                title_en: data.title_en,
                title_bg: data.title_bg,
                content_en: data.content_en,
                content_bg: data.content_bg,
                preview_en: data.preview_en,
                preview_bg: data.preview_bg,
                image_url: data.image_url,
                image_hint: data.image_hint,
                published_at: publishedAt.toDate().toISOString(),
            } as BlogPost;
        });
        return posts;
    } catch (error) {
        console.error("Error fetching blog posts:", error);
        return [];
    }
}

const Blog = async () => {
  const posts = await getBlogPosts();
  return <BlogClient posts={posts} />;
};

export default Blog;
