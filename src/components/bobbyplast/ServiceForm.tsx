
"use client";

import { useState, useEffect, ChangeEvent, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { X } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { firestore } from "@/lib/firebase/client";
import { doc, setDoc, addDoc, collection } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { translateText } from "@/ai/flows/translate-text";
import type { Service } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { slugify } from "@/lib/utils";

type ServiceFormProps = {
  service?: Service | null;
};

export const ServiceForm = ({ service = null }: ServiceFormProps) => {
    const router = useRouter();
    const { language } = useLanguage();
    const t = translations[language].adminServices.dialog;
    const { toast } = useToast();
    const [isSaving, setIsSaving] = useState(false);

    const [formData, setFormData] = useState({ title_bg: "", subtitle_bg: "", image_hint: "" });
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if(service) {
            const initialData = {
                title_bg: service.title_bg,
                subtitle_bg: service.subtitle_bg || "",
                image_hint: service.image_hint || "",
            };
            setFormData(initialData);
        }
    }, [service]);

    useEffect(() => {
        return () => {
          if (imagePreview) {
            URL.revokeObjectURL(imagePreview);
          }
        };
      }, [imagePreview]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({...prev, [id]: value }));
    }

    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (imagePreview) {
            URL.revokeObjectURL(imagePreview);
        }
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        } else {
            setImageFile(null);
            setImagePreview(null);
        }
    }
    
    const removeImagePreview = () => {
        if (imagePreview) URL.revokeObjectURL(imagePreview);
        setImagePreview(null);
        setImageFile(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            let titleEN = service?.title_en || "";
            let slug = service?.slug || "";

            const titleChanged = !service || formData.title_bg !== service.title_bg;

            if (titleChanged && formData.title_bg) {
                const { translatedText } = await translateText({ text: formData.title_bg, targetLang: 'EN-GB' });
                titleEN = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
                slug = slugify(titleEN);
            }
             if (!slug && titleEN) { // Fallback for new posts or posts without a slug after potential previous errors
                slug = slugify(titleEN);
            }

             if (!slug) {
                throw new Error("Could not generate a slug for the service. Ensure the title is not empty.");
            }

            let subtitleEN = service?.subtitle_en || "";
            if (!subtitleEN && formData.subtitle_bg) {
                const { translatedText } = await translateText({ text: formData.subtitle_bg, targetLang: 'EN-GB' });
                subtitleEN = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
            }

            let imageUrl = service?.image_url || '';
            if (imageFile) {
                const uploadFormData = new FormData();
                uploadFormData.append('image', imageFile);
                const response = await fetch('/api/upload', {
                    method: 'POST',
                    body: uploadFormData,
                });
                const result = await response.json();
                if (!response.ok) {
                    throw new Error(result.message || 'Image upload failed');
                }
                imageUrl = result.imageUrl;
            }


            const dataToSave = {
                title_en: titleEN,
                title_bg: formData.title_bg,
                subtitle_en: subtitleEN,
                subtitle_bg: formData.subtitle_bg,
                image_url: imageUrl,
                image_hint: formData.image_hint,
                slug: slug,
            };

            if (service) {
                await setDoc(doc(firestore, "services", service.id), dataToSave, { merge: true });
            } else {
                await addDoc(collection(firestore, "services"), dataToSave);
            }
            
            toast({ title: t.toasts.saveSuccess });
            router.push("/admin/services");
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
                    <CardTitle>{service ? t.editTitle : t.addTitle}</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-6">
                     <div className="space-y-2">
                        <Label htmlFor="title_bg">{t.labels.titleBg}</Label>
                        <Input id="title_bg" value={formData.title_bg} onChange={handleChange} required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="subtitle_bg">{t.labels.subtitleBg}</Label>
                        <Textarea id="subtitle_bg" value={formData.subtitle_bg} onChange={handleChange} />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="image_hint">{t.labels.hint}</Label>
                        <Input id="image_hint" value={formData.image_hint} onChange={handleChange} placeholder={t.placeholders.hint} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="image">{t.labels.image}</Label>
                        <Input id="image" type="file" onChange={handleImageChange} accept="image/*" ref={fileInputRef}/>
                        <div className="flex flex-wrap gap-2 mt-2">
                           {imagePreview ? (
                               <div className="relative w-24 h-24">
                                 <Image src={imagePreview} alt="New Preview" width={96} height={96} className="rounded-md object-cover"/>
                                 <Button type="button" variant="destructive" size="icon" className="absolute -top-2 -right-2 h-6 w-6 rounded-full" onClick={removeImagePreview}>
                                     <X className="h-4 w-4"/>
                                 </Button>
                               </div>
                           ) : service?.image_url && (
                               <div className="relative w-24 h-24">
                                 <p className="text-xs text-muted-foreground absolute -top-4 left-0">{t.labels.currentImage}</p>
                                 <Image src={service.image_url} alt="Current" width={96} height={96} className="rounded-md object-cover"/>
                               </div>
                           )}
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="flex justify-end">
                <Button type="submit" size="lg" disabled={isSaving}>{isSaving ? t.saving : t.save}</Button>
            </div>
        </form>
    )
}
