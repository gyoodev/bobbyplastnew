

"use client";

import { useEffect, useState, useReducer } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Trash } from "lucide-react";
import { useAdmin } from "@/context/admin-context";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { firestore } from "@/lib/firebase/client";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import type { SiteSettings, SocialLink } from "@/lib/types";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { translateText } from "@/ai/flows/translate-text";


const initialSettingsState: SiteSettings = {
    id: 'config',
    siteName: 'BobbyPlast',
    metaDescription: 'High Quality Plastic Solutions',
    metaAuthor: 'BobbyPlast',
    hero_title_bg: '',
    hero_title_en: '',
    hero_subtitle_bg: '',
    hero_subtitle_en: '',
    contactEmail: '',
    contactPhone: '',
    address: '',
    socialLinks: [],
    developmentMode: true,
    calculatorEnabled: true,
    systemMessageBanner: {
        enabled: false,
        message_en: '',
        message_bg: '',
    },
    about_p1_bg: '',
    about_p1_en: '',
    about_p2_bg: '',
    about_p2_en: '',
    about_page_title_en: '',
    about_page_title_bg: '',
    about_page_subtitle_en: '',
    about_page_subtitle_bg: '',
    about_page_p1_en: '',
    about_page_p1_bg: '',
    about_page_p2_en: '',
    about_page_p2_bg: '',
    about_page_gallery: [],
    stats: {
        experience: 25,
        clients: 300,
        production: 5000,
        awards: 15,
    },
};

function settingsReducer(state: SiteSettings, action: { type: string, payload: any }): SiteSettings {
    switch (action.type) {
        case 'SET_SETTINGS':
            return { ...state, ...action.payload };
        case 'UPDATE_FIELD':
            return { ...state, [action.payload.field]: action.payload.value };
        case 'UPDATE_SYSTEM_MESSAGE':
            return { ...state, systemMessageBanner: { ...state.systemMessageBanner, [action.payload.field]: action.payload.value }};
        case 'ADD_SOCIAL_LINK':
            return { ...state, socialLinks: [...state.socialLinks, {id: Date.now().toString(), platform: 'Facebook', url: ''}] };
        case 'UPDATE_SOCIAL_LINK':
            return { ...state, socialLinks: state.socialLinks.map(link => link.id === action.payload.id ? {...link, [action.payload.field]: action.payload.value} : link)};
        case 'REMOVE_SOCIAL_LINK':
            return { ...state, socialLinks: state.socialLinks.filter(link => link.id !== action.payload.id)};
        default:
            return state;
    }
}

