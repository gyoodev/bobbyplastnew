"use client";

import Footer from '@/components/bobbyplast/Footer';
import { useLanguage } from '@/context/language-context';
import { motion } from 'framer-motion';

export default function TermsPage() {
    const { language } = useLanguage();
    const isBG = language === 'BG';

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
        },
    };

    return (
        <div className="flex flex-col min-h-screen">
            <main className="flex-grow pt-20 container mx-auto px-4 py-12 md:py-16">
                <motion.div 
                    className="prose lg:prose-xl max-w-4xl mx-auto"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.h1 variants={itemVariants}>{isBG ? "Условия за ползване" : "Terms of Service"}</motion.h1>
                    <motion.p variants={itemVariants}>{isBG ? "Последна актуализация: 25 юли 2024 г." : "Last updated: July 25, 2024"}</motion.p>
                    
                    <motion.h2 variants={itemVariants}>{isBG ? "1. Съгласие с условията" : "1. Agreement to Terms"}</motion.h2>
                    <motion.p variants={itemVariants}>{isBG ? "С достъпа и използването на този уебсайт (bobbyplast.com), вие приемате и се съгласявате да бъдете обвързани с настоящите Условия за ползване, нашата Политика за поверителност и всички приложими закони и разпоредби. Ако не сте съгласни с някое от тези условия, ви е забранено да използвате или осъществявате достъп до този сайт." : "By accessing and using this website (bobbyplast.com), you accept and agree to be bound by these Terms of Service, our Privacy Policy, and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site."}</motion.p>
                    
                    <motion.h2 variants={itemVariants}>{isBG ? "2. Използване на съдържание и интелектуална собственост" : "2. Content and Intellectual Property"}</motion.h2>
                    <motion.p variants={itemVariants}>{isBG ? "Цялото съдържание, представено на този сайт, включително, но не само, текст, графики, лога, изображения, видеоклипове и софтуер, е собственост на БобиПласт или неговите доставчици на съдържание и е защитено от законите за авторското право. Не можете да възпроизвеждате, разпространявате, променяте или създавате производни произведения от съдържанието без нашето изрично предварително писмено разрешение." : "All content present on this site, including but not limited to text, graphics, logos, images, video clips, and software, is the property of BobbyPlast or its content suppliers and is protected by copyright laws. You may not reproduce, distribute, modify, or create derivative works from the content without our express prior written permission."}</motion.p>
                    
                    <motion.h2 variants={itemVariants}>{isBG ? "3. Поведение на потребителя" : "3. User Conduct"}</motion.h2>
                    <motion.p variants={itemVariants}>{isBG ? "Вие се съгласявате да използвате сайта само за законни цели. Забранено е да използвате сайта по какъвто и да е начин, който може да повреди, деактивира, претовари или навреди на нашите сървъри или мрежи, или да попречи на използването и удоволствието на сайта от друга страна." : "You agree to use the site only for lawful purposes. You are prohibited from using the site in any way that could damage, disable, overburden, or impair our servers or networks, or interfere with any other party's use and enjoyment of the site."}</motion.p>

                    <motion.h2 variants={itemVariants}>{isBG ? "4. Отказ от отговорност" : "4. Disclaimer of Warranties"}</motion.h2>
                    <motion.p variants={itemVariants}>{isBG ? "Материалите на уебсайта на БобиПласт се предоставят на база „както е“. БобиПласт не дава никакви гаранции, изрични или подразбиращи се, и с настоящото се отказва и отрича от всички други гаранции, включително, без ограничение, подразбиращи се гаранции за продаваемост, годност за определена цел или ненарушаване на интелектуална собственост." : "The materials on BobbyPlast's website are provided on an 'as is' basis. BobbyPlast makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property."}</motion.p>

                    <motion.h2 variants={itemVariants}>{isBG ? "5. Ограничение на отговорността" : "5. Limitation of Liability"}</motion.h2>
                    <motion.p variants={itemVariants}>{isBG ? "В никакъв случай БобиПласт или неговите доставчици не носят отговорност за каквито и да е щети (включително, без ограничение, щети за загуба на данни или печалба, или поради прекъсване на дейността), произтичащи от използването или невъзможността за използване на материалите на нашия уебсайт, дори ако БобиПласт е бил уведомен устно или писмено за възможността за такива щети." : "In no event shall BobbyPlast or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on our website, even if BobbyPlast has been notified orally or in writing of the possibility of such damage."}</motion.p>
                    
                    <motion.h2 variants={itemVariants}>{isBG ? "6. Промени в Условията за ползване" : "6. Changes to the Terms of Service"}</motion.h2>
                    <motion.p variants={itemVariants}>{isBG ? "Запазваме си правото, по наше усмотрение, да променяме или заменяме тези Условия по всяко време. Като продължавате да осъществявате достъп или да използвате нашия сайт след влизането в сила на тези ревизии, вие се съгласявате да бъдете обвързани от ревизираните условия." : "We reserve the right, at our sole discretion, to modify or replace these Terms at any time. By continuing to access or use our site after those revisions become effective, you agree to be bound by the revised terms."}</motion.p>
                </motion.div>
            </main>
            <Footer />
        </div>
    );
}
