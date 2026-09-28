"use client";

import Footer from '@/components/bobbyplast/Footer';
import { useLanguage } from '@/context/language-context';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Sparkles } from 'lucide-react';

export default function PrivacyPage() {
    const { language } = useLanguage();
    const isBG = language === 'BG';

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <main className="flex-grow pt-24 md:pt-32 pb-24 container mx-auto px-4 max-w-4xl">
                
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs md:text-sm font-semibold mb-4">
                        <Lock className="w-4 h-4 text-accent" />
                        <span>{isBG ? "Сигурност и Защита на Данните" : "Data Security & Compliance"}</span>
                    </div>
                    <h1 className="text-3xl md:text-5xl font-black text-foreground tracking-tight mb-3">
                        {isBG ? "Политика за " : "Privacy "}
                        <span className="gradient-text">{isBG ? "Поверителност" : "Policy"}</span>
                    </h1>
                    <p className="text-xs text-muted-foreground font-mono">
                        {isBG ? "Последна актуализация: 25 юли 2024 г." : "Last updated: July 25, 2024"}
                    </p>
                </div>

                <div className="glass-panel-elevated p-8 md:p-12 rounded-3xl border border-border/50 prose prose-base dark:prose-invert max-w-none leading-relaxed text-muted-foreground space-y-6">
                    <p className="text-base text-foreground font-medium">
                        {isBG 
                            ? "Тази Политика за поверителност описва нашите политики и процедури за събиране, използване и разкриване на Вашата информация, когато използвате Услугата, и Ви информира за Вашите права за поверителност и как законът Ви защитава."
                            : "This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You."
                        }
                    </p>

                    <div className="h-px bg-border/50 my-6" />

                    <h2 className="text-xl font-bold text-foreground">
                        {isBG ? "1. Събиране и използване на информация" : "1. Information Collection and Use"}
                    </h2>
                    <p>
                        {isBG 
                            ? "Ние събираме лична информация, която ни предоставяте доброволно, когато попълвате формуляр за контакт, формуляр за запитване за оферта или формуляр за оставяне на отзив. Тази информация може да включва Вашето име, имейл адрес, телефонен номер и всяка друга информация, която решите да предоставите." 
                            : "We collect personally identifiable information that you provide to us voluntarily when you fill out a contact form, an offer request form, or a testimonial submission form. This information may include your name, email address, phone number, and any other information you choose to provide."
                        }
                    </p>

                    <h2 className="text-xl font-bold text-foreground">
                        {isBG ? "2. Използване на Вашите данни" : "2. Use of Your Information"}
                    </h2>
                    <p>
                        {isBG 
                            ? "Информацията, която събираме, се използва единствено за да отговорим на Вашите запитвания, да Ви предоставим исканата оферта или да обработим Вашия отзив. Ние не продаваме, не търгуваме и не прехвърляме по друг начин Вашата лична информация на трети страни." 
                            : "The information we collect is used solely to respond to your inquiries, provide you with a requested quote, or process your testimonial. We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties."
                        }
                    </p>
                    
                    <h2 className="text-xl font-bold text-foreground">
                        {isBG ? "3. Защита на данните" : "3. Data Protection"}
                    </h2>
                    <p>
                        {isBG 
                            ? "Ние прилагаме различни мерки за сигурност, за да поддържаме безопасността на Вашата лична информация. Вашите данни се съхраняват в защитена среда и достъп до тях имат само ограничен брой лица със специални права за достъп." 
                            : "We implement a variety of security measures to maintain the safety of your personal information. Your data is stored in a secure environment and is accessible only by a limited number of persons who have special access rights."
                        }
                    </p>

                    <h2 className="text-xl font-bold text-foreground">
                        {isBG ? "4. Бисквитки (Cookies)" : "4. Cookies"}
                    </h2>
                    <p>
                        {isBG 
                            ? "Нашият сайт използва 'бисквитки', за да подобри Вашето потребителско изживяване. Използваме ги, за да съхраняваме Вашите предпочитания (напр. избор на език) и за да събираме анонимни данни за трафика на сайта чрез услуги като Google Analytics. Можете да откажете бисквитките чрез настройките на Вашия браузър." 
                            : "Our website uses 'cookies' to enhance your experience. We use cookies to save your preferences for future visits (e.g., language selection) and to compile anonymous aggregate data about site traffic using services like Google Analytics. You can choose to disable cookies through your browser settings."
                        }
                    </p>

                    <h2 className="text-xl font-bold text-foreground">
                        {isBG ? "5. Вашите права" : "5. Your Rights"}
                    </h2>
                    <p>
                        {isBG 
                            ? "Имате право да поискате достъп до, коригиране или изтриване на Вашите лични данни. Ако желаете да упражните някое от тези права, моля, свържете се с нас чрез информацията за контакт, предоставена на нашия уебсайт." 
                            : "You have the right to request access to, correction of, or deletion of your personal data. If you wish to exercise any of these rights, please contact us using the contact information provided on our website."
                        }
                    </p>

                    <h2 className="text-xl font-bold text-foreground">
                        {isBG ? "6. Промени в политиката за поверителност" : "6. Changes to This Privacy Policy"}
                    </h2>
                    <p>
                        {isBG 
                            ? "Може да актуализираме нашата Политика за поверителност от време на време. Ще Ви уведомим за всякакви промени, като публикуваме новата Политика за поверителност на тази страница." 
                            : "We may update Our Privacy Policy from time to time. We will notify You of any changes by posting the new Privacy Policy on this page."
                        }
                    </p>
                </div>
            </main>
            <Footer />
        </div>
    );
}
