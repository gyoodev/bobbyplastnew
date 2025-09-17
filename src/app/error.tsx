
'use client' 

import { useEffect } from 'react'
import { LanguageProvider, useLanguage } from '@/context/language-context'
import { translations } from '@/lib/data/translations'
import Header from '@/components/bobbyplast/Header'
import Footer from '@/components/bobbyplast/Footer'
import ErrorDisplay from '@/components/bobbyplast/ErrorDisplay'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

function ErrorPageContent({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
    const { language } = useLanguage();
    const t = translations[language].errorPages;

    useEffect(() => {
        console.error(error)
    }, [error])
    
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow flex items-center justify-center">
                 <ErrorDisplay
                    statusCode={500}
                    title={t.genericError.title}
                    description={t.genericError.description}
                    actionButton={
                        <div className="flex gap-4">
                            <Button onClick={() => reset()} size="lg" variant="outline">
                                {t.tryAgain}
                            </Button>
                             <Button asChild size="lg">
                                <Link href="/">{t.goHome}</Link>
                            </Button>
                        </div>
                    }
                />
            </main>
            <Footer />
        </div>
    )
}

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {

  return (
    <html lang="en">
      <body>
        <LanguageProvider>
            <ErrorPageContent error={error} reset={reset} />
        </LanguageProvider>
      </body>
    </html>
  )
}
