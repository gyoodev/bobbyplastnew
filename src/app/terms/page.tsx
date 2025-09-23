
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
                    <motion.p variants={itemVariants}>{isBG ? "Достъпвайки и използвайки този уебсайт, вие се съгласявате да бъдете обвързани от настоящите Условия за ползване и всички приложими закони и разпоредби." : "By accessing and using this website, you agree to be bound by these Terms of Service and all applicable laws and regulations."}</motion.p>
                    
                    <motion.h2 variants={itemVariants}>{isBG ? "2. Използване на съдържание" : "2. Use of Content"}</motion.h2>
                    <motion.p variants={itemVariants}>{isBG ? "Цялото съдържание на този сайт, включително текст, графики, лога и изображения, е собственост на BobbyPlast и е защитено от законите за авторското право. Не можете да използвате, възпроизвеждате или разпространявате съдържание без нашето изрично писмено разрешение." : "All content on this site, including text, graphics, logos, and images, is the property of BobbyPlast and protected by copyright laws. You may not use, reproduce, or distribute any content without our express written permission."}</motion.p>
                    
                    <motion.h2 variants={itemVariants}>{isBG ? "3. Отказ от отговорност" : "3. Disclaimer"}</motion.h2>
                    <motion.p variants={itemVariants}>{isBG ? "Информацията на този уебсайт се предоставя „както е“. BobbyPlast не дава никакви гаранции, изрични или подразбиращи се, и с настоящото се отказва от всички други гаранции." : "The information on this website is provided 'as is'. BobbyPlast makes no warranties, expressed or implied, and hereby disclaims all other warranties."}</motion.p>

                    <motion.h2 variants={itemVariants}>{isBG ? "4. Ограничение на отговорността" : "4. Limitation of Liability"}</motion.h2>
                    <motion.p variants={itemVariants}>{isBG ? "В никакъв случай BobbyPlast или неговите доставчици не носят отговорност за каквито и да е щети, произтичащи от използването или невъзможността за използване на материалите на нашия уебсайт." : "In no event shall BobbyPlast or its suppliers be liable for any damages arising out of the use or inability to use the materials on our website."}</motion.p>

                     <motion.h2 variants={itemVariants}>{isBG ? "5. Промени в условията" : "5. Changes to Terms"}</motion.h2>
                    <motion.p variants={itemVariants}>{isBG ? "Запазваме си правото да променяме тези условия по всяко време. Вашето продължаващо използване на сайта след такива промени ще се счита за приемане на новите условия." : "We reserve the right to modify these terms at any time. Your continued use of the site after any such changes shall constitute your acceptance of the new terms."}</motion.p>
                </motion.div>
            </main>
            <Footer />
        </div>
    );
}
