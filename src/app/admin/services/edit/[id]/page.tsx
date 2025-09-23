
"use client";

import { useAdmin } from "@/context/admin-context";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { useEffect, useState } from "react";
import { ServiceForm } from "@/components/bobbyplast/ServiceForm";
import { doc, getDoc } from "firebase/firestore";
import { firestore } from "@/lib/firebase/client";
import { Skeleton } from "@/components/ui/skeleton";
import type { Service } from "@/lib/types";
import { useParams } from "next/navigation";

export default function EditServicePage() {
    const { setPageTitle } = useAdmin();
    const { language } = useLanguage();
    const t = translations[language].adminServices;
    const [service, setService] = useState<Service | null>(null);
    const [loading, setLoading] = useState(true);
    const params = useParams();

    useEffect(() => {
        setPageTitle(t.dialog.editTitle);
    }, [language, setPageTitle, t.dialog.editTitle]);

    useEffect(() => {
        const fetchService = async () => {
            const serviceId = params.id as string;
            if (!serviceId) {
                setLoading(false);
                return;
            }
            try {
                const docRef = doc(firestore, "services", serviceId);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setService({ id: docSnap.id, ...docSnap.data() } as Service);
                } else {
                    console.error("No such service!");
                }
            } catch(error) {
                console.error("Failed to fetch service:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchService();
    }, [params]);

    if (loading) {
        return (
            <div className="p-4 sm:p-6 md:p-8 max-w-lg mx-auto space-y-6">
                <Skeleton className="h-80 w-full" />
                <div className="flex justify-end">
                    <Skeleton className="h-12 w-24" />
                </div>
            </div>
        );
    }

    if (!service) {
        return <div className="p-8 text-center">Service not found.</div>;
    }

    return (
        <div className="p-4 sm:p-6 md:p-8">
            <div className="max-w-lg mx-auto">
                <ServiceForm service={service} />
            </div>
        </div>
    );
}
