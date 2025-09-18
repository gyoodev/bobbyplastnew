
"use client";

import { LanguageProvider, useLanguage } from '@/context/language-context';
import Header from '@/components/bobbyplast/Header';
import Footer from '@/components/bobbyplast/Footer';
import ErrorDisplay from '@/components/bobbyplast/ErrorDisplay';
import { translations } from '@/lib/data/translations';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

function NotFoundContent() {
    const { language } = useLanguage();
    const t = translations[language].errorPages;

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow flex items-center justify-center">
                <ErrorDisplay 
                    statusCode={404}
                    title={t.notFound.title}
                    description={t.notFound.description}
                    actionButton={<Button asChild size="lg"><Link href="/">{t.goHome}</Link></Button>}
                />
            </main>
            <Footer socialLinks={[]} />
        </div>
    )
}

export default function NotFound() {
  return (
    <LanguageProvider>
      <NotFoundContent />
    </LanguageProvider>
  );
}

    