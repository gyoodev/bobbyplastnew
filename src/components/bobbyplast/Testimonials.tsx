"use client";

import * as React from "react";
import { Quote } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import type { Testimonial as TestimonialType } from "@/lib/types";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { testimonials as staticTestimonials } from "@/lib/data/testimonials";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Testimonials = () => {
  const [testimonials, setTestimonials] = React.useState<TestimonialType[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const { language } = useLanguage();
  const t = translations[language].testimonials;
  const container = React.useRef(null);

  useGSAP(() => {
    gsap.fromTo(".testimonials-title", { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".testimonials-title", start: "top 80%" } });
    gsap.fromTo(".testimonials-carousel", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".testimonials-carousel", start: "top 80%" } });
  }, { scope: container, dependencies: [isLoading] });

  React.useEffect(() => {
    // Simulate fetching data
    setTestimonials(staticTestimonials);
    setIsLoading(false);
  }, []);

  return (
    <section className="py-16 md:py-24 bg-card" ref={container}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 testimonials-title">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">{t.title}</h2>
          <div className="w-16 h-1.5 bg-accent mx-auto"></div>
        </div>

        {isLoading ? (
          <div className="text-center">{t.loading}</div>
        ) : (
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-4xl mx-auto testimonials-carousel"
          >
            <CarouselContent>
              {testimonials.map((testimonial) => (
                <CarouselItem key={testimonial.id}>
                  <div className="p-1">
                    <Card className="border-none shadow-none">
                      <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                        <Quote className="h-12 w-12 text-accent mb-4" />
                        <p className="text-lg italic text-muted-foreground mb-6">
                          "{testimonial.quote[language]}"
                        </p>
                        <h3 className="text-xl font-bold text-primary">{testimonial.name}</h3>
                        <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex"/>
            <CarouselNext className="hidden sm:flex"/>
          </Carousel>
        )}
      </div>
    </section>
  );
};

export default Testimonials;
