
import { notFound } from 'next/navigation';
import BlogPostPageContent from '@/components/bobbyplast/BlogPostPageContent';
import { firestore } from '@/lib/firebase/client';
import { collection, getDocs, Timestamp, query, where } from 'firebase/firestore';
import type { BlogPost } from '@/lib/types';
import Footer from '@/components/bobbyplast/Footer';

async function getPost(slug: string): Promise<BlogPost | null> {
    try {
        const postsRef = collection(firestore, "blog_posts");
        const q = query(postsRef, where("slug", "==", slug));
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            return null;
        }

        const doc = querySnapshot.docs[0];
        const data = doc.data();

        // Convert Timestamp to a serializable format (ISO string)
        const publishedAt = (data.published_at as Timestamp)?.toDate().toISOString();

        return { 
            id: doc.id, 
            ...data,
            published_at: publishedAt || new Date().toISOString()
        } as BlogPost;

    } catch (error) {
        console.error("Error fetching blog post:", error);
        return null;
    }
}

// Ensure metadata is serializable
export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);
  if (!post) {
    return {
      title: 'Post Not Found'
    }
  }
  return {
    title: post.title_en,
    description: post.preview_en,
  }
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
    const post = await getPost(params.slug);
  
    if (!post) {
      notFound();
    }
    
    return (
        <div className="flex flex-col min-h-screen">
            <main className="flex-grow pt-20">
                <BlogPostPageContent post={post} />
            </main>
            <Footer socialLinks={[]} />
        </div>
    )
}
