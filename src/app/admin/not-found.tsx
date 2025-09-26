"use client";

import { Button } from "@/components/ui/button";
import ErrorDisplay from "@/components/bobbyplast/ErrorDisplay";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import Link from "next/link";

export default function NotFound() {
    const { language } = useLanguage();
    const t = translations[language].errorPages;

    return (
         <div className="flex items-center justify-center h-full p-4">
            <ErrorDisplay
                statusCode={404}
                title={t.notFound.title}
                description={t.notFound.description}
                actionButton={
                    <Button asChild size="lg">
                        <Link href="/admin/dashboard">{t.goHome}</Link>
                    </Button>
                }
            />
        </div>
    )
}
