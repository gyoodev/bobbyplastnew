"use client";

import Footer from '@/components/bobbyplast/Footer';
import { useLanguage } from '@/context/language-context';
import { FileText, ShieldCheck } from 'lucide-react';

export default function TermsPage() {
    const { t } = useLanguage();

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <main className="flex-grow pt-24 md:pt-32 pb-24 container mx-auto px-4 max-w-4xl">
                
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs md:text-sm font-semibold mb-4">
                        <FileText className="w-4 h-4 text-accent" />
                        <span>{t("Правни Условия и Стандарти")}</span>
                    </div>
                    <h1 className="text-3xl md:text-5xl font-black text-foreground tracking-tight mb-3">
                        {t("Условия за")}{" "}
                        <span className="gradient-text">{t("Ползване")}</span>
                    </h1>
                    <p className="text-xs text-muted-foreground font-mono">
                        {t("Последна актуализация: 25 юли 2024 г.")}
                    </p>
                </div>

                <div className="glass-panel-elevated p-8 md:p-12 rounded-3xl border border-border/50 prose prose-base dark:prose-invert max-w-none leading-relaxed text-muted-foreground space-y-6">
                    <p className="text-base text-foreground font-medium">
                        {t("С достъпа и използването на този уебсайт (bobbyplast.com), вие приемате и се съгласявате да бъдете обвързани с настоящите Условия за ползване, нашата Политика за поверителност и всички приложими закони и разпоредби.")}
                    </p>

                    <div className="h-px bg-border/50 my-6" />

                    <h2 className="text-xl font-bold text-foreground">
                        {t("1. Съгласие с условията")}
                    </h2>
                    <p>
                        {t("Ако не сте съгласни с някое от тези условия, ви е забранено да използвате или осъществявате достъп до този сайт. Всички материали на този сайт са защитени от приложимото законодателство за авторското право и търговските марки.")}
                    </p>
                    
                    <h2 className="text-xl font-bold text-foreground">
                        {t("2. Използване на съдържание и интелектуална собственост")}
                    </h2>
                    <p>
                        {t("Цялото съдържание, представено на този сайт, включително, но не само, текст, графики, лога, изображения, видеоклипове и софтуер, е собственост на БобиПласт или неговите доставчици на съдържание и е защитено от законите за авторското право.")}
                    </p>
                    
                    <h2 className="text-xl font-bold text-foreground">
                        {t("3. Поведение на потребителя")}
                    </h2>
                    <p>
                        {t("Вие се съгласявате да използвате сайта само за законни цели. Забранено е да използвате сайта по какъвто и да е начин, който може да повреди, деактивира, претовари или навреди на нашите сървъри или мрежи.")}
                    </p>

                    <h2 className="text-xl font-bold text-foreground">
                        {t("4. Отказ от отговорност")}
                    </h2>
                    <p>
                        {t("Материалите на уебсайта на БобиПласт се предоставят на база „както е“. БобиПласт не дава никакви гаранции, изрични или подразбиращи се, относно точността или приложимостта за конкретни нестандартни цели извън официално подписаните договори.")}
                    </p>

                    <h2 className="text-xl font-bold text-foreground">
                        {t("5. Ограничение на отговорността")}
                    </h2>
                    <p>
                        {t("В никакъв случай БобиПласт или неговите доставчици не носят отговорност за каквито и да е преки или непреки вреди от прекъсване на интернет достъпа или грешки при въвеждане на данни от трети страни.")}
                    </p>
                    
                    <h2 className="text-xl font-bold text-foreground">
                        {t("6. Промени в Условията за ползване")}
                    </h2>
                    <p>
                        {t("Запазваме си правото, по наше усмотрение, да променяме или заменяме тези Условия по всяко време. Като продължавате да осъществявате достъп до нашия сайт, вие се съгласявате с актуализираните условия.")}
                    </p>
                </div>
            </main>
            <Footer />
        </div>
    );
}
