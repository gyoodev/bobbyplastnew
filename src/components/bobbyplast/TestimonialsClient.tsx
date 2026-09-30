"use client";

import * as React from "react";
import { Quote, Star, MessageSquarePlus, CheckCircle2, ChevronLeft, ChevronRight, Award } from "lucide-react";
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
import { useAnimeInView } from "@/lib/anime";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs } from "firebase/firestore";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "../ui/badge";

const testimonialFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  rating: z.number().min(1).max(5),
  message: z.string().min(10, "Message must be at least 10 characters.").max(500, "Message is too long."),
});

type TestimonialFormData = z.infer<typeof testimonialFormSchema>;

const StarRating = ({
  rating,
  onRatingChange,
}: {
  rating: number;
  onRatingChange: (rating: number) => void;
}) => {
  const [hoverRating, setHoverRating] = React.useState(0);

  return (
    <div className="flex items-center gap-1.5 p-2 rounded-xl bg-muted/40 w-fit">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onRatingChange(star)}
          onMouseEnter={() => setHoverRating(star)}
          onMouseLeave={() => setHoverRating(0)}
          className="p-1 focus:outline-none transition-transform hover:scale-125"
        >
          <Star
            className={`h-6 w-6 ${
              (hoverRating || rating) >= star
                ? "text-amber-400 fill-amber-400"
                : "text-muted-foreground/30"
            }`}
          />
        </button>
      ))}
    </div>
  );
};

