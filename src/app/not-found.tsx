"use client";

import { useLanguage } from '@/context/language-context';
import Footer from '@/components/bobbyplast/Footer';
import ErrorDisplay from '@/components/bobbyplast/ErrorDisplay';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function NotFound() {
    const { t } = useLanguage();

    return (
        <div className="flex flex-col min-h-screen">
            <main className="flex-grow pt-20 flex items-center justify-center">
                <ErrorDisplay 
                    statusCode={404}
                    title={t("Страницата не е намерена")}
                    description={t("Съжаляваме, но страницата, която търсите, не съществува или е била преместена.")}
                    actionButton={<Button asChild size="lg"><Link href="/">{t("Към Начало")}</Link></Button>}
                />
            </main>
            <Footer socialLinks={[]} />
        </div>
    );
}