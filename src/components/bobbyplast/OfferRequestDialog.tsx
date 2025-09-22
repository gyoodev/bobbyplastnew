
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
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
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useLanguage } from "@/context/language-context";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";
import type { Service } from "@/lib/types";
import { collection, getDocs } from "firebase/firestore";
import { firestore } from "@/lib/firebase/client";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";


const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  phone: z.string().min(10, "Phone number seems invalid."),
  email: z.string().email("Invalid email address."),
  service: z.string({ required_error: "Please select a service." }),
  message: z.string().min(10, "Message must be at least 10 characters.").max(500, "Message is too long."),
  language: z.string(),
  recaptchaToken: z.string(),
});

type OfferRequestDialogProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

export default function OfferRequestDialog({
  isOpen,
  onOpenChange,
}: OfferRequestDialogProps) {
  const { language } = useLanguage();
  const { toast } = useToast();
  const { executeRecaptcha } = useGoogleReCaptcha();

  const isBG = language === 'BG';
  const t = isBG ? {
      title: 'Запитване за оферта',
      description: 'Попълнете формата по-долу и ние ще се свържем с вас с персонализирана оферта.',
      name: 'Вашето име',
      phone: 'Телефонен номер',
      email: 'Имейл адрес',
      service: 'Услуга',
      selectService: 'Изберете услуга',
      message: 'Вашето съобщение',
      submit: 'Изпрати запитване',
      submitting: 'Изпращане...',
      successTitle: 'Запитването е изпратено!',
      successDescription: 'Благодарим ви! Ще се свържем с вас скоро.',
      errorTitle: 'Грешка',
      errorDescription: 'Възникна проблем. Моля, опитайте отново.',
  } : {
      title: 'Request an Offer',
      description: 'Fill out the form below and we will get back to you with a custom quote.',
      name: 'Your Name',
      phone: 'Phone Number',
      email: 'Email Address',
      service: 'Service',
      selectService: 'Select a service',
      message: 'Your Message',
      submit: 'Send Request',
      submitting: 'Sending...',
      successTitle: 'Request Sent!',
      successDescription: 'Thank you! We will get back to you shortly.',
      errorTitle: 'Error',
      errorDescription: 'There was a problem. Please try again.',
  }

  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    const fetchServices = async () => {
        const servicesCollection = collection(firestore, 'services');
        const servicesSnapshot = await getDocs(servicesCollection);
        const servicesList = servicesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Service));
        setServices(servicesList);
    }
    fetchServices();
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      service: "",
      message: "",
      language: language,
      recaptchaToken: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!executeRecaptcha) {
        console.error("ReCaptcha not available");
        return;
    }
    const token = await executeRecaptcha('offer_request');
    try {
      const response = await fetch('/api/offers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...values, recaptchaToken: token }),
      });
      
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Server responded with an error');
      }

      toast({
        title: t.successTitle,
        description: t.successDescription,
      });
      form.reset();
      onOpenChange(false);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: t.errorTitle,
        description: error.message || t.errorDescription,
      });
    }
  }

  useEffect(() => {
    form.setValue('language', language);
  }, [language, form]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{t.title}</DialogTitle>
          <DialogDescription>{t.description}</DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t.name}</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t.phone}</FormLabel>
                    <FormControl>
                      <Input {...field} />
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
                    <FormLabel>{t.email}</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                    control={form.control}
                    name="service"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>{t.service}</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder={t.selectService} />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                {services.map(service => (
                                    <SelectItem key={service.id} value={service.id}>
                                        {isBG ? service.title_bg : service.title_en}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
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
                    <FormControl>
                      <Textarea {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? t.submitting : t.submit}
              </Button>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