const TestimonialSubmissionDialog = ({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) => {
  const { t: dt } = useLanguage();
  const t = {
    title: dt('Споделете вашето мнение'),
    description: dt('Вашата обратна връзка ни помага да поддържаме най-високи стандарти.'),
    name: dt('Вашето име'),
    namePlaceholder: dt('Иван Иванов'),
    email: dt('Имейл адрес'),
    emailPlaceholder: 'ivan@example.com',
    rating: dt('Оценка'),
    message: dt('Вашият отзив'),
    messagePlaceholder: dt('Опишете вашия опит с продуктите и монтажа на BobbyPlast...'),
    submit: dt('Изпрати отзив'),
    successTitle: dt('Благодарим ви за отзива!'),
    successDescription: dt('Вашият отзив ще бъде публикуван след преглед.'),
    errorTitle: dt('Грешка'),
    errorDescription: dt('Възникна проблем. Моля, опитайте отново.'),
  };
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const form = useForm<TestimonialFormData>({
    resolver: zodResolver(testimonialFormSchema),
    defaultValues: {
      name: "",
      email: "",
      rating: 5,
      message: "",
    },
  });

  const onSubmit = async (data: TestimonialFormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Server error');
      toast({ title: t.successTitle, description: t.successDescription });
      form.reset();
      onOpenChange(false);
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: t.errorTitle,
        description: error.message || t.errorDescription,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] rounded-3xl p-6 sm:p-8">
        <DialogHeader className="space-y-1">
          <DialogTitle className="text-xl font-bold">{t.title}</DialogTitle>
          <DialogDescription className="text-xs">{t.description}</DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-2">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {t.name}
                  </FormLabel>
                  <FormControl>
                    <Input placeholder={t.namePlaceholder} {...field} className="rounded-xl" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {t.email}
                  </FormLabel>
                  <FormControl>
                    <Input placeholder={t.emailPlaceholder} {...field} className="rounded-xl" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="rating"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {t.rating}
                  </FormLabel>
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
                  <FormLabel className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {t.message}
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder={t.messagePlaceholder}
                      rows={4}
                      {...field}
                      className="rounded-xl leading-relaxed"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter className="gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="rounded-xl"
              >
                {dt('Отказ')}
              </Button>
              <Button type="submit" disabled={isSubmitting} className="rounded-xl font-bold">
                {isSubmitting
                  ? dt('Изпращане...')
                  : t.submit}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export const TestimonialsClient = () => {
  const { language, t: dt } = useLanguage();
  const [testimonials, setTestimonials] = React.useState<TestimonialType[]>([]);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const querySnapshot = await getDocs(collection(firestore, "testimonials"));
        const testimonialsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        })) as TestimonialType[];
        setTestimonials(testimonialsData);
      } catch (error) {
        console.error("Error fetching testimonials:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTestimonials();
  }, []);

  const headerRef = useAnimeInView<HTMLDivElement>({ translateY: [12, 0], duration: 500 });
  const carouselRef = useAnimeInView<HTMLDivElement>({ translateY: [14, 0], duration: 500, delay: 100 });

  return (
    <section className="py-20 md:py-32 bg-card relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10 max-w-6xl">
        <div 
          ref={headerRef}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
            <Award className="h-3.5 w-3.5 text-accent" />
            <span>{dt('Клиентско Доверие')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            {dt('Какво споделят нашите клиенти')}
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {dt('Прочетете реални мнения от собственици на жилища и строителни партньори.')}
          </p>
        </div>

        {testimonials.length > 0 ? (
          <div 
            ref={carouselRef}
            className="max-w-4xl mx-auto"
          >
            <Carousel
              opts={{
                align: "center",
                loop: true,
              }}
              className="w-full relative"
            >
              <CarouselContent>
                {testimonials.map((testimonial) => {
                  const quote = language === 'BG' 
                    ? testimonial.quote_bg 
                    : (language === 'NL' ? dt(testimonial.quote_bg) : (testimonial.quote_en || dt(testimonial.quote_bg)));

                  return (
                    <CarouselItem key={testimonial.id}>
                      <div className="p-3">
                        <Card className="rounded-3xl border border-border/80 bg-background/80 backdrop-blur-md shadow-xl p-8 sm:p-12 text-center relative overflow-hidden group">
                          {/* Decorative Quote Mark */}
                          <div className="absolute top-6 left-6 text-primary/10 select-none pointer-events-none">
                            <Quote className="h-20 w-20" />
                          </div>

                          <CardContent className="flex flex-col items-center justify-center p-0 relative z-10 space-y-6">
                            {/* Stars */}
                            <div className="flex items-center gap-1">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-5 w-5 ${
                                    i < (testimonial.rating || 5)
                                      ? "text-amber-400 fill-amber-400"
                                      : "text-muted/40"
                                  }`}
                                />
                              ))}
                            </div>

                            {/* Quote text */}
                            <p className="text-lg sm:text-xl md:text-2xl italic font-medium text-foreground leading-relaxed max-w-2xl">
                              &ldquo;{quote}&rdquo;
                            </p>

                            {/* Client Bio */}
                            <div className="flex items-center gap-3 pt-2">
                              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-base ring-2 ring-primary/20 shrink-0">
                                {testimonial.name ? testimonial.name.charAt(0).toUpperCase() : "U"}
                              </div>
                              <div className="text-left">
                                <div className="font-bold text-foreground text-base flex items-center gap-1.5">
                                  <span>{testimonial.name}</span>
                                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                                </div>
                                {testimonial.company && (
                                  <div className="text-xs text-muted-foreground mt-0.5">
                                    {testimonial.company}
                                  </div>
                                )}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </CarouselItem>
                  );
                })}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex -left-6 lg:-left-12 h-12 w-12 rounded-full bg-card border-border/80 shadow-md hover:bg-muted" />
              <CarouselNext className="hidden md:flex -right-6 lg:-right-12 h-12 w-12 rounded-full bg-card border-border/80 shadow-md hover:bg-muted" />
            </Carousel>
          </div>
        ) : (
          <div className="text-center text-muted-foreground py-12">
            {dt('Все още няма добавени отзиви.')}
          </div>
        )}

        <div className="text-center mt-12">
          <Button
            onClick={() => setIsDialogOpen(true)}
            variant="outline"
            size="lg"
            className="rounded-full px-7 font-bold border-border/80 hover:border-primary/50 gap-2 shadow-xs"
          >
            <MessageSquarePlus className="h-4 w-4 text-primary" />
            <span>{dt('Споделете вашето мнение')}</span>
          </Button>
        </div>
      </div>

      <TestimonialSubmissionDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </section>
  );
};
