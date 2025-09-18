
import { firestore } from "@/lib/firebase/server";
import { BlogClient } from "./BlogClient";
import type { BlogPost } from "@/lib/types";
import { Timestamp } from "firebase-admin/firestore";

async function getBlogPosts() {
    if (!firestore) {
        return [];
    }
    try {
        const postsSnapshot = await firestore.collection("blog_posts").orderBy("published_at", "desc").get();
        const posts = postsSnapshot.docs.map(doc => {
            const data = doc.data();
            return {
                id: doc.id,
                ...data,
                // Make sure published_at is a string
                published_at: (data.published_at as Timestamp).toDate().toISOString(),
            }
        }) as BlogPost[];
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
