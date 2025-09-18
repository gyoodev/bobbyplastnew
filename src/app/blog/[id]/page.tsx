
import { notFound } from 'next/navigation';
import BlogPostPageContent from '@/components/bobbyplast/BlogPostPageContent';
import { firestore } from '@/lib/firebase/client';
import { doc, getDoc, Timestamp } from 'firebase/firestore';
import type { BlogPost } from '@/lib/types';


async function getPost(id: string): Promise<BlogPost | null> {
    try {
        const docRef = doc(firestore, "blog_posts", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            const data = docSnap.data();
            return { 
                id: docSnap.id, 
                ...data,
                published_at: (data.published_at as Timestamp).toDate().toISOString()
            } as BlogPost;
        }
        return null;
    } catch (error) {
        console.error("Error fetching blog post:", error);
        return null;
    }
}

export default async function BlogPostPage({ params }: { params: { id: string } }) {
    const post = await getPost(params.id);
  
    if (!post) {
      notFound();
    }
    
    return (
        <BlogPostPageContent post={post} />
    )
}
