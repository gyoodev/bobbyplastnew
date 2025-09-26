
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { firestore } from "@/lib/firebase/client";
import { doc, setDoc, addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { translateText } from "@/ai/flows/translate-text";
import type { Testimonial } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type TestimonialFormProps = {
  testimonial?: Testimonial | null;
};

export const TestimonialForm = ({ testimonial = null }: TestimonialFormProps) => {
    const router = useRouter();
    const { language } = useLanguage();
    const t = translations[language].adminTestimonials.dialog;
    const { toast } = useToast();
    const [isSaving, setIsSaving] = useState(false);

    const [formData, setFormData] = useState({ name: "", company: "", quote_bg: "" });

    useEffect(() => {
        if(testimonial) {
            setFormData({
                name: testimonial.name,
                company: testimonial.company || "",
                quote_bg: testimonial.quote_bg,
            });
        }
    }, [testimonial]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({...prev, [id]: value }));
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            let quoteEN = testimonial?.quote_en || "";
            if (!quoteEN && formData.quote_bg) {
                const { translatedText } = await translateText({ text: formData.quote_bg, targetLang: 'EN-GB' });
                quoteEN = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
            }
            
            const dataToSave: Omit<Testimonial, 'id'> = {
                name: formData.name,
                company: formData.company,
                quote_en: quoteEN,
                quote_bg: formData.quote_bg,
                rating: testimonial?.rating || 5, // Preserve existing rating or default
                createdAt: testimonial?.createdAt ? testimonial.createdAt : new Date().toISOString()
            };

            if (testimonial) {
                const { createdAt, ...updateData } = dataToSave;
                await setDoc(doc(firestore, "testimonials", testimonial.id), updateData, { merge: true });
            } else {
                const newDocRef = doc(collection(firestore, "testimonials"));
                await setDoc(newDocRef, { ...dataToSave, createdAt: serverTimestamp() });
            }
            
            toast({ title: t.toasts.saveSuccess });
            router.push("/admin/testimonials");
            router.refresh();
        } catch (error: any) {
             toast({ variant: 'destructive', title: t.toasts.saveError, description: error.message });
        } finally {
            setIsSaving(false);
        }
    }
    
    return (
        <form onSubmit={handleSubmit} className="grid gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>{testimonial ? t.editTitle : t.addTitle}</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="name">{t.labels.name}</Label>
                        <Input id="name" value={formData.name} onChange={handleChange} placeholder={t.placeholders.name} required />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="company">{t.labels.company}</Label>
                        <Input id="company" value={formData.company} onChange={handleChange} placeholder={t.placeholders.company} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="quote_bg">{t.labels.quoteBg}</Label>
                        <Textarea id="quote_bg" value={formData.quote_bg} onChange={handleChange} required />
                    </div>
                     {testimonial?.rating && (
                         <div className="space-y-2">
                            <Label>Rating</Label>
                            <Input value={`${testimonial.rating} / 5`} readOnly disabled />
                         </div>
                     )}
                </CardContent>
            </Card>

            <div className="flex justify-end">
                <Button type="submit" size="lg" disabled={isSaving}>{isSaving ? t.saving : t.save}</Button>
            </div>
        </form>
    )
}