const StatsSettings = ({ initialStats }: { initialStats: SiteSettings['stats'] }) => {
    const { language } = useLanguage();
    const t = translations[language].adminSettings;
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
            toast({ title: t.toasts.saveSuccess });
        } catch (error: any) {
            toast({ variant: "destructive", title: t.toasts.saveError, description: error.message });
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>{t.stats.title}</CardTitle>
                <CardDescription>{t.stats.description}</CardDescription>
            </CardHeader>
            <CardContent className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
                 <div className="space-y-2">
                    <Label htmlFor="stats_experience">{t.stats.experience}</Label>
                    <Input id="stats_experience" type="number" value={stats.experience} onChange={e => handleStatChange('experience', e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="stats_clients">{t.stats.clients}</Label>
                    <Input id="stats_clients" type="number" value={stats.clients} onChange={e => handleStatChange('clients', e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="stats_production">{t.stats.production}</Label>
                    <Input id="stats_production" type="number" value={stats.production} onChange={e => handleStatChange('production', e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="stats_awards">{t.stats.awards}</Label>
                    <Input id="stats_awards" type="number" value={stats.awards} onChange={e => handleStatChange('awards', e.target.value)} />
                </div>
            </CardContent>
             <CardContent>
                <Button onClick={handleSaveStats} disabled={isSaving}>
                    {isSaving ? t.saving : t.save} Stats
                </Button>
            </CardContent>
        </Card>
    );
};


export default function SettingsPage() {
  const { setPageTitle } = useAdmin();
  const { language } = useLanguage();
  const t = translations[language].adminSettings;
  const [state, dispatch] = useReducer(settingsReducer, initialSettingsState);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();
  
  useEffect(() => {
    setPageTitle(t.title);
  }, [setPageTitle, language, t.title]);
  
  useEffect(() => {
    const fetchSettings = async () => {
        try {
            const docRef = doc(firestore, "site_settings", "config");
            const docSnap = await getDoc(docRef);
            if(docSnap.exists()) {
                const settingsData = { ...initialSettingsState, ...docSnap.data() };
                dispatch({ type: 'SET_SETTINGS', payload: settingsData });
            }
        } catch(error: any) {
            toast({ variant: "destructive", title: t.toasts.fetchError, description: error.message });
        } finally {
            setLoading(false);
        }
    }
    fetchSettings();
  }, [toast, t.toasts.fetchError]);

  const handleFieldChange = (field: keyof SiteSettings, value: any) => {
    dispatch({ type: 'UPDATE_FIELD', payload: { field, value } });
  }

  const handleSystemMessageChange = (field: 'message_en' | 'message_bg', value: string) => {
    dispatch({ type: 'UPDATE_SYSTEM_MESSAGE', payload: { field, value } });
  }

  const handleSocialLinkChange = (id: string, field: 'platform' | 'url', value: string) => {
      dispatch({ type: 'UPDATE_SOCIAL_LINK', payload: { id, field, value } });
  }

  const handleAddSocialLink = () => {
      dispatch({ type: 'ADD_SOCIAL_LINK', payload: null });
  }
  
  const handleRemoveSocialLink = (id: string) => {
      dispatch({ type: 'REMOVE_SOCIAL_LINK', payload: { id }});
  }

  const handleSave = async () => {
    setIsSaving(true);
    try {
        const dataToSave = { ...state };
        
        if (!dataToSave.hero_title_en && dataToSave.hero_title_bg) {
            const { translatedText } = await translateText({ text: state.hero_title_bg, targetLang: 'EN-GB' });
            dataToSave.hero_title_en = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
        }
        if (!dataToSave.hero_subtitle_en && dataToSave.hero_subtitle_bg) {
            const { translatedText } = await translateText({ text: state.hero_subtitle_bg, targetLang: 'EN-GB' });
            dataToSave.hero_subtitle_en = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
        }
        if (!dataToSave.about_p1_en && dataToSave.about_p1_bg) {
            const { translatedText } = await translateText({ text: state.about_p1_bg, targetLang: 'EN-GB' });
            dataToSave.about_p1_en = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
        }
         if (!dataToSave.about_p2_en && dataToSave.about_p2_bg) {
            const { translatedText } = await translateText({ text: state.about_p2_bg, targetLang: 'EN-GB' });
            dataToSave.about_p2_en = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
        }
        if (!dataToSave.systemMessageBanner.message_en && dataToSave.systemMessageBanner.message_bg) {
            const { translatedText } = await translateText({ text: state.systemMessageBanner.message_bg, targetLang: 'EN-GB' });
            dataToSave.systemMessageBanner.message_en = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
        }

        const { stats, ...otherSettings } = dataToSave;
        const settingsRef = doc(firestore, "site_settings", "config");
        await setDoc(settingsRef, otherSettings, { merge: true });

        dispatch({ type: 'SET_SETTINGS', payload: dataToSave });
        toast({ title: t.toasts.saveSuccess });
    } catch(error: any) {
        toast({ variant: "destructive", title: t.toasts.saveError, description: error.message });
    } finally {
        setIsSaving(false);
    }
  }
  
  if (loading) {
      return (
          <div className="p-4 sm:p-6 md:p-8 grid gap-6 max-w-4xl mx-auto">
              <Skeleton className="h-64 w-full" />
              <Skeleton className="h-64 w-full" />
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
                <CardTitle>{t.general.title}</CardTitle>
                <CardDescription>{t.general.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="siteName">{t.general.siteName}</Label>
                    <Input id="siteName" value={state.siteName} onChange={e => handleFieldChange('siteName', e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="metaDescription">{t.general.metaDescription}</Label>
                    <Textarea id="metaDescription" value={state.metaDescription} onChange={e => handleFieldChange('metaDescription', e.target.value)} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="metaAuthor">{t.general.metaAuthor}</Label>
                    <Input id="metaAuthor" value={state.metaAuthor} onChange={e => handleFieldChange('metaAuthor', e.target.value)} />
                </div>
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>{t.hero.title}</CardTitle>
                <CardDescription>{t.hero.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 <div className="space-y-2">
                    <Label htmlFor="hero_title_bg">{t.hero.hero_title}</Label>
                    <Input id="hero_title_bg" value={state.hero_title_bg} onChange={e => handleFieldChange('hero_title_bg', e.target.value)} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="hero_subtitle_bg">{t.hero.hero_subtitle}</Label>
                    <Textarea id="hero_subtitle_bg" value={state.hero_subtitle_bg} onChange={e => handleFieldChange('hero_subtitle_bg', e.target.value)} rows={3} />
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
                    <Textarea id="about_p1_bg" value={state.about_p1_bg} onChange={e => handleFieldChange('about_p1_bg', e.target.value)} rows={4} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="about_p2_bg">{t.homepage.about_p2}</Label>
                    <Textarea id="about_p2_bg" value={state.about_p2_bg} onChange={e => handleFieldChange('about_p2_bg', e.target.value)} rows={4} />
                </div>
            </CardContent>
        </Card>

        <StatsSettings initialStats={state.stats} />

        <Card>
            <CardHeader>
                <CardTitle>{t.contact.title}</CardTitle>
                <CardDescription>{t.contact.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 <div className="space-y-2">
                    <Label htmlFor="contactEmail">{t.contact.email}</Label>
                    <Input id="contactEmail" type="email" value={state.contactEmail} onChange={e => handleFieldChange('contactEmail', e.target.value)} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="contactPhone">{t.contact.phone}</Label>
                    <Input id="contactPhone" type="tel" value={state.contactPhone} onChange={e => handleFieldChange('contactPhone', e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="address">{t.contact.address}</Label>
                    <Input id="address" value={state.address} onChange={e => handleFieldChange('address', e.target.value)} />
                </div>
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>{t.socials.title}</CardTitle>
                <CardDescription>{t.socials.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {state.socialLinks.map((link, index) => (
                    <div key={link.id} className="flex items-end gap-4 p-4 border rounded-md">
                        <div className="flex-1 space-y-2">
                            <Label htmlFor={`social-platform-${index}`}>{t.socials.platform}</Label>
                            <Select onValueChange={(value) => handleSocialLinkChange(link.id, 'platform', value)} defaultValue={link.platform}>
                                <SelectTrigger id={`social-platform-${index}`}>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Facebook">Facebook</SelectItem>
                                    <SelectItem value="Instagram">Instagram</SelectItem>
                                    <SelectItem value="TikTok">TikTok</SelectItem>
                                    <SelectItem value="X">X (Twitter)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                         <div className="flex-1 space-y-2">
                            <Label htmlFor={`social-url-${index}`}>{t.socials.url}</Label>
                            <Input id={`social-url-${index}`} value={link.url} onChange={e => handleSocialLinkChange(link.id, 'url', e.target.value)} placeholder="https://facebook.com/..." />
                        </div>
                        <Button type="button" variant="destructive" size="icon" onClick={() => handleRemoveSocialLink(link.id)}>
                            <Trash />
                            <span className="sr-only">{t.socials.delete}</span>
                        </Button>
                    </div>
                ))}
                <Button type="button" variant="outline" onClick={handleAddSocialLink}>{t.socials.add}</Button>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>{t.banners.title}</CardTitle>
                <CardDescription>{t.banners.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-4 border rounded-md">
                    <div>
                        <Label htmlFor="developmentMode" className="font-medium">{t.banners.developmentMode}</Label>
                        <p className="text-sm text-muted-foreground">{t.banners.developmentModeDesc}</p>
                    </div>
                    <Switch id="developmentMode" checked={state.developmentMode} onCheckedChange={checked => handleFieldChange('developmentMode', checked)} />
                </div>
                 <div className="flex items-center justify-between p-4 border rounded-md">
                    <div>
                        <Label htmlFor="calculatorEnabled" className="font-medium">{t.banners.calculator}</Label>
                        <p className="text-sm text-muted-foreground">{t.banners.calculatorDesc}</p>
                    </div>
                    <Switch id="calculatorEnabled" checked={state.calculatorEnabled} onCheckedChange={checked => handleFieldChange('calculatorEnabled', checked)} />
                </div>
                 <div className="space-y-4 p-4 border rounded-md">
                    <div className="flex items-center justify-between">
                        <div>
                            <Label htmlFor="systemBanner" className="font-medium">{t.banners.systemBanner}</Label>
                            <p className="text-sm text-muted-foreground">{t.banners.systemBannerDesc}</p>
                        </div>
                        <Switch id="systemBanner" checked={state.systemMessageBanner.enabled} onCheckedChange={checked => dispatch({ type: 'UPDATE_SYSTEM_MESSAGE', payload: { field: 'enabled', value: checked } })}/>
                    </div>
                    {state.systemMessageBanner.enabled && (
                        <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t">
                            <div className="space-y-2">
                                <Label htmlFor="systemMessageBg">{t.banners.systemMessageBg}</Label>
                                <Textarea id="systemMessageBg" value={state.systemMessageBanner.message_bg} onChange={e => handleSystemMessageChange('message_bg', e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="systemMessageEn">{t.banners.systemMessageEn}</Label>
                                <Textarea id="systemMessageEn" value={state.systemMessageBanner.message_en} onChange={e => handleSystemMessageChange('message_en', e.target.value)} />
                            </div>
                        </div>
                    )}
                 </div>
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

