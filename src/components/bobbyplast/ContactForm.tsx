"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { Loader2, Send, CheckCircle2, Shield, Sparkles } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Името трябва да е поне 2 символа / Name must be at least 2 characters."),
  phone: z.string().min(8, "Моля въведете валиден телефон / Please enter a valid phone number."),
  email: z.string().email("Невалиден имейл адрес / Invalid email address."),
  message: z.string().min(5, "Съобщението трябва да е поне 5 символа / Message is too short.").max(800, "Съобщението е твърде дълго / Message is too long."),
});

type FormData = z.infer<typeof formSchema>;

const SERVICE_CHIPS = [
  { id: "pvc", labelBg: "PVC Дограма", labelEn: "PVC Windows" },
  { id: "aluminum", labelBg: "Алуминий", labelEn: "Aluminum" },
  { id: "sliding", labelBg: "Плъзгащи системи", labelEn: "Sliding Systems" },
  { id: "complex", labelBg: "Цялостен обект", labelEn: "Full Project" },
  { id: "service", labelBg: "Ремонт / Регулиране", labelEn: "Maintenance" },
];

export function ContactForm() {
  const { toast } = useToast();
  const { language } = useLanguage();
  const isBG = language === 'BG';
  const t = translations[language].contactForm;

  const [selectedService, setSelectedService] = useState<string>("pvc");
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      message: "",
    },
  });

  async function onSubmit(data: FormData) {
    try {
      const activeChip = SERVICE_CHIPS.find(c => c.id === selectedService);
      const serviceLabel = activeChip ? (isBG ? activeChip.labelBg : activeChip.labelEn) : selectedService;
      
      const enrichedMessage = `[Категория: ${serviceLabel}]\n${data.message}`;

      const payload = {
        name: data.name,
        phone: data.phone,
        email: data.email,
        message: enrichedMessage,
        language: language,
      };

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Server responded with an error');
      }

      setIsSuccess(true);
      toast({
        title: t.successTitle,
        description: t.successDescription,
      });
      form.reset({ name: '', phone: '', email: '', message: '' });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: t.errorTitle,
        description: error.message || t.errorDescription,
      });
    }
  }

  return (
    <div className="space-y-6">
      {/* Service Type Chips */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2.5">
          {isBG ? "Изберете интерес / услуга:" : "Select your interest:"}
        </label>
        <div className="flex flex-wrap gap-2">
          {SERVICE_CHIPS.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() => setSelectedService(chip.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                selectedService === chip.id
                  ? "bg-primary text-primary-foreground shadow-sm shadow-primary/30"
                  : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground border border-border/60"
              }`}
            >
              {isBG ? chip.labelBg : chip.labelEn}
            </button>
          ))}
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem className="space-y-1.5">
                  <FormLabel className="text-xs font-semibold text-foreground">
                    {t.name}
                  </FormLabel>
                  <FormControl>
                    <Input 
                      placeholder={isBG ? "Вашите две имена" : "Your full name"} 
                      {...field} 
                      className="rounded-xl h-11 bg-background/80 border-border/80 focus:border-primary" 
                    />
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem className="space-y-1.5">
                  <FormLabel className="text-xs font-semibold text-foreground">
                    {t.phone}
                  </FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="+359 89 000 0000" 
                      {...field} 
                      className="rounded-xl h-11 bg-background/80 border-border/80 focus:border-primary" 
                    />
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="space-y-1.5">
                <FormLabel className="text-xs font-semibold text-foreground">
                  {t.email}
                </FormLabel>
                <FormControl>
                  <Input 
                    placeholder="name@example.com" 
                    type="email" 
                    {...field} 
                    className="rounded-xl h-11 bg-background/80 border-border/80 focus:border-primary" 
                  />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem className="space-y-1.5">
                <FormLabel className="text-xs font-semibold text-foreground">
                  {t.message}
                </FormLabel>
                <FormControl>
                  <Textarea
                    placeholder={isBG 
                      ? "Опишете накратко вашия обект, приблизителни размери или конкретни изисквания..." 
                      : "Describe your project, approximate dimensions, or requirements..."}
                    {...field}
                    rows={4}
                    className="rounded-xl bg-background/80 border-border/80 focus:border-primary leading-relaxed resize-none text-sm"
                  />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />

          <div className="pt-2">
            <Button
              type="submit"
              size="lg"
              className="w-full rounded-xl h-12 font-bold bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl transition-all gap-2"
              disabled={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>{t.submitting}</span>
                </>
              ) : isSuccess ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                  <span>{isBG ? "Запитването е изпратено!" : "Message Sent Successfully!"}</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>{t.submit}</span>
                </>
              )}
            </Button>
          </div>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground pt-1">
            <Shield className="w-3.5 h-3.5 text-accent" />
            <span>{isBG ? "Вашите данни са защитени и не се споделят с трети страни." : "Your data is protected under GDPR regulations."}</span>
          </div>
        </form>
      </Form>
    </div>
  );
}
