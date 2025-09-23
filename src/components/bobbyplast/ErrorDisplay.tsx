
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/language-context';
import { translations } from '@/lib/data/translations';
import { motion } from 'framer-motion';

type ErrorDisplayProps = {
    statusCode: number;
    title: string;
    description: string;
    actionButton: React.ReactNode;
}

const ErrorDisplay = ({ statusCode, title, description, actionButton }: ErrorDisplayProps) => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.2,
            },
        },
    };

    const statusVariants = {
        hidden: { opacity: 0, scale: 0.5, y: -100 },
        visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 1, ease: 'backOut' } },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
    };


    return (
        <motion.div 
            className="flex flex-col items-center justify-center text-center px-4 py-16 md:py-24"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <div className="relative mb-8">
                <motion.h1 className="text-8xl md:text-9xl font-black text-primary/20" variants={statusVariants}>{statusCode}</motion.h1>
            </div>
            <motion.div className="max-w-md" variants={containerVariants}>
                <motion.h2 className="text-3xl md:text-4xl font-bold text-primary mb-4" variants={itemVariants}>{title}</motion.h2>
                <motion.p className="text-lg text-muted-foreground mb-8" variants={itemVariants}>{description}</motion.p>
                <motion.div variants={itemVariants}>{actionButton}</motion.div>
            </motion.div>
        </motion.div>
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
