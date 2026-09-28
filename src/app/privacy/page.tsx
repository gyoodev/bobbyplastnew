"use client";

import Footer from '@/components/bobbyplast/Footer';
import { useLanguage } from '@/context/language-context';
import { ShieldCheck, Lock, Sparkles } from 'lucide-react';

export default function PrivacyPage() {
    const { t } = useLanguage();

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <main className="flex-grow pt-24 md:pt-32 pb-24 container mx-auto px-4 max-w-4xl">
                
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs md:text-sm font-semibold mb-4">
                        <Lock className="w-4 h-4 text-accent" />
                        <span>{t("Сигурност и Защита на Данните")}</span>
                    </div>
                    <h1 className="text-3xl md:text-5xl font-black text-foreground tracking-tight mb-3">
                        {t("Политика за")}{" "}
                        <span className="gradient-text">{t("Поверителност")}</span>
                    </h1>
                    <p className="text-xs text-muted-foreground font-mono">
                        {t("Последна актуализация: 25 юли 2024 г.")}
                    </p>
                </div>

                <div className="glass-panel-elevated p-8 md:p-12 rounded-3xl border border-border/50 prose prose-base dark:prose-invert max-w-none leading-relaxed text-muted-foreground space-y-6">
                    <p className="text-base text-foreground font-medium">
                        {t("Тази Политика за поверителност описва нашите политики и процедури за събиране, използване и разкриване на Вашата информация, когато използвате Услугата, и Ви информира за Вашите права за поверителност и как законът Ви защитава.")}
                    </p>

                    <div className="h-px bg-border/50 my-6" />

                    <h2 className="text-xl font-bold text-foreground">
                        {t("1. Събиране и използване на информация")}
                    </h2>
                    <p>
                        {t("Ние събираме лична информация, която ни предоставяте доброволно, когато попълвате формуляр за контакт, формуляр за запитване за оферта или формуляр за оставяне на отзив. Тази информация може да включва Вашето име, имейл адрес, телефонен номер и всяка друга информация, която решите да предоставите.")}
                    </p>

                    <h2 className="text-xl font-bold text-foreground">
                        {t("2. Използване на Вашите данни")}
                    </h2>
                    <p>
                        {t("Информацията, която събираме, се използва единствено за да отговорим на Вашите запитвания, да Ви предоставим исканата оферта или да обработим Вашия отзив. Ние не продаваме, не търгуваме и не прехвърляме по друг начин Вашата лична информация на трети страни.")}
                    </p>
                    
                    <h2 className="text-xl font-bold text-foreground">
                        {t("3. Защита на данните")}
                    </h2>
                    <p>
                        {t("Ние прилагаме различни мерки за сигурност, за да поддържаме безопасността на Вашата лична информация. Вашите данни се съхраняват в защитена среда и достъп до тях имат само ограничен брой лица със специални права за достъп.")}
                    </p>

                    <h2 className="text-xl font-bold text-foreground">
                        {t("4. Бисквитки (Cookies)")}
                    </h2>
                    <p>
                        {t("Нашият сайт използва 'бисквитки', за да подобри Вашето потребителско изживяване. Използваме ги, за да съхраняваме Вашите предпочитания (напр. избор на език) и за да събираме анонимни данни за трафика на сайта чрез услуги като Google Analytics. Можете да откажете бисквитките чрез настройките на Вашия браузър.")}
                    </p>

                    <h2 className="text-xl font-bold text-foreground">
                        {t("5. Вашите права")}
                    </h2>
                    <p>
                        {t("Имате право да поискате достъп до, коригиране или изтриване на Вашите лични данни. Ако желаете да упражните някое от тези права, моля, свържете се с нас чрез информацията за контакт, предоставена на нашия уебсайт.")}
                    </p>

                    <h2 className="text-xl font-bold text-foreground">
                        {t("6. Промени в политиката за поверителност")}
                    </h2>
                    <p>
                        {t("Може да актуализираме нашата Политика за поверителност от време на време. Ще Ви уведомим за всякакви промени, като публикуваме новата Политика за поверителност на тази страница.")}
                    </p>
                </div>
            </main>
            <Footer />
        </div>
    );
}
