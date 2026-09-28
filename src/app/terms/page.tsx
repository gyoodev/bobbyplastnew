"use client";

import Footer from '@/components/bobbyplast/Footer';
import { useLanguage } from '@/context/language-context';
import { motion } from 'framer-motion';
import { FileText, ShieldCheck } from 'lucide-react';

export default function TermsPage() {
    const { language } = useLanguage();
    const isBG = language === 'BG';

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <main className="flex-grow pt-24 md:pt-32 pb-24 container mx-auto px-4 max-w-4xl">
                
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs md:text-sm font-semibold mb-4">
                        <FileText className="w-4 h-4 text-accent" />
                        <span>{isBG ? "Правни Условия и Стандарти" : "Terms & Conditions"}</span>
                    </div>
                    <h1 className="text-3xl md:text-5xl font-black text-foreground tracking-tight mb-3">
                        {isBG ? "Условия за " : "Terms of "}
                        <span className="gradient-text">{isBG ? "Ползване" : "Service"}</span>
                    </h1>
                    <p className="text-xs text-muted-foreground font-mono">
                        {isBG ? "Последна актуализация: 25 юли 2024 г." : "Last updated: July 25, 2024"}
                    </p>
                </div>

                <div className="glass-panel-elevated p-8 md:p-12 rounded-3xl border border-border/50 prose prose-base dark:prose-invert max-w-none leading-relaxed text-muted-foreground space-y-6">
                    <p className="text-base text-foreground font-medium">
                        {isBG 
                            ? "С достъпа и използването на този уебсайт (bobbyplast.com), вие приемате и се съгласявате да бъдете обвързани с настоящите Условия за ползване, нашата Политика за поверителност и всички приложими закони и разпоредби."
                            : "By accessing and using this website (bobbyplast.com), you accept and agree to be bound by these Terms of Service, our Privacy Policy, and all applicable laws and regulations."
                        }
                    </p>

                    <div className="h-px bg-border/50 my-6" />

                    <h2 className="text-xl font-bold text-foreground">
                        {isBG ? "1. Съгласие с условията" : "1. Agreement to Terms"}
                    </h2>
                    <p>
                        {isBG 
                            ? "Ако не сте съгласни с някое от тези условия, ви е забранено да използвате или осъществявате достъп до този сайт. Всички материали на този сайт са защитени от приложимото законодателство за авторското право и търговските марки." 
                            : "If you do not agree with any of these terms, you are prohibited from using or accessing this site. The materials contained in this website are protected by applicable copyright and trademark law."
                        }
                    </p>
                    
                    <h2 className="text-xl font-bold text-foreground">
                        {isBG ? "2. Използване на съдържание и интелектуална собственост" : "2. Content and Intellectual Property"}
                    </h2>
                    <p>
                        {isBG 
                            ? "Цялото съдържание, представено на този сайт, включително, но не само, текст, графики, лога, изображения, видеоклипове и софтуер, е собственост на БобиПласт или неговите доставчици на съдържание и е защитено от законите за авторското право." 
                            : "All content present on this site, including but not limited to text, graphics, logos, images, video clips, and software, is the property of BobbyPlast or its content suppliers and is protected by copyright laws."
                        }
                    </p>
                    
                    <h2 className="text-xl font-bold text-foreground">
                        {isBG ? "3. Поведение на потребителя" : "3. User Conduct"}
                    </h2>
                    <p>
                        {isBG 
                            ? "Вие се съгласявате да използвате сайта само за законни цели. Забранено е да използвате сайта по какъвто и да е начин, който може да повреди, деактивира, претовари или навреди на нашите сървъри или мрежи." 
                            : "You agree to use the site only for lawful purposes. You are prohibited from using the site in any way that could damage, disable, overburden, or impair our servers or networks."
                        }
                    </p>

                    <h2 className="text-xl font-bold text-foreground">
                        {isBG ? "4. Отказ от отговорност" : "4. Disclaimer of Warranties"}
                    </h2>
                    <p>
                        {isBG 
                            ? "Материалите на уебсайта на БобиПласт се предоставят на база „както е“. БобиПласт не дава никакви гаранции, изрични или подразбиращи се, относно точността или приложимостта за конкретни нестандартни цели извън официално подписаните договори." 
                            : "The materials on BobbyPlast's website are provided on an 'as is' basis. BobbyPlast makes no warranties, expressed or implied, regarding site uptime or uninterrupted service."
                        }
                    </p>

                    <h2 className="text-xl font-bold text-foreground">
                        {isBG ? "5. Ограничение на отговорността" : "5. Limitation of Liability"}
                    </h2>
                    <p>
                        {isBG 
                            ? "В никакъв случай БобиПласт или неговите доставчици не носят отговорност за каквито и да е преки или непреки вреди от прекъсване на интернет достъпа или грешки при въвеждане на данни от трети страни." 
                            : "In no event shall BobbyPlast or its suppliers be liable for any damages arising out of the use or inability to use the materials on our website."
                        }
                    </p>
                    
                    <h2 className="text-xl font-bold text-foreground">
                        {isBG ? "6. Промени в Условията за ползване" : "6. Changes to Terms of Service"}
                    </h2>
                    <p>
                        {isBG 
                            ? "Запазваме си правото, по наше усмотрение, да променяме или заменяме тези Условия по всяко време. Като продължавате да осъществявате достъп до нашия сайт, вие се съгласявате с актуализираните условия." 
                            : "We reserve the right, at our sole discretion, to modify or replace these Terms at any time. Continued use of the website constitutes acceptance of the amended terms."
                        }
                    </p>
                </div>
            </main>
            <Footer />
        </div>
    );
}
