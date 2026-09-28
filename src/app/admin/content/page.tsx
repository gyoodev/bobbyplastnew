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
import { LayoutTemplate, Sparkles, Home, BarChart3, Save, Loader2, Award, Users, Clock, Factory } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type ContentSettings = Pick<SiteSettings, 'hero_title_bg' | 'hero_subtitle_bg' | 'about_p1_bg' | 'about_p2_bg' | 'stats'>;

const StatsSettings = ({
  initialStats,
  onSaveDone,
}: {
  initialStats: SiteSettings['stats'];
  onSaveDone?: () => void;
}) => {
  const { language } = useLanguage();
  const t = translations[language].adminContent.stats;
  const { toast } = useToast();
  const [stats, setStats] = useState(initialStats || { experience: 0, clients: 0, production: 0, awards: 0 });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (initialStats) setStats(initialStats);
  }, [initialStats]);

  const handleStatChange = (field: keyof SiteSettings['stats'], value: string) => {
    setStats(prev => ({ ...prev, [field]: Number(value) || 0 }));
  };

  const handleSaveStats = async () => {
    setIsSaving(true);
    try {
      const settingsRef = doc(firestore, "site_settings", "config");
      await updateDoc(settingsRef, { stats: stats });
      toast({ title: translations.EN.adminSettings.toasts.saveSuccess });
      if (onSaveDone) onSaveDone();
    } catch (error: any) {
      toast({ variant: "destructive", title: translations.EN.adminSettings.toasts.saveError, description: error.message });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Card className="rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xs shadow-xs overflow-hidden">
      <CardHeader className="border-b border-border/60 bg-muted/20 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-primary/10 text-primary">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-lg font-bold">{t.title}</CardTitle>
              <CardDescription className="text-xs">{t.description}</CardDescription>
            </div>
          </div>
          <Button
            size="sm"
            onClick={handleSaveStats}
            disabled={isSaving}
            className="rounded-xl shadow-xs"
          >
            {isSaving ? <Loader2 className="h-4 w-4 animate-spin mr-1.5" /> : <Save className="h-4 w-4 mr-1.5" />}
            {isSaving ? translations[language].adminSettings.saving : translations[language].adminSettings.save}
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl border border-border/60 bg-muted/20 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              <Clock className="h-4 w-4 text-primary" />
              <Label htmlFor="stats_experience" className="cursor-pointer">{t.experience}</Label>
            </div>
            <Input
              id="stats_experience"
              type="number"
              value={stats.experience}
              onChange={e => handleStatChange('experience', e.target.value)}
              className="rounded-xl font-bold text-lg bg-background/80"
            />
          </div>

          <div className="p-4 rounded-xl border border-border/60 bg-muted/20 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              <Users className="h-4 w-4 text-primary" />
              <Label htmlFor="stats_clients" className="cursor-pointer">{t.clients}</Label>
            </div>
            <Input
              id="stats_clients"
              type="number"
              value={stats.clients}
              onChange={e => handleStatChange('clients', e.target.value)}
              className="rounded-xl font-bold text-lg bg-background/80"
            />
          </div>

          <div className="p-4 rounded-xl border border-border/60 bg-muted/20 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              <Factory className="h-4 w-4 text-primary" />
              <Label htmlFor="stats_production" className="cursor-pointer">{t.production}</Label>
            </div>
            <Input
              id="stats_production"
              type="number"
              value={stats.production}
              onChange={e => handleStatChange('production', e.target.value)}
              className="rounded-xl font-bold text-lg bg-background/80"
            />
          </div>

          <div className="p-4 rounded-xl border border-border/60 bg-muted/20 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              <Award className="h-4 w-4 text-primary" />
              <Label htmlFor="stats_awards" className="cursor-pointer">{t.awards}</Label>
            </div>
            <Input
              id="stats_awards"
              type="number"
              value={stats.awards}
              onChange={e => handleStatChange('awards', e.target.value)}
              className="rounded-xl font-bold text-lg bg-background/80"
            />
          </div>
        </div>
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
    };
    fetchSettings();
  }, [toast, t.toasts.fetchError]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setSettings(prev => prev ? ({ ...prev, [id]: value }) : null);
  };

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
        try {
          const { translatedText } = await translateText({ text: settings.hero_title_bg, targetLang: 'EN-GB' });
          dataToSave.hero_title_en = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
        } catch {}
      }
      if (settings.hero_subtitle_bg) {
        try {
          const { translatedText } = await translateText({ text: settings.hero_subtitle_bg, targetLang: 'EN-GB' });
          dataToSave.hero_subtitle_en = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
        } catch {}
      }
      if (settings.about_p1_bg) {
        try {
          const { translatedText } = await translateText({ text: settings.about_p1_bg, targetLang: 'EN-GB' });
          dataToSave.about_p1_en = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
        } catch {}
      }
      if (settings.about_p2_bg) {
        try {
          const { translatedText } = await translateText({ text: settings.about_p2_bg, targetLang: 'EN-GB' });
          dataToSave.about_p2_en = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
        } catch {}
      }

      const settingsRef = doc(firestore, "site_settings", "config");
      await setDoc(settingsRef, dataToSave, { merge: true });

      toast({ title: t.toasts.saveSuccess });
    } catch (error: any) {
      toast({ variant: "destructive", title: t.toasts.saveError, description: error.message });
    } finally {
      setIsSaving(false);
    }
  };

  if (loading || !settings) {
    return (
      <div className="p-4 sm:p-6 md:p-8 space-y-6 max-w-5xl mx-auto">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-64 w-full rounded-2xl" />
        <Skeleton className="h-64 w-full rounded-2xl" />
        <Skeleton className="h-44 w-full rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20 shadow-xs">
            <LayoutTemplate className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">{t.title}</h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              {language === 'BG' ? 'Редактирайте текстовете на началната страница и ключовите показатели' : 'Customize homepage hero copy, intro text and live counter metrics'}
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

      {/* Hero Section Card */}
      <Card className="rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xs shadow-xs overflow-hidden">
        <CardHeader className="border-b border-border/60 bg-muted/20">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-primary/10 text-primary">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <CardTitle className="text-lg font-bold">{t.hero.title}</CardTitle>
                <Badge variant="outline" className="text-[10px] uppercase font-mono py-0">BG → EN</Badge>
              </div>
              <CardDescription className="text-xs">{t.hero.description}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-5">
          <div className="space-y-2">
            <Label htmlFor="hero_title_bg" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t.hero.hero_title}
            </Label>
            <Input
              id="hero_title_bg"
              value={settings.hero_title_bg}
              onChange={handleChange}
              className="rounded-xl bg-background/80"
              placeholder="e.g. Висококачествена PVC и алуминиева дограма"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="hero_subtitle_bg" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t.hero.hero_subtitle}
            </Label>
            <Textarea
              id="hero_subtitle_bg"
              value={settings.hero_subtitle_bg}
              onChange={handleChange}
              rows={3}
              className="rounded-xl bg-background/80 leading-relaxed"
              placeholder="e.g. Надеждни решения за Вашия дом или бизнес..."
            />
          </div>
        </CardContent>
      </Card>

      {/* Homepage About Card */}
      <Card className="rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xs shadow-xs overflow-hidden">
        <CardHeader className="border-b border-border/60 bg-muted/20">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-primary/10 text-primary">
              <Home className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <CardTitle className="text-lg font-bold">{t.homepage.title}</CardTitle>
                <Badge variant="outline" className="text-[10px] uppercase font-mono py-0">BG → EN</Badge>
              </div>
              <CardDescription className="text-xs">{t.homepage.description}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-5">
          <div className="space-y-2">
            <Label htmlFor="about_p1_bg" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t.homepage.about_p1}
            </Label>
            <Textarea
              id="about_p1_bg"
              value={settings.about_p1_bg}
              onChange={handleChange}
              rows={4}
              className="rounded-xl bg-background/80 leading-relaxed"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="about_p2_bg" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t.homepage.about_p2}
            </Label>
            <Textarea
              id="about_p2_bg"
              value={settings.about_p2_bg}
              onChange={handleChange}
              rows={4}
              className="rounded-xl bg-background/80 leading-relaxed"
            />
          </div>
        </CardContent>
      </Card>

      {/* Stats Counter Section */}
      <StatsSettings initialStats={settings.stats} />

      {/* Floating Save Action Bar */}
      <div className="sticky bottom-6 p-4 rounded-2xl border border-border/70 bg-card/90 backdrop-blur-md shadow-lg flex items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground hidden sm:block">
          {language === 'BG'
            ? 'Промените се запазват незабавно и се превеждат автоматично на английски език.'
            : 'Changes take effect immediately and are automatically translated to English.'}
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
