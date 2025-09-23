
"use client";

import { useEffect, useState, useReducer, ChangeEvent, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAdmin } from "@/context/admin-context";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { firestore } from "@/lib/firebase/client";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import type { SiteSettings } from "@/lib/types";
import { translateText } from "@/ai/flows/translate-text";
import Image from "next/image";
import { X } from "lucide-react";


const initialSettingsState: Partial<SiteSettings> = {
    about_page_title_bg: '',
    about_page_subtitle_bg: '',
    about_page_p1_bg: '',
    about_page_p2_bg: '',
    about_page_gallery: [],
};


export default function AboutPageSettings() {
  const { setPageTitle } = useAdmin();
  const { language } = useLanguage();
  const t = translations[language].adminAboutPage;
  const [settings, setSettings] = useState(initialSettingsState);
  const [originalSettings, setOriginalSettings] = useState(initialSettingsState);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
  const [galleryPreviews, setGalleryPreviews] = useState<string[]>([]);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setPageTitle(t.title);
  }, [setPageTitle, language, t.title]);
  
  useEffect(() => {
    const fetchSettings = async () => {
        try {
            const docRef = doc(firestore, "site_settings", "config");
            const docSnap = await getDoc(docRef);
            if(docSnap.exists()) {
                const data = docSnap.data();
                const currentSettings = {
                    about_page_title_bg: data.about_page_title_bg || '',
                    about_page_subtitle_bg: data.about_page_subtitle_bg || '',
                    about_page_p1_bg: data.about_page_p1_bg || '',
                    about_page_p2_bg: data.about_page_p2_bg || '',
                    about_page_gallery: data.about_page_gallery || [],
                    about_page_title_en: data.about_page_title_en || '',
                    about_page_subtitle_en: data.about_page_subtitle_en || '',
                    about_page_p1_en: data.about_page_p1_en || '',
                    about_page_p2_en: data.about_page_p2_en || '',
                };
                setSettings(currentSettings);
                setOriginalSettings(currentSettings);
            }
        } catch(error: any) {
            toast({ variant: "destructive", title: t.toasts.fetchError, description: error.message });
        } finally {
            setLoading(false);
        }
    }
    fetchSettings();
  }, [toast, t.toasts.fetchError]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setSettings(prev => ({...prev, [id]: value }));
  }

  const handleGalleryChange = (e: ChangeEvent<HTMLInputElement>) => {
    galleryPreviews.forEach(url => URL.revokeObjectURL(url));
    setGalleryFiles([]);
    setGalleryPreviews([]);
    if (e.target.files) {
        const files = Array.from(e.target.files);
        setGalleryFiles(files);
        setGalleryPreviews(files.map(file => URL.createObjectURL(file)));
    }
  }

  const handleRemoveExistingImage = (url: string) => {
    setSettings(prev => ({
        ...prev,
        about_page_gallery: prev.about_page_gallery?.filter(imgUrl => imgUrl !== url)
    }));
  }

  const handleSave = async () => {
    setIsSaving(true);
    try {
        const fullDataToSave: any = { ...settings };
        
        if (settings.about_page_title_bg !== originalSettings.about_page_title_bg || !originalSettings.about_page_title_en) {
            const { translatedText: titleEN } = await translateText({ text: settings.about_page_title_bg!, targetLang: 'EN-GB' });
            fullDataToSave.about_page_title_en = titleEN.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
        }
        if (settings.about_page_subtitle_bg !== originalSettings.about_page_subtitle_bg || !originalSettings.about_page_subtitle_en) {
            const { translatedText: subtitleEN } = await translateText({ text: settings.about_page_subtitle_bg!, targetLang: 'EN-GB' });
            fullDataToSave.about_page_subtitle_en = subtitleEN.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
        }
        if (settings.about_page_p1_bg !== originalSettings.about_page_p1_bg || !originalSettings.about_page_p1_en) {
            const { translatedText: p1EN } = await translateText({ text: settings.about_page_p1_bg!, targetLang: 'EN-GB' });
            fullDataToSave.about_page_p1_en = p1EN.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
        }
        if (settings.about_page_p2_bg !== originalSettings.about_page_p2_bg || !originalSettings.about_page_p2_en) {
            const { translatedText: p2EN } = await translateText({ text: settings.about_page_p2_bg!, targetLang: 'EN-GB' });
            fullDataToSave.about_page_p2_en = p2EN.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
        }

        const newGalleryUrls: string[] = [...(settings.about_page_gallery || [])];
        if (galleryFiles.length > 0) {
            for (const file of galleryFiles) {
                const uploadFormData = new FormData();
                uploadFormData.append('image', file);
                const response = await fetch('/api/upload', {
                    method: 'POST',
                    body: uploadFormData,
                });
                const result = await response.json();
                if (!response.ok) {
                    throw new Error(result.message || `Failed to upload image ${file.name}`);
                }
                newGalleryUrls.push(result.imageUrl);
            }
        }
        fullDataToSave.about_page_gallery = newGalleryUrls;
        
        const settingsRef = doc(firestore, "site_settings", "config");
        await setDoc(settingsRef, fullDataToSave, { merge: true });
        
        setSettings(fullDataToSave);
        setOriginalSettings(fullDataToSave);

        toast({ title: t.toasts.saveSuccess });
        setGalleryFiles([]);
        setGalleryPreviews([]);
        if (galleryInputRef.current) galleryInputRef.current.value = "";

    } catch(error: any) {
        toast({ variant: "destructive", title: t.toasts.saveError, description: error.message });
    } finally {
        setIsSaving(false);
    }
  }
  
  if (loading) {
      return (
          <div className="p-4 sm:p-6 md:p-8 grid gap-6 max-w-4xl mx-auto">
              <Skeleton className="h-96 w-full" />
              <Skeleton className="h-80 w-full" />
              <div className="flex justify-start">
                <Skeleton className="h-12 w-32" />
              </div>
          </div>
      )
  }

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <Card>
            <CardHeader>
                <CardTitle>{t.text.title}</CardTitle>
                <CardDescription>{t.text.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="about_page_title_bg">{t.text.page_title}</Label>
                        <Input id="about_page_title_bg" value={settings.about_page_title_bg} onChange={handleChange} />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="about_page_subtitle_bg">{t.text.page_subtitle}</Label>
                        <Input id="about_page_subtitle_bg" value={settings.about_page_subtitle_bg} onChange={handleChange} />
                    </div>
                 </div>
                 <div className="space-y-2">
                    <Label htmlFor="about_page_p1_bg">{t.text.p1}</Label>
                    <Textarea id="about_page_p1_bg" value={settings.about_page_p1_bg} onChange={handleChange} rows={4} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="about_page_p2_bg">{t.text.p2}</Label>
                    <Textarea id="about_page_p2_bg" value={settings.about_page_p2_bg} onChange={handleChange} rows={4} />
                </div>
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>{t.gallery.title}</CardTitle>
                <CardDescription>{t.gallery.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="gallery-upload">{t.gallery.upload}</Label>
                    <Input id="gallery-upload" type="file" multiple onChange={handleGalleryChange} ref={galleryInputRef} />
                </div>

                {(settings.about_page_gallery?.length || 0) > 0 || galleryPreviews.length > 0 ? (
                    <div className="space-y-4">
                        {settings.about_page_gallery && settings.about_page_gallery.length > 0 && (
                             <div>
                                <p className="text-sm font-medium text-muted-foreground mb-2">{t.gallery.current_images}</p>
                                <div className="flex flex-wrap gap-4">
                                {settings.about_page_gallery.map(url => (
                                    <div key={url} className="relative w-32 h-32">
                                        <Image src={url} alt="Current gallery image" fill className="object-cover rounded-md" />
                                        <Button type="button" variant="destructive" size="icon" className="absolute -top-2 -right-2 h-6 w-6" onClick={() => handleRemoveExistingImage(url)}>
                                            <X className="h-4 w-4" />
                                            <span className="sr-only">{t.gallery.remove_image}</span>
                                        </Button>
                                    </div>
                                ))}
                                </div>
                             </div>
                        )}
                        {galleryPreviews.length > 0 && (
                            <div>
                                <p className="text-sm font-medium text-muted-foreground mb-2">New Images Preview</p>
                                <div className="flex flex-wrap gap-4">
                                {galleryPreviews.map((url, i) => (
                                    <div key={i} className="relative w-32 h-32">
                                        <Image src={url} alt={`Preview ${i+1}`} fill className="object-cover rounded-md" />
                                    </div>
                                ))}
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    <p className="text-sm text-muted-foreground">{t.gallery.no_images}</p>
                )}

            </CardContent>
        </Card>
        
        <div className="flex justify-start">
            <Button size="lg" onClick={handleSave} disabled={isSaving}>
                {isSaving ? t.saving : t.save}
            </Button>
        </div>
      </div>
    </div>
  );
}
