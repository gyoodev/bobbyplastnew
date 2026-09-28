'use client';

import { useEffect } from 'react';
import { useLanguage } from '@/context/language-context';
import Footer from '@/components/bobbyplast/Footer';
import ErrorDisplay from '@/components/bobbyplast/ErrorDisplay';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
    const { t } = useLanguage();

    useEffect(() => {
        console.error(error);
    }, [error]);
    
    return (
        <div className="flex flex-col min-h-screen">
            <main className="flex-grow pt-20 flex items-center justify-center">
                 <ErrorDisplay
                    statusCode={500}
                    title={t("Възникна непредвидена грешка")}
                    description={t("Съжаляваме за неудобството. Работим по отстраняването на проблема.")}
                    actionButton={
                        <div className="flex gap-4">
                            <Button onClick={() => reset()} size="lg" variant="outline">
                                {t("Опитай отново")}
                            </Button>
                             <Button asChild size="lg">
                                <Link href="/">{t("Към Начало")}</Link>
                            </Button>
                        </div>
                    }
                />
            </main>
            <Footer socialLinks={[]} />
        </div>
    );
}