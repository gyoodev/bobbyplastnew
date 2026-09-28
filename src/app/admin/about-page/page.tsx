"use client";

import { useEffect, useState, ChangeEvent, useRef } from "react";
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
import { X, Info, Images, UploadCloud, Save, Loader2, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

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
        if (docSnap.exists()) {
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
        }
      } catch (error: any) {
        toast({ variant: "destructive", title: t.toasts.fetchError, description: error.message });
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, [toast, t.toasts.fetchError]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setSettings(prev => ({ ...prev, [id]: value }));
  };

  const handleGalleryChange = (e: ChangeEvent<HTMLInputElement>) => {
    galleryPreviews.forEach(url => URL.revokeObjectURL(url));
    setGalleryFiles([]);
    setGalleryPreviews([]);
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setGalleryFiles(files);
      setGalleryPreviews(files.map(file => URL.createObjectURL(file)));
    }
  };

  const handleRemoveExistingImage = (url: string) => {
    setSettings(prev => ({
      ...prev,
      about_page_gallery: prev.about_page_gallery?.filter(imgUrl => imgUrl !== url),
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const dataToSave: any = { ...settings };

      if (!dataToSave.about_page_title_en && dataToSave.about_page_title_bg) {
        try {
          const { translatedText } = await translateText({ text: settings.about_page_title_bg!, targetLang: 'EN-GB' });
          dataToSave.about_page_title_en = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
        } catch {}
      }
      if (!dataToSave.about_page_subtitle_en && dataToSave.about_page_subtitle_bg) {
        try {
          const { translatedText } = await translateText({ text: settings.about_page_subtitle_bg!, targetLang: 'EN-GB' });
          dataToSave.about_page_subtitle_en = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
        } catch {}
      }
      if (!dataToSave.about_page_p1_en && dataToSave.about_page_p1_bg) {
        try {
          const { translatedText } = await translateText({ text: settings.about_page_p1_bg!, targetLang: 'EN-GB' });
          dataToSave.about_page_p1_en = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
        } catch {}
      }
      if (!dataToSave.about_page_p2_en && dataToSave.about_page_p2_bg) {
        try {
          const { translatedText } = await translateText({ text: settings.about_page_p2_bg!, targetLang: 'EN-GB' });
          dataToSave.about_page_p2_en = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
        } catch {}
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
      dataToSave.about_page_gallery = newGalleryUrls;

      const settingsRef = doc(firestore, "site_settings", "config");
      await setDoc(settingsRef, dataToSave, { merge: true });

      setSettings(dataToSave);
      toast({ title: t.toasts.saveSuccess });
      setGalleryFiles([]);
      setGalleryPreviews([]);
      if (galleryInputRef.current) galleryInputRef.current.value = "";
    } catch (error: any) {
      toast({ variant: "destructive", title: t.toasts.saveError, description: error.message });
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-4 sm:p-6 md:p-8 space-y-6 max-w-5xl mx-auto">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-96 w-full rounded-2xl" />
        <Skeleton className="h-64 w-full rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20 shadow-xs">
            <Info className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">{t.title}</h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              {language === 'BG' ? 'Редактирайте съдържанието и галерията на страница „За нас“' : 'Manage narrative copy and company photo gallery for About page'}
            </p>
          </div>
        </div>

        <Button
          size="lg"
          onClick={handleSave}
          disabled={isSaving}
          className="rounded-xl shadow-sm hover:shadow transition-all gap-2"
        >
          {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {isSaving ? t.saving : t.save}
        </Button>
      </div>

      {/* Main Text Content Card */}
      <Card className="rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xs shadow-xs overflow-hidden">
        <CardHeader className="border-b border-border/60 bg-muted/20">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-primary/10 text-primary">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <CardTitle className="text-lg font-bold">{t.text.title}</CardTitle>
                <Badge variant="outline" className="text-[10px] uppercase font-mono py-0">BG → EN</Badge>
              </div>
              <CardDescription className="text-xs">{t.text.description}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="about_page_title_bg" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {t.text.page_title}
              </Label>
              <Input
                id="about_page_title_bg"
                value={settings.about_page_title_bg}
                onChange={handleChange}
                className="rounded-xl bg-background/80"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="about_page_subtitle_bg" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {t.text.page_subtitle}
              </Label>
              <Input
                id="about_page_subtitle_bg"
                value={settings.about_page_subtitle_bg}
                onChange={handleChange}
                className="rounded-xl bg-background/80"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="about_page_p1_bg" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t.text.p1}
            </Label>
            <Textarea
              id="about_page_p1_bg"
              value={settings.about_page_p1_bg}
              onChange={handleChange}
              rows={4}
              className="rounded-xl bg-background/80 leading-relaxed"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="about_page_p2_bg" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t.text.p2}
            </Label>
            <Textarea
              id="about_page_p2_bg"
              value={settings.about_page_p2_bg}
              onChange={handleChange}
              rows={4}
              className="rounded-xl bg-background/80 leading-relaxed"
            />
          </div>
        </CardContent>
      </Card>

      {/* Gallery Photos Card */}
      <Card className="rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xs shadow-xs overflow-hidden">
        <CardHeader className="border-b border-border/60 bg-muted/20">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-primary/10 text-primary">
              <Images className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-lg font-bold">{t.gallery.title}</CardTitle>
              <CardDescription className="text-xs">{t.gallery.description}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          {/* File Upload Dropzone */}
          <div className="relative border-2 border-dashed border-border/80 hover:border-primary/60 rounded-2xl p-6 text-center transition-colors bg-muted/10">
            <input
              id="gallery-upload"
              type="file"
              multiple
              accept="image/*"
              onChange={handleGalleryChange}
              ref={galleryInputRef}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <div className="flex flex-col items-center justify-center pointer-events-none">
              <div className="p-3 rounded-full bg-primary/10 text-primary mb-2">
                <UploadCloud className="h-6 w-6" />
              </div>
              <p className="text-sm font-semibold text-foreground">{t.gallery.upload}</p>
              <p className="text-xs text-muted-foreground mt-1">PNG, JPG, WebP (multiple files allowed)</p>
            </div>
          </div>

          {/* Existing Gallery Images */}
          {settings.about_page_gallery && settings.about_page_gallery.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  {t.gallery.current_images} ({settings.about_page_gallery.length})
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {settings.about_page_gallery.map((url) => (
                  <div key={url} className="group relative aspect-4/3 rounded-xl overflow-hidden ring-1 ring-border/50 bg-muted">
                    <Image src={url} alt="Gallery item" fill className="object-cover" />
                    <button
                      type="button"
                      onClick={() => handleRemoveExistingImage(url)}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-destructive text-destructive-foreground opacity-90 hover:opacity-100 shadow-md transition-opacity"
                    >
                      <X className="h-3.5 w-3.5" />
                      <span className="sr-only">{t.gallery.remove_image}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* New Upload Previews */}
          {galleryPreviews.length > 0 && (
            <div className="space-y-3 pt-3 border-t border-border/50">
              <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">
                {language === 'BG' ? `Нови изображения за качване (${galleryPreviews.length})` : `New uploads preview (${galleryPreviews.length})`}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {galleryPreviews.map((url, i) => (
                  <div key={i} className="relative aspect-4/3 rounded-xl overflow-hidden ring-2 ring-emerald-500/50 bg-muted">
                    <Image src={url} alt={`Preview ${i + 1}`} fill className="object-cover" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {(!settings.about_page_gallery || settings.about_page_gallery.length === 0) && galleryPreviews.length === 0 && (
            <p className="text-xs text-muted-foreground text-center py-4">{t.gallery.no_images}</p>
          )}
        </CardContent>
      </Card>

      {/* Floating Save Action Bar */}
      <div className="sticky bottom-6 p-4 rounded-2xl border border-border/70 bg-card/90 backdrop-blur-md shadow-lg flex items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground hidden sm:block">
          {language === 'BG'
            ? 'Не забравяйте да запазите промените след качване на снимки.'
            : 'Remember to save changes after uploading new images.'}
        </p>
        <Button
          size="lg"
          onClick={handleSave}
          disabled={isSaving}
          className="rounded-xl shadow-xs gap-2 ml-auto w-full sm:w-auto"
        >
          {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {isSaving ? t.saving : t.save}
        </Button>
      </div>
    </div>
  );
}
