
import { notFound } from 'next/navigation';
import BlogPostPageContent from '@/components/bobbyplast/BlogPostPageContent';
import { firestore } from '@/lib/firebase/client';
import { collection, getDocs, Timestamp, query, orderBy } from 'firebase/firestore';
import type { BlogPost } from '@/lib/types';

const slugify = (text: string) => {
    return text.toString().toLowerCase()
        .replace(/\s+/g, '-')           // Replace spaces with -
        .replace(/[^\w\-]+/g, '')       // Remove all non-word chars
        .replace(/\-\-+/g, '-')         // Replace multiple - with single -
        .replace(/^-+/, '')             // Trim - from start of text
        .replace(/-+$/, '');            // Trim - from end of text
}

async function getPost(slug: string): Promise<BlogPost | null> {
    try {
        const q = query(collection(firestore, "blog_posts"), orderBy("published_at", "desc"));
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            return null;
        }

        for (const doc of querySnapshot.docs) {
            const data = doc.data();
            const postSlug = slugify(data.title_en);
            
            if (postSlug === slug) {
                 return { 
                    id: doc.id, 
                    ...data,
                    published_at: (data.published_at as Timestamp).toDate().toISOString()
                } as BlogPost;
            }
        }
        return null;
    } catch (error) {
        console.error("Error fetching blog post:", error);
        return null;
    }
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
    const post = await getPost(params.slug);
  
    if (!post) {
      notFound();
    }
    
    return (
        <BlogPostPageContent post={post} />
    )
}
