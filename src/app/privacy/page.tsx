
"use client";

import Footer from '@/components/bobbyplast/Footer';
import { useLanguage } from '@/context/language-context';
import { motion } from 'framer-motion';

export default function PrivacyPage() {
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
                    <motion.h1 variants={itemVariants}>{isBG ? "Политика за поверителност" : "Privacy Policy"}</motion.h1>
                    <motion.p variants={itemVariants}>{isBG ? "Последна актуализация: 25 юли 2024 г." : "Last updated: July 25, 2024"}</motion.p>

                    <motion.h2 variants={itemVariants}>{isBG ? "1. Събиране на информация" : "1. Information Collection"}</motion.h2>
                    <motion.p variants={itemVariants}>{isBG ? "Ние събираме информация от вас, когато попълвате формуляр за контакт. Може да бъдете помолени да въведете вашето име, имейл адрес или телефонен номер." : "We collect information from you when you fill out a contact form. You may be asked to enter your name, email address, or phone number."}</motion.p>

                    <motion.h2 variants={itemVariants}>{isBG ? "2. Използване на информация" : "2. Use of Information"}</motion.h2>
                    <motion.p variants={itemVariants}>{isBG ? "Всяка информация, която събираме от вас, може да бъде използвана, за да се свържем с вас в отговор на вашата заявка." : "Any of the information we collect from you may be used to contact you in response to your inquiry."}</motion.p>

                    <motion.h2 variants={itemVariants}>{isBG ? "3. Защита на информацията" : "3. Information Protection"}</motion.h2>
                    <motion.p variants={itemVariants}>{isBG ? "Ние прилагаме различни мерки за сигурност, за да поддържаме безопасността на вашата лична информация, когато въвеждате, изпращате или осъществявате достъп до вашата лична информация." : "We implement a variety of security measures to maintain the safety of your personal information when you enter, submit, or access your personal information."}</motion.p>

                    <motion.h2 variants={itemVariants}>{isBG ? "4. Бисквитки" : "4. Cookies"}</motion.h2>
                    <motion.p variants={itemVariants}>{isBG ? "Ние използваме бисквитки, за да съхраняваме предпочитанията ви за бъдещи посещения (напр. избор на език). " : "We use cookies to save your preferences for future visits (e.g., language selection)."}</motion.p>
                    
                    <motion.h2 variants={itemVariants}>{isBG ? "5. Разкриване на трети страни" : "5. Third-Party Disclosure"}</motion.h2>
                    <motion.p variants={itemVariants}>{isBG ? "Ние не продаваме, не търгуваме и не прехвърляме по друг начин на външни страни вашата лична информация." : "We do not sell, trade, or otherwise transfer to outside parties your personally identifiable information."}</motion.p>

                    <motion.h2 variants={itemVariants}>{isBG ? "6. Вашето съгласие" : "6. Your Consent"}</motion.h2>
                    <motion.p variants={itemVariants}>{isBG ? "Използвайки нашия сайт, вие се съгласявате с нашата политика за поверителност." : "By using our site, you consent to our privacy policy."}</motion.p>
                </motion.div>
            </main>
            <Footer />
        </div>
    );
};
