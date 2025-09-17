
"use client";

import { useRef } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/language-context';
import { translations } from '@/lib/data/translations';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

type ErrorDisplayProps = {
    statusCode: number;
    title: string;
    description: string;
    actionButton: React.ReactNode;
}

const ErrorDisplay = ({ statusCode, title, description, actionButton }: ErrorDisplayProps) => {
    const container = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline();
        tl.fromTo('.error-status-code', 
            { opacity: 0, scale: 0.5, y: -100 },
            { opacity: 1, scale: 1, y: 0, duration: 1, ease: 'back.out(1.7)' }
        );
        tl.fromTo('.error-content > *',
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, stagger: 0.2, duration: 0.8, ease: 'power3.out' },
            "-=0.5"
        );
    }, { scope: container });

    return (
        <div ref={container} className="flex flex-col items-center justify-center text-center px-4 py-16 md:py-24">
            <div className="relative mb-8">
                <h1 className="text-8xl md:text-9xl font-black text-primary/20 error-status-code">{statusCode}</h1>
            </div>
            <div className="max-w-md error-content">
                <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">{title}</h2>
                <p className="text-lg text-muted-foreground mb-8">{description}</p>
                {actionButton}
            </div>
        </div>
    );
}


const ErrorPageContent = ({ 
    statusCode, 
    errorTitleKey, 
    errorDescriptionKey, 
    showReset 
} : { 
    statusCode: number, 
    errorTitleKey: keyof typeof translations.EN.errorPages,
    errorDescriptionKey: keyof typeof translations.EN.errorPages[keyof typeof translations.EN.errorPages],
    showReset?: boolean,
    reset?: () => void
}) => {
    const { language } = useLanguage();
    const t = translations[language].errorPages;

    const title = t[errorTitleKey].title;
    const description = t[errorTitleKey].description;

    const actionButton = showReset 
        ? <Button onClick={reset} size="lg">{t.tryAgain}</Button>
        : <Button asChild size="lg"><Link href="/">{t.goHome}</Link></Button>;
    
    // The type assertion is a bit complex here, but it works
    return (
        <ErrorDisplay 
            statusCode={statusCode}
            title={title}
            description={description}
            actionButton={actionButton}
        />
    )
}

export default ErrorDisplay;
