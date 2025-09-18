
"use client";

import { useAdmin } from "@/context/admin-context";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { useEffect } from "react";
import { TestimonialForm } from "@/components/bobbyplast/TestimonialForm";

export default function NewTestimonialPage() {
    const { setPageTitle } = useAdmin();
    const { language } = useLanguage();
    const t = translations[language].adminTestimonials;

    useEffect(() => {
        setPageTitle(t.dialog.addTitle);
    }, [language, setPageTitle, t.dialog.addTitle]);

    return (
        <div className="p-4 sm:p-6 md:p-8">
            <div className="max-w-lg mx-auto">
                <TestimonialForm />
            </div>
        </div>
    );
}
