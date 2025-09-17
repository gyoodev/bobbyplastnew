"use client";

import Header from '@/components/bobbyplast/Header';
import Footer from '@/components/bobbyplast/Footer';
import { LanguageProvider, useLanguage } from '@/context/language-context';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';

const TermsContent = () => {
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
                    <h1>{isBG ? "Условия за ползване" : "Terms of Service"}</h1>
                    <p>{isBG ? "Последна актуализация: 25 юли 2024 г." : "Last updated: July 25, 2024"}</p>
                    
                    <h2>{isBG ? "1. Съгласие с условията" : "1. Agreement to Terms"}</h2>
                    <p>{isBG ? "Достъпвайки и използвайки този уебсайт, вие се съгласявате да бъдете обвързани от настоящите Условия за ползване и всички приложими закони и разпоредби." : "By accessing and using this website, you agree to be bound by these Terms of Service and all applicable laws and regulations."}</p>
                    
                    <h2>{isBG ? "2. Използване на съдържание" : "2. Use of Content"}</h2>
                    <p>{isBG ? "Цялото съдържание на този сайт, включително текст, графики, лога и изображения, е собственост на BobbyPlast и е защитено от законите за авторското право. Не можете да използвате, възпроизвеждате или разпространявате съдържание без нашето изрично писмено разрешение." : "All content on this site, including text, graphics, logos, and images, is the property of BobbyPlast and protected by copyright laws. You may not use, reproduce, or distribute any content without our express written permission."}</p>
                    
                    <h2>{isBG ? "3. Отказ от отговорност" : "3. Disclaimer"}</h2>
                    <p>{isBG ? "Информацията на този уебсайт се предоставя „както е“. BobbyPlast не дава никакви гаранции, изрични или подразбиращи се, и с настоящото се отказва от всички други гаранции." : "The information on this website is provided 'as is'. BobbyPlast makes no warranties, expressed or implied, and hereby disclaims all other warranties."}</p>

                    <h2>{isBG ? "4. Ограничение на отговорността" : "4. Limitation of Liability"}</h2>
                    <p>{isBG ? "В никакъв случай BobbyPlast или неговите доставчици не носят отговорност за каквито и да е щети, произтичащи от използването или невъзможността за използване на материалите на нашия уебсайт." : "In no event shall BobbyPlast or its suppliers be liable for any damages arising out of the use or inability to use the materials on our website."}</p>

                     <h2>{isBG ? "5. Промени в условията" : "5. Changes to Terms"}</h2>
                    <p>{isBG ? "Запазваме си правото да променяме тези условия по всяко време. Вашето продължаващо използване на сайта след такива промени ще се счита за приемане на новите условия." : "We reserve the right to modify these terms at any time. Your continued use of the site after any such changes shall constitute your acceptance of the new terms."}</p>
                </div>
            </main>
            <Footer />
        </div>
    );
}


export default function TermsPage() {
  return (
    <LanguageProvider>
      <TermsContent />
    </LanguageProvider>
  );
}
