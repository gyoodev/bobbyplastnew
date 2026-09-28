"use client";

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/language-context';
import anime from '@/lib/anime';

type ErrorDisplayProps = {
    statusCode: number;
    title: string;
    description: string;
    actionButton: React.ReactNode;
}

const ErrorDisplay = ({ statusCode, title, description, actionButton }: ErrorDisplayProps) => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (containerRef.current) {
            anime({
                targets: containerRef.current.children,
                opacity: [0, 1],
                translateY: [20, 0],
                delay: anime.stagger(120),
                duration: 600,
                easing: 'easeOutCubic',
            });
        }
    }, []);

    return (
        <div 
            ref={containerRef}
            className="flex flex-col items-center justify-center text-center px-4 py-16 md:py-24"
        >
            <div className="relative mb-8">
                <h1 className="text-8xl md:text-9xl font-black text-primary/20">{statusCode}</h1>
            </div>
            <div className="max-w-md space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold text-primary">{title}</h2>
                <p className="text-lg text-muted-foreground">{description}</p>
                <div className="pt-4">{actionButton}</div>
            </div>
        </div>
    );
}

export const ErrorPageContent = ({ 
    statusCode, 
    showReset,
    reset
} : { 
    statusCode: number, 
    errorTitleKey?: string,
    errorDescriptionKey?: any,
    showReset?: boolean,
    reset?: () => void
}) => {
    const { t } = useLanguage();

    const title = t("Възникна грешка");
    const description = t("Възникна неочаквана грешка. Моля, опитайте отново.");

    const actionButton = showReset 
        ? <Button onClick={reset} size="lg">{t("Опитай отново")}</Button>
        : <Button asChild size="lg"><Link href="/">{t("Към Начало")}</Link></Button>;
    
    return (
        <ErrorDisplay 
            statusCode={statusCode}
            title={title}
            description={description}
            actionButton={actionButton}
        />
    );
}

export default ErrorDisplay;
