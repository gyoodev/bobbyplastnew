
"use client";

import { useAdmin } from "@/context/admin-context";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { useEffect, useState } from "react";
import { TestimonialForm } from "@/components/bobbyplast/TestimonialForm";
import { doc, getDoc } from "firebase/firestore";
import { firestore } from "@/lib/firebase/client";
import { Skeleton } from "@/components/ui/skeleton";
import type { Testimonial } from "@/lib/types";
import { useParams } from "next/navigation";

export default function EditTestimonialPage() {
    const { setPageTitle } = useAdmin();
    const { language } = useLanguage();
    const t = translations[language].adminTestimonials;
    const [testimonial, setTestimonial] = useState<Testimonial | null>(null);
    const [loading, setLoading] = useState(true);
    const params = useParams();

    useEffect(() => {
        setPageTitle(t.dialog.editTitle);
    }, [language, setPageTitle, t.dialog.editTitle]);

    useEffect(() => {
        const fetchTestimonial = async () => {
            const testimonialId = params.id as string;
            if (!testimonialId) {
                setLoading(false);
                return;
            }
            try {
                const docRef = doc(firestore, "testimonials", testimonialId);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setTestimonial({ id: docSnap.id, ...docSnap.data() } as Testimonial);
                } else {
                    console.error("No such testimonial!");
                }
            } catch (error) {
                console.error("Failed to fetch testimonial:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchTestimonial();
    }, [params]);

    if (loading) {
        return (
            <div className="p-4 sm:p-6 md:p-8 max-w-lg mx-auto space-y-6">
                <Skeleton className="h-64 w-full" />
                <div className="flex justify-end">
                    <Skeleton className="h-12 w-24" />
                </div>
            </div>
        );
    }

    if (!testimonial) {
        return <div className="p-8 text-center">Testimonial not found.</div>;
    }

    return (
        <div className="p-4 sm:p-6 md:p-8">
            <div className="max-w-lg mx-auto">
                <TestimonialForm testimonial={testimonial} />
            </div>
        </div>
    );
}
