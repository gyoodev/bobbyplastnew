
"use client";

import { useAdmin } from "@/context/admin-context";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { useEffect, useState } from "react";
import { BlogPostForm } from "@/components/bobbyplast/BlogPostForm";
import { doc, getDoc, Timestamp } from "firebase/firestore";
import { firestore } from "@/lib/firebase/client";
import { Skeleton } from "@/components/ui/skeleton";
import type { BlogPost } from "@/lib/types";
import { useParams } from "next/navigation";

export default function EditBlogPostPage() {
    const { setPageTitle } = useAdmin();
    const { language } = useLanguage();
    const t = translations[language].adminBlog;
    const [post, setPost] = useState<BlogPost | null>(null);
    const [loading, setLoading] = useState(true);
    const params = useParams();

    useEffect(() => {
        setPageTitle(t.dialog.editTitle);
    }, [language, setPageTitle, t.dialog.editTitle]);

    useEffect(() => {
        const fetchPost = async () => {
            const postId = params.id as string;
            if (!postId) {
                setLoading(false);
                return;
            }

            try {
                const docRef = doc(firestore, "blog_posts", postId);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    const data = docSnap.data();
                    setPost({ 
                        id: docSnap.id, 
                        ...data,
                        published_at: (data.published_at as Timestamp).toDate().toISOString()
                    } as BlogPost);
                } else {
                    console.error("No such post!");
                }
            } catch (error) {
                console.error("Failed to fetch blog post:", error);
            } finally {
                setLoading(false);
            }
        };
        
        fetchPost();
    }, [params]);

    if (loading) {
        return (
            <div className="p-4 sm:p-6 md:p-8 max-w-2xl mx-auto space-y-6">
                <Skeleton className="h-96 w-full" />
                <div className="flex justify-end">
                    <Skeleton className="h-12 w-24" />
                </div>
            </div>
        );
    }

    if (!post) {
        return <div className="p-8 text-center">Blog post not found.</div>;
    }

    return (
        <div className="p-4 sm:p-6 md:p-8">
            <div className="max-w-2xl mx-auto">
                <BlogPostForm post={post} />
            </div>
        </div>
    );
}
