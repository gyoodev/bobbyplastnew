"use client";

import Header from '@/components/bobbyplast/Header';
import Footer from '@/components/bobbyplast/Footer';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { LanguageProvider, useLanguage } from '@/context/language-context';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';

const faqs = {
    EN: [
        {
            q: "What materials do you use for your window frames?",
            a: "We primarily use high-quality PVC and Aluminum profiles from leading European manufacturers, ensuring durability, energy efficiency, and modern design."
        },
        {
            q: "Do you offer installation services?",
            a: "Yes, we offer professional installation services for all our products. Our experienced team ensures a precise and secure fit for optimal performance."
        },
        {
            q: "What is the warranty on your products?",
            a: "We provide a comprehensive warranty on all our products and installation work. The specific warranty period varies by product, so please contact us for detailed information."
        },
        {
            q: "Can I get a custom-sized window or door?",
            a: "Absolutely. All our products are made to order. We take precise measurements to create custom solutions that perfectly fit your space."
        },
        {
            q: "How long does it take from order to installation?",
            a: "The timeline depends on the complexity and size of the order. Generally, it takes between 4 to 8 weeks from final measurements to installation. We will provide a more precise timeline with your quote."
        }
    ],
    BG: [
        {
            q: "Какви материали използвате за вашите дограми?",
            a: "Ние използваме предимно висококачествени PVC и алуминиеви профили от водещи европейски производители, които гарантират издръжливост, енергийна ефективност и модерен дизайн."
        },
        {
            q: "Предлагате ли монтажни услуги?",
            a: "Да, предлагаме професионални монтажни услуги за всички наши продукти. Нашият опитен екип осигурява прецизен и сигурен монтаж за оптимална производителност."
        },
        {
            q: "Каква е гаранцията на вашите продукти?",
            a: "Предоставяме цялостна гаранция за всички наши продукти и монтажни дейности. Конкретният гаранционен срок варира в зависимост от продукта, така че, моля, свържете се с нас за подробна информация."
        },
        {
            q: "Мога ли да получа прозорец или врата по поръчка?",
            a: "Абсолютно. Всички наши продукти се изработват по поръчка. Взимаме точни размери, за да създадем индивидуални решения, които перфектно се вписват във вашето пространство."
        },
        {
            q: "Колко време отнема от поръчка до монтаж?",
            a: "Срокът зависи от сложността и размера на поръчката. Обикновено отнема между 4 и 8 седмици от окончателните измервания до монтажа. Ще предоставим по-точен срок с вашата оферта."
        }
    ]
}


const FaqContent = () => {
    const { language } = useLanguage();
    const isBG = language === 'BG';
    const currentFaqs = faqs[language];
    const container = useRef(null);

    useGSAP(() => {
        gsap.fromTo(".faq-title", { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out" });
        gsap.fromTo(".faq-item", { opacity: 0, y: 50 }, { opacity: 1, y: 0, stagger: 0.1, duration: 0.5, ease: "power3.out" });
    }, { scope: container });

    return (
        <div className="flex flex-col min-h-screen" ref={container}>
            <Header />
            <main className="flex-grow container mx-auto px-4 py-12 md:py-16">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12 faq-title">
                        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">{isBG ? "Често задавани въпроси" : "Frequently Asked Questions"}</h1>
                        <p className="text-lg text-muted-foreground">{isBG ? "Намерете отговори на често срещани въпроси за нашите продукти и услуги." : "Find answers to common questions about our products and services."}</p>
                    </div>

                    <Accordion type="single" collapsible className="w-full">
                        {currentFaqs.map((faq, index) => (
                            <AccordionItem key={index} value={`item-${index}`} className="faq-item">
                                <AccordionTrigger className="text-left text-lg font-semibold">{faq.q}</AccordionTrigger>
                                <AccordionContent className="text-base text-muted-foreground">
                                    {faq.a}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default function FaqPage() {
  return (
    <LanguageProvider>
        <FaqContent />
    </LanguageProvider>
  );
}
