"use client";

import Header from '@/components/bobbyplast/Header';
import Footer from '@/components/bobbyplast/Footer';
import { LanguageProvider, useLanguage } from '@/context/language-context';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';

const PrivacyContent = () => {
    const { language } = useLanguage();
    const isBG = language === 'BG';
    const container = useRef(null);

    useGSAP(() => {
        gsap.fromTo(".prose-anim > *", { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.1, duration: 0.5, ease: "power3.out" });
    }, { scope: container });

    return (
        <div className="flex flex-col min-h-screen" ref={container}>
            <Header />
            <main className="flex-grow container mx-auto px-4 py-12 md:py-16">
                <div className="prose lg:prose-xl max-w-4xl mx-auto prose-anim">
                    <h1>{isBG ? "Политика за поверителност" : "Privacy Policy"}</h1>
                    <p>{isBG ? "Последна актуализация: 25 юли 2024 г." : "Last updated: July 25, 2024"}</p>

                    <h2>{isBG ? "1. Събиране на информация" : "1. Information Collection"}</h2>
                    <p>{isBG ? "Ние събираме информация от вас, когато попълвате формуляр за контакт. Може да бъдете помолени да въведете вашето име, имейл адрес или телефонен номер." : "We collect information from you when you fill out a contact form. You may be asked to enter your name, email address, or phone number."}</p>

                    <h2>{isBG ? "2. Използване на информация" : "2. Use of Information"}</h2>
                    <p>{isBG ? "Всяка информация, която събираме от вас, може да бъде използвана, за да се свържем с вас в отговор на вашата заявка." : "Any of the information we collect from you may be used to contact you in response to your inquiry."}</p>

                    <h2>{isBG ? "3. Защита на информацията" : "3. Information Protection"}</h2>
                    <p>{isBG ? "Ние прилагаме различни мерки за сигурност, за да поддържаме безопасността на вашата лична информация, когато въвеждате, изпращате или осъществявате достъп до вашата лична информация." : "We implement a variety of security measures to maintain the safety of your personal information when you enter, submit, or access your personal information."}</p>

                    <h2>{isBG ? "4. Бисквитки" : "4. Cookies"}</h2>
                    <p>{isBG ? "Ние използваме бисквитки, за да съхраняваме предпочитанията ви за бъдещи посещения (напр. избор на език). " : "We use cookies to save your preferences for future visits (e.g., language selection)."}</p>
                    
                    <h2>{isBG ? "5. Разкриване на трети страни" : "5. Third-Party Disclosure"}</h2>
                    <p>{isBG ? "Ние не продаваме, не търгуваме и не прехвърляме по друг начин на външни страни вашата лична информация." : "We do not sell, trade, or otherwise transfer to outside parties your personally identifiable information."}</p>

                    <h2>{isBG ? "6. Вашето съгласие" : "6. Your Consent"}</h2>
                    <p>{isBG ? "Използвайки нашия сайт, вие се съгласявате с нашата политика за поверителност." : "By using our site, you consent to our privacy policy."}</p>
                </div>
            </main>
            <Footer />
        </div>
    );
};


export default function PrivacyPage() {
  return (
    <LanguageProvider>
        <PrivacyContent />
    </LanguageProvider>
  );
}
