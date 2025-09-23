"use client";

import Footer from '@/components/bobbyplast/Footer';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useLanguage } from '@/context/language-context';
import { motion } from 'framer-motion';

const faqs = {
    EN: [
        {
            q: "What materials do you use for your window frames?",
            a: "We primarily use high-quality PVC and Aluminum profiles from leading European manufacturers like Schüco, ensuring durability, energy efficiency, and modern design."
        },
        {
            q: "Do you offer installation services?",
            a: "Yes, we offer professional installation for all our products. Our experienced team ensures a precise and secure fit for optimal performance and longevity."
        },
        {
            q: "What is the warranty on your products?",
            a: "We provide a comprehensive warranty on all our products and installation work. The specific warranty period varies by product type and materials, so please contact us for detailed information regarding your specific order."
        },
        {
            q: "Can I get a custom-sized window or door?",
            a: "Absolutely. All our products are made to order. We take precise measurements to create custom solutions that perfectly fit your space and architectural requirements."
        },
        {
            q: "How long does it take from order to installation?",
            a: "The timeline depends on the complexity and size of the order. Generally, it takes between 4 to 8 weeks from final measurements and contract signing to complete installation. We will provide a more precise timeline with your formal quote."
        },
        {
            q: "What are the benefits of PVC vs. Aluminum windows?",
            a: "PVC windows offer excellent thermal insulation and are often more cost-effective. Aluminum windows are known for their strength, durability, and slim profiles, allowing for larger glass areas and a modern aesthetic. We can help you choose the best option based on your needs and budget."
        }
    ],
    BG: [
        {
            q: "Какви материали използвате за вашите дограми?",
            a: "Ние използваме предимно висококачествени PVC и алуминиеви профили от водещи европейски производители като Schüco, които гарантират издръжливост, енергийна ефективност и модерен дизайн."
        },
        {
            q: "Предлагате ли монтажни услуги?",
            a: "Да, предлагаме професионален монтаж за всички наши продукти. Нашият опитен екип осигурява прецизен и сигурен монтаж за оптимална производителност и дълготрайност."
        },
        {
            q: "Каква е гаранцията на вашите продукти?",
            a: "Предоставяме цялостна гаранция за всички наши продукти и монтажни дейности. Конкретният гаранционен срок варира в зависимост от вида на продукта и материалите, така че, моля, свържете се с нас за подробна информация относно вашата конкретна поръчка."
        },
        {
            q: "Мога ли да получа прозорец или врата по поръчка?",
            a: "Абсолютно. Всички наши продукти се изработват по поръчка. Взимаме точни размери, за да създадем индивидуални решения, които перфектно се вписват във вашето пространство и архитектурни изисквания."
        },
        {
            q: "Колко време отнема от поръчка до монтаж?",
            a: "Срокът зависи от сложността и размера на поръчката. Обикновено отнема между 4 и 8 седмици от окончателните измервания и подписването на договора до завършване на монтажа. Ще предоставим по-точен срок с вашата официална оферта."
        },
        {
            q: "Какви са предимствата на PVC спрямо алуминиевата дограма?",
            a: "PVC дограмата предлага отлична топлоизолация и често е по-икономична. Алуминиевата дограма е известна със своята здравина, издръжливост и тънки профили, позволяващи по-големи стъклени площи и модерна естетика. Можем да ви помогнем да изберете най-добрия вариант според вашите нужди и бюджет."
        }
    ]
}


export default function FaqPage() {
    const { language } = useLanguage();
    const isBG = language === 'BG';
    const currentFaqs = faqs[language];
    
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
                    className="max-w-4xl mx-auto"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.div className="text-center mb-12" variants={itemVariants}>
                        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">{isBG ? "Често задавани въпроси" : "Frequently Asked Questions"}</h1>
                        <p className="text-lg text-muted-foreground">{isBG ? "Намерете отговори на често срещани въпроси за нашите продукти и услуги." : "Find answers to common questions about our products and services."}</p>
                    </motion.div>

                    <Accordion type="single" collapsible className="w-full">
                        {currentFaqs.map((faq, index) => (
                             <motion.div key={index} variants={itemVariants}>
                                <AccordionItem value={`item-${index}`} className="border-b border-border/50">
                                    <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline">
                                        {faq.q}
                                    </AccordionTrigger>
                                    <AccordionContent className="prose prose-lg text-muted-foreground max-w-none">
                                        {faq.a}
                                    </AccordionContent>
                                </AccordionItem>
                            </motion.div>
                        ))}
                    </Accordion>
                </motion.div>
            </main>
            <Footer />
        </div>
    );
}
