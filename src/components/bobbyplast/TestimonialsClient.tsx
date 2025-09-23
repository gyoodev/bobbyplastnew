
"use client";

import * as React from "react";
import { Quote, Star } from "lucide-react";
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
import { motion } from "framer-motion";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs } from "firebase/firestore";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";


const testimonialFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  rating: z.number().min(1).max(5),
  message: z.string().min(10, "Message must be at least 10 characters.").max(500, "Message is too long."),
  recaptchaToken: z.string(),
});

type TestimonialFormData = z.infer<typeof testimonialFormSchema>;


const TestimonialSubmissionDialog = ({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) => {
    const { language } = useLanguage();
    const t = translations[language].testimonials.dialog;
    const { toast } = useToast();
    const { executeRecaptcha } = useGoogleReCaptcha();

    const form = useForm<TestimonialFormData>({
        resolver: zodResolver(testimonialFormSchema),
        defaultValues: {
            name: "",
            email: "",
            rating: 0,
            message: "",
            recaptchaToken: "",
        },
    });

    const onSubmit = async (data: TestimonialFormData) => {
        if (!executeRecaptcha) {
            console.error("ReCaptcha not available");
            return;
        }
        const token = await executeRecaptcha('testimonial_submission');
        try {
            const response = await fetch('/api/testimonials', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...data, recaptchaToken: token }),
            });
            const result = await response.json();
            if (!response.ok) throw new Error(result.message || 'Server error');
            toast({ title: t.successTitle, description: t.successDescription });
            form.reset();
            onOpenChange(false);
        } catch (error: any) {
            toast({ variant: 'destructive', title: t.errorTitle, description: error.message || t.errorDescription });
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{t.title}</DialogTitle>
                    <DialogDescription>{t.description}</DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{t.name}</FormLabel>
                                    <FormControl><Input placeholder={t.namePlaceholder} {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{t.email}</FormLabel>
                                    <FormControl><Input placeholder={t.emailPlaceholder} {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="rating"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{t.rating}</FormLabel>
                                    <FormControl>
                                        <StarRating rating={field.value} onRatingChange={field.onChange} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="message"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{t.message}</FormLabel>
                                    <FormControl><Textarea placeholder={t.messagePlaceholder} {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                            {form.formState.isSubmitting ? t.submitting : t.submit}
                        </Button>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
};

const StarRating = ({ rating, onRatingChange }: { rating: number, onRatingChange: (rating: number) => void }) => {
    const [hover, setHover] = React.useState(0);
    return (
        <div className="flex items-center gap-1">
            {[...Array(5)].map((_, index) => {
                const starValue = index + 1;
                return (
                    <button
                        type="button"
                        key={starValue}
                        onClick={() => onRatingChange(starValue)}
                        onMouseEnter={() => setHover(starValue)}
                        onMouseLeave={() => setHover(0)}
                    >
                        <Star
                            className={`h-6 w-6 cursor-pointer transition-colors ${starValue <= (hover || rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                        />
                    </button>
                );
            })}
        </div>
    );
};


export const TestimonialsClient = () => {
  const { language } = useLanguage();
  const t = translations[language].testimonials;
  const [testimonials, setTestimonials] = React.useState<TestimonialType[]>([]);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);

  React.useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const querySnapshot = await getDocs(collection(firestore, "testimonials"));
        const testimonialsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as TestimonialType));
        setTestimonials(testimonialsData);
      } catch (error) {
        console.error("Error fetching testimonials:", error);
      }
    };
    fetchTestimonials();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <motion.section 
      className="py-16 md:py-24 bg-card"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-12" variants={itemVariants}>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">{t.title}</h2>
          <div className="w-16 h-1.5 bg-accent mx-auto"></div>
        </motion.div>
        
        {testimonials.length > 0 ? (
            <motion.div variants={itemVariants}>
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
                                "{testimonial[language === 'BG' ? 'quote_bg' : 'quote_en']}"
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
            </motion.div>
        ) : (
            <motion.div className="text-center text-muted-foreground" variants={itemVariants}>
                {t.noTestimonials}
            </motion.div>
        )}

        <motion.div className="text-center mt-12" variants={itemVariants}>
            <Button onClick={() => setIsDialogOpen(true)}>{t.addTestimonial}</Button>
        </motion.div>
      </div>
      <TestimonialSubmissionDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </motion.section>
  );
};
