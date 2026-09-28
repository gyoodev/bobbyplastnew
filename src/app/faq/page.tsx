"use client";

import { useState } from 'react';
import Footer from '@/components/bobbyplast/Footer';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useLanguage } from '@/context/language-context';
import { motion } from 'framer-motion';
import { HelpCircle, Search, PhoneCall, Sparkles, MessageCircle, ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const faqs = {
    EN: [
        {
            q: "What materials do you use for your window frames?",
            a: "We primarily use high-grade PVC and Aluminum profiles from leading European manufacturers like Schüco, Alumil, and Rehau, ensuring maximum thermal insulation, durability, and contemporary architectural elegance."
        },
        {
            q: "Do you offer certified installation services?",
            a: "Yes, our certified in-house installation teams strictly follow RAL installation standards. This ensures precise leveling, thermal break continuity, and airtight moisture sealing for optimal performance and a 10-year warranty."
        },
        {
            q: "What is the warranty on BobbyPlast products?",
            a: "We provide up to a 10-year comprehensive warranty covering profile structural integrity, hardware mechanism smoothness, and glass unit hermetic sealing. We also offer continuous post-warranty service."
        },
        {
            q: "Can I get custom dimensions, colors, and sliding systems?",
            a: "Absolutely. All our architectural systems are custom-made to millimeter precision. We provide a wide range of RAL powder coatings, wood-grain foil laminations, and heavy-duty sliding systems (Hebe-Schiebe)."
        },
        {
            q: "How long does it take from order to installation?",
            a: "Production and installation typically range between 2 to 4 weeks depending on profile complexity, custom color lamination, and glass pack specifications. We commit to a binding delivery schedule upon signing."
        },
        {
            q: "What are the benefits of PVC vs. Aluminum windows?",
            a: "PVC provides exceptional thermal insulation (Uw ≤ 0.85 W/m²K) at high economic efficiency. Aluminum profiles provide extraordinary structural strength, ultra-slim frames, and larger panoramic glass spans."
        }
    ],
    BG: [
        {
            q: "Какви материали използвате за изработка на дограмата?",
            a: "Ние работим ексклузивно с висококачествени PVC и алуминиеви профилни системи от водещи европейски производители като Schüco, Alumil и Rehau, осигуряващи максимална енергийна ефективност, устойчивост и модерен дизайн."
        },
        {
            q: "Предлагате ли професионален монтаж и взимане на размери?",
            a: "Да, BobbyPlast разполага със собствени квалифицирани монтажни екипи, сертифицирани по RAL стандарти. Всички огледи и лазерни измервания на място са напълно безплатни за нашите клиенти."
        },
        {
            q: "Каква гаранция получавам за изработената дограма?",
            a: "Предоставяме 10 години пълна писмена гаранция за профилите, стъклопакетите и монтажа. Разполагаме и със специализиран следгаранционен сервизен отдел за регулиране и поддръжка."
        },
        {
            q: "Мога ли да поръчам нестандартни размери, цветове и плъзгания?",
            a: "Абсолютно. Всички изделия се произвеждат по индивидуален размер с точност до милиметър. Предлагаме над 50 цвята по каталог RAL, дървесни декори (Златен дъб, Орех, Антрацит) и системи с повдигане и плъзгане (Hebe-Schiebe)."
        },
        {
            q: "Какъв е срокът за изработка и монтаж?",
            a: "Стандартният срок за производство и монтаж е между 2 и 4 седмици в зависимост от избраната профилна система, цвета и стъклопакета. Срокът се фиксира в писмения договор."
        },
        {
            q: "Какви са предимствата на PVC спрямо алуминиевата дограма?",
            a: "PVC профилите предлагат най-добра топлоизолация (Uw ≤ 0.85 W/m²K) и са идеални за жилища. Алуминиевите системи са изключително здрави, с тънки профили, позволяващи огромни панорамни витрини и безкрайна устойчивост на атмосферни влияния."
        }
    ]
};

export default function FaqPage() {
    const { language } = useLanguage();
    const isBG = language === 'BG';
    const currentFaqs = faqs[language];
    const [searchQuery, setSearchQuery] = useState("");

    const filteredFaqs = currentFaqs.filter(faq => 
        faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.a.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <main className="flex-grow pt-24 md:pt-32 pb-24">
                
                {/* Header Section */}
                <div className="container mx-auto px-4 max-w-4xl text-center mb-12">
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs md:text-sm font-semibold mb-6"
                    >
                        <HelpCircle className="w-4 h-4 text-accent" />
                        <span>{isBG ? "Център за Помощ & Отговори" : "Help Center & FAQ"}</span>
                    </motion.div>

                    <motion.h1 
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black tracking-tight mb-4"
                    >
                        {isBG ? "Често Задавани " : "Frequently Asked "}
                        <span className="gradient-text">{isBG ? "Въпроси" : "Questions"}</span>
                    </motion.h1>

                    <motion.p 
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-8"
                    >
                        {isBG 
                            ? "Намерете бързи отговори за гаранционни условия, материали, стъклопакети, срокове и монтаж." 
                            : "Find quick answers regarding warranties, profile materials, glazing types, lead times, and certified installation."}
                    </motion.p>

                    {/* Instant Search Bar */}
                    <div className="relative max-w-xl mx-auto">
                        <Search className="w-5 h-5 text-muted-foreground absolute left-4 top-1/2 -translate-y-1/2" />
                        <Input
                            type="text"
                            placeholder={isBG ? "Потърсете въпрос или ключова дума..." : "Search for questions or keywords..."}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="h-12 pl-12 pr-4 rounded-2xl border-border/80 glass-panel-elevated shadow-sm text-sm"
                        />
                    </div>
                </div>

                {/* FAQ Accordion List */}
                <div className="container mx-auto px-4 max-w-3xl mb-16">
                    {filteredFaqs.length === 0 ? (
                        <div className="text-center py-12 glass-panel-elevated rounded-3xl p-8">
                            <p className="text-muted-foreground text-sm">
                                {isBG ? "Не намерихме въпроси, отговарящи на вашето търсене." : "No matching questions found."}
                            </p>
                        </div>
                    ) : (
                        <Accordion type="single" collapsible className="space-y-4">
                            {filteredFaqs.map((faq, index) => (
                                <AccordionItem 
                                    key={index} 
                                    value={`item-${index}`} 
                                    className="glass-panel-elevated rounded-2xl border border-border/50 px-6 py-1 overflow-hidden transition-all duration-200 data-[state=open]:border-primary/40 data-[state=open]:shadow-md"
                                >
                                    <AccordionTrigger className="text-left text-base md:text-lg font-bold hover:no-underline py-4 text-foreground hover:text-primary transition-colors">
                                        <div className="flex items-center gap-3">
                                            <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center flex-shrink-0 font-bold">
                                                ?
                                            </span>
                                            <span>{faq.q}</span>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className="text-sm md:text-base text-muted-foreground leading-relaxed pt-2 pb-5 border-t border-border/40">
                                        {faq.a}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    )}
                </div>

                {/* Assistance Card */}
                <div className="container mx-auto px-4 max-w-3xl">
                    <div className="p-8 md:p-10 rounded-3xl border border-primary/30 bg-gradient-to-br from-card via-background to-primary/10 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
                        <div className="space-y-1">
                            <h3 className="text-xl font-extrabold text-foreground">
                                {isBG ? "Не намирате отговора, който търсите?" : "Still have questions?"}
                            </h3>
                            <p className="text-xs md:text-sm text-muted-foreground">
                                {isBG 
                                    ? "Нашият екип от инженери е на разположение за лична консултация." 
                                    : "Our engineering consultants are ready to answer your specific technical questions."}
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                            <Button asChild size="lg" className="rounded-xl font-bold bg-primary text-primary-foreground shadow-md">
                                <Link href="/calculator" className="inline-flex items-center gap-2">
                                    <span>{isBG ? "Калкулатор" : "Calculator"}</span>
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </Button>
                            <Button asChild variant="outline" size="lg" className="rounded-xl border-border/80">
                                <a href="tel:+359897893963" className="inline-flex items-center gap-2">
                                    <PhoneCall className="w-4 h-4 text-accent" />
                                    <span>{isBG ? "Свържете се" : "Call us"}</span>
                                </a>
                            </Button>
                        </div>
                    </div>
                </div>

            </main>
            <Footer />
        </div>
    );
}
