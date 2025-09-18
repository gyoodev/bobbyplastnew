
"use client";

import { useAdmin } from "@/context/admin-context";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { useEffect } from "react";
import { BlogPostForm } from "@/components/bobbyplast/BlogPostForm";

export default function NewBlogPostPage() {
    const { setPageTitle } = useAdmin();
    const { language } = useLanguage();
    const t = translations[language].adminBlog;

    useEffect(() => {
        setPageTitle(t.dialog.addTitle);
    }, [language, setPageTitle, t.dialog.addTitle]);

    return (
        <div className="p-4 sm:p-6 md:p-8">
            <div className="max-w-2xl mx-auto">
                <BlogPostForm />
            </div>
        </div>
    );
}
