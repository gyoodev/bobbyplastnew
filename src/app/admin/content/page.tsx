
"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAdmin } from "@/context/admin-context";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { firestore } from "@/lib/firebase/client";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import type { SiteSettings } from "@/lib/types";
import { translateText } from "@/ai/flows/translate-text";

type ContentSettings = Pick<SiteSettings, 'hero_title_bg' | 'hero_subtitle_bg' | 'about_p1_bg' | 'about_p2_bg' | 'stats'>;

const StatsSettings = ({ initialStats }: { initialStats: SiteSettings['stats'] }) => {
    const { language } = useLanguage();
    const t = translations[language].adminContent.stats;
    const { toast } = useToast();
    const [stats, setStats] = useState(initialStats);
    const [isSaving, setIsSaving] = useState(false);

    const handleStatChange = (field: keyof SiteSettings['stats'], value: string) => {
        setStats(prev => ({...prev, [field]: Number(value) || 0 }));
    }

    const handleSaveStats = async () => {
        setIsSaving(true);
        try {
            const settingsRef = doc(firestore, "site_settings", "config");
            await updateDoc(settingsRef, { stats: stats });
            toast({ title: translations.EN.adminSettings.toasts.saveSuccess });
        } catch (error: any) {
            toast({ variant: "destructive", title: translations.EN.adminSettings.toasts.saveError, description: error.message });
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>{t.title}</CardTitle>
                <CardDescription>{t.description}</CardDescription>
            </CardHeader>
            <CardContent className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
                 <div className="space-y-2">
                    <Label htmlFor="stats_experience">{t.experience}</Label>
                    <Input id="stats_experience" type="number" value={stats.experience} onChange={e => handleStatChange('experience', e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="stats_clients">{t.clients}</Label>
                    <Input id="stats_clients" type="number" value={stats.clients} onChange={e => handleStatChange('clients', e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="stats_production">{t.production}</Label>
                    <Input id="stats_production" type="number" value={stats.production} onChange={e => handleStatChange('production', e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="stats_awards">{t.awards}</Label>
                    <Input id="stats_awards" type="number" value={stats.awards} onChange={e => handleStatChange('awards', e.target.value)} />
                </div>
            </CardContent>
             <CardContent>
                <Button onClick={handleSaveStats} disabled={isSaving}>
                    {isSaving ? translations.EN.adminSettings.saving : translations.EN.adminSettings.save} Stats
                </Button>
            </CardContent>
        </Card>
    );
};


export default function ContentManagementPage() {
    const { setPageTitle } = useAdmin();
    const { language } = useLanguage();
    const t = translations[language].adminContent;
    const [settings, setSettings] = useState<ContentSettings | null>(null);
    const [loading, setLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        setPageTitle(t.title);
    }, [setPageTitle, language, t.title]);

    useEffect(() => {
        const fetchSettings = async () => {
            setLoading(true);
            try {
                const docRef = doc(firestore, "site_settings", "config");
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    const data = docSnap.data() as SiteSettings;
                    setSettings({
                        hero_title_bg: data.hero_title_bg || '',
                        hero_subtitle_bg: data.hero_subtitle_bg || '',
                        about_p1_bg: data.about_p1_bg || '',
                        about_p2_bg: data.about_p2_bg || '',
                        stats: data.stats || { experience: 0, clients: 0, production: 0, awards: 0 },
                    });
                }
            } catch (error: any) {
                toast({ variant: "destructive", title: t.toasts.fetchError, description: error.message });
            } finally {
                setLoading(false);
            }
        }
        fetchSettings();
    }, [toast, t.toasts.fetchError]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setSettings(prev => prev ? ({ ...prev, [id]: value }) : null);
    }

    const handleSave = async () => {
        if (!settings) return;
        setIsSaving(true);
        try {
            const dataToSave: any = {
                hero_title_bg: settings.hero_title_bg,
                hero_subtitle_bg: settings.hero_subtitle_bg,
                about_p1_bg: settings.about_p1_bg,
                about_p2_bg: settings.about_p2_bg,
            };

            if (settings.hero_title_bg) {
                const { translatedText } = await translateText({ text: settings.hero_title_bg, targetLang: 'EN-GB' });
                dataToSave.hero_title_en = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
            }
            if (settings.hero_subtitle_bg) {
                const { translatedText } = await translateText({ text: settings.hero_subtitle_bg, targetLang: 'EN-GB' });
                dataToSave.hero_subtitle_en = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
            }
            if (settings.about_p1_bg) {
                const { translatedText } = await translateText({ text: settings.about_p1_bg, targetLang: 'EN-GB' });
                dataToSave.about_p1_en = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
            }
            if (settings.about_p2_bg) {
                const { translatedText } = await translateText({ text: settings.about_p2_bg, targetLang: 'EN-GB' });
                dataToSave.about_p2_en = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
            }

            const settingsRef = doc(firestore, "site_settings", "config");
            await setDoc(settingsRef, dataToSave, { merge: true });

            toast({ title: t.toasts.saveSuccess });
        } catch (error: any) {
            toast({ variant: "destructive", title: t.toasts.saveError, description: error.message });
        } finally {
            setIsSaving(false);
        }
    }

    if (loading || !settings) {
        return (
            <div className="p-4 sm:p-6 md:p-8 grid gap-6 max-w-4xl mx-auto">
                <Skeleton className="h-80 w-full" />
                <Skeleton className="h-80 w-full" />
                <Skeleton className="h-40 w-full" />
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
                        <CardTitle>{t.hero.title}</CardTitle>
                        <CardDescription>{t.hero.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="hero_title_bg">{t.hero.hero_title}</Label>
                            <Input id="hero_title_bg" value={settings.hero_title_bg} onChange={handleChange} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="hero_subtitle_bg">{t.hero.hero_subtitle}</Label>
                            <Textarea id="hero_subtitle_bg" value={settings.hero_subtitle_bg} onChange={handleChange} rows={3} />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>{t.homepage.title}</CardTitle>
                        <CardDescription>{t.homepage.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="about_p1_bg">{t.homepage.about_p1}</Label>
                            <Textarea id="about_p1_bg" value={settings.about_p1_bg} onChange={handleChange} rows={4} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="about_p2_bg">{t.homepage.about_p2}</Label>
                            <Textarea id="about_p2_bg" value={settings.about_p2_bg} onChange={handleChange} rows={4} />
                        </div>
                    </CardContent>
                </Card>
                
                <StatsSettings initialStats={settings.stats} />

                <div className="flex justify-start">
                    <Button size="lg" onClick={handleSave} disabled={isSaving}>
                        {isSaving ? t.saving : t.save}
                    </Button>
                </div>
            </div>
        </div>
    );
}
