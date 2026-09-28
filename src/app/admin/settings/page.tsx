"use client";

import { useEffect, useState, useReducer } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Trash2, Settings, Globe, Mail, Phone, MapPin, Share2, PlusCircle, Save, Loader2, Megaphone, Wrench } from "lucide-react";
import { useAdmin } from "@/context/admin-context";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { firestore } from "@/lib/firebase/client";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import type { SiteSettings, SocialLink } from "@/lib/types";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { translateText } from "@/ai/flows/translate-text";
import { Badge } from "@/components/ui/badge";

const initialSettingsState: Partial<SiteSettings> = {
  id: 'config',
  siteName: 'BobbyPlast',
  metaDescription: 'High Quality Plastic Solutions',
  metaAuthor: 'BobbyPlast',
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
};

function settingsReducer(state: SiteSettings, action: { type: string, payload: any }): SiteSettings {
  switch (action.type) {
    case 'SET_SETTINGS':
      return { ...state, ...action.payload };
    case 'UPDATE_FIELD':
      return { ...state, [action.payload.field]: action.payload.value };
    case 'UPDATE_SYSTEM_MESSAGE':
      return { ...state, systemMessageBanner: { ...state.systemMessageBanner, [action.payload.field]: action.payload.value } };
    case 'ADD_SOCIAL_LINK':
      return { ...state, socialLinks: [...state.socialLinks, { id: Date.now().toString(), platform: 'Facebook', url: '' }] };
    case 'UPDATE_SOCIAL_LINK':
      return { ...state, socialLinks: state.socialLinks.map(link => link.id === action.payload.id ? { ...link, [action.payload.field]: action.payload.value } : link) };
    case 'REMOVE_SOCIAL_LINK':
      return { ...state, socialLinks: state.socialLinks.filter(link => link.id !== action.payload.id) };
    default:
      return state;
  }
}

export default function SettingsPage() {
  const { setPageTitle } = useAdmin();
  const { language } = useLanguage();
  const t = translations[language].adminSettings;
  const [state, dispatch] = useReducer(settingsReducer, initialSettingsState as SiteSettings);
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
        if (docSnap.exists()) {
          const settingsData = { ...initialSettingsState, ...docSnap.data() };
          dispatch({ type: 'SET_SETTINGS', payload: settingsData });
        }
      } catch (error: any) {
        toast({ variant: "destructive", title: t.toasts.fetchError, description: error.message });
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, [toast, t.toasts.fetchError]);

  const handleFieldChange = (field: keyof SiteSettings, value: any) => {
    dispatch({ type: 'UPDATE_FIELD', payload: { field, value } });
  };

  const handleSystemMessageChange = (field: 'message_en' | 'message_bg', value: string) => {
    dispatch({ type: 'UPDATE_SYSTEM_MESSAGE', payload: { field, value } });
  };

  const handleSocialLinkChange = (id: string, field: 'platform' | 'url', value: string) => {
    dispatch({ type: 'UPDATE_SOCIAL_LINK', payload: { id, field, value } });
  };

  const handleAddSocialLink = () => {
    dispatch({ type: 'ADD_SOCIAL_LINK', payload: null });
  };

  const handleRemoveSocialLink = (id: string) => {
    dispatch({ type: 'REMOVE_SOCIAL_LINK', payload: { id } });
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const dataToSave = { ...state };

      if (!dataToSave.systemMessageBanner.message_en && dataToSave.systemMessageBanner.message_bg) {
        try {
          const { translatedText } = await translateText({ text: state.systemMessageBanner.message_bg, targetLang: 'EN-GB' });
          dataToSave.systemMessageBanner.message_en = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
        } catch {}
      }

      const { stats, hero_title_bg, hero_title_en, hero_subtitle_bg, hero_subtitle_en, about_p1_bg, about_p1_en, about_p2_bg, about_p2_en, ...otherSettings } = dataToSave;
      const settingsRef = doc(firestore, "site_settings", "config");
      await setDoc(settingsRef, otherSettings, { merge: true });

      dispatch({ type: 'SET_SETTINGS', payload: dataToSave });
      toast({ title: t.toasts.saveSuccess });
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
        <Skeleton className="h-64 w-full rounded-2xl" />
        <Skeleton className="h-64 w-full rounded-2xl" />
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
            <Settings className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">{t.title}</h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              {language === 'BG' ? 'Глобални настройки за сайта, контактна информация и банери' : 'Global site metadata, contact details, features and system banners'}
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

      {/* General & SEO Metadata */}
      <Card className="rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xs shadow-xs overflow-hidden">
        <CardHeader className="border-b border-border/60 bg-muted/20">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-primary/10 text-primary">
              <Globe className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-lg font-bold">{t.general.title}</CardTitle>
              <CardDescription className="text-xs">{t.general.description}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="siteName" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {t.general.siteName}
              </Label>
              <Input
                id="siteName"
                value={state.siteName}
                onChange={e => handleFieldChange('siteName', e.target.value)}
                className="rounded-xl bg-background/80"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="metaAuthor" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {t.general.metaAuthor}
              </Label>
              <Input
                id="metaAuthor"
                value={state.metaAuthor}
                onChange={e => handleFieldChange('metaAuthor', e.target.value)}
                className="rounded-xl bg-background/80"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="metaDescription" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t.general.metaDescription}
            </Label>
            <Textarea
              id="metaDescription"
              value={state.metaDescription}
              onChange={e => handleFieldChange('metaDescription', e.target.value)}
              rows={3}
              className="rounded-xl bg-background/80 leading-relaxed"
            />
          </div>
        </CardContent>
      </Card>

      {/* Contact Info */}
      <Card className="rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xs shadow-xs overflow-hidden">
        <CardHeader className="border-b border-border/60 bg-muted/20">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-primary/10 text-primary">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-lg font-bold">{t.contact.title}</CardTitle>
              <CardDescription className="text-xs">{t.contact.description}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="contactEmail" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {t.contact.email}
              </Label>
              <Input
                id="contactEmail"
                type="email"
                value={state.contactEmail}
                onChange={e => handleFieldChange('contactEmail', e.target.value)}
                className="rounded-xl bg-background/80"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contactPhone" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {t.contact.phone}
              </Label>
              <Input
                id="contactPhone"
                type="tel"
                value={state.contactPhone}
                onChange={e => handleFieldChange('contactPhone', e.target.value)}
                className="rounded-xl bg-background/80"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="address" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t.contact.address}
            </Label>
            <Input
              id="address"
              value={state.address}
              onChange={e => handleFieldChange('address', e.target.value)}
              className="rounded-xl bg-background/80"
            />
          </div>
        </CardContent>
      </Card>

      {/* Feature Toggles & Announcement Banner */}
      <Card className="rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xs shadow-xs overflow-hidden">
        <CardHeader className="border-b border-border/60 bg-muted/20">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-primary/10 text-primary">
              <Megaphone className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-lg font-bold">{t.banners.title}</CardTitle>
              <CardDescription className="text-xs">{t.banners.description}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-5">
          {/* Development Mode Toggle */}
          <div className="flex items-center justify-between p-4 rounded-xl border border-border/60 bg-muted/20">
            <div className="space-y-0.5 pr-4">
              <div className="flex items-center gap-2">
                <Label htmlFor="developmentMode" className="font-semibold text-sm cursor-pointer">
                  {t.banners.developmentMode}
                </Label>
                {state.developmentMode && (
                  <Badge variant="outline" className="text-[10px] text-amber-500 border-amber-500/30">Active</Badge>
                )}
              </div>
              <p className="text-xs text-muted-foreground">{t.banners.developmentModeDesc}</p>
            </div>
            <Switch
              id="developmentMode"
              checked={state.developmentMode}
              onCheckedChange={checked => handleFieldChange('developmentMode', checked)}
            />
          </div>

          {/* Calculator Enabled Toggle */}
          <div className="flex items-center justify-between p-4 rounded-xl border border-border/60 bg-muted/20">
            <div className="space-y-0.5 pr-4">
              <div className="flex items-center gap-2">
                <Label htmlFor="calculatorEnabled" className="font-semibold text-sm cursor-pointer">
                  {t.banners.calculator}
                </Label>
                {state.calculatorEnabled && (
                  <Badge variant="outline" className="text-[10px] text-emerald-500 border-emerald-500/30">Enabled</Badge>
                )}
              </div>
              <p className="text-xs text-muted-foreground">{t.banners.calculatorDesc}</p>
            </div>
            <Switch
              id="calculatorEnabled"
              checked={state.calculatorEnabled}
              onCheckedChange={checked => handleFieldChange('calculatorEnabled', checked)}
            />
          </div>

          {/* System Message Banner */}
          <div className="p-4 rounded-xl border border-border/60 bg-muted/20 space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5 pr-4">
                <div className="flex items-center gap-2">
                  <Label htmlFor="systemBanner" className="font-semibold text-sm cursor-pointer">
                    {t.banners.systemBanner}
                  </Label>
                  {state.systemMessageBanner.enabled && (
                    <Badge variant="default" className="text-[10px]">Visible</Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">{t.banners.systemBannerDesc}</p>
              </div>
              <Switch
                id="systemBanner"
                checked={state.systemMessageBanner.enabled}
                onCheckedChange={checked => dispatch({ type: 'UPDATE_SYSTEM_MESSAGE', payload: { field: 'enabled', value: checked } })}
              />
            </div>

            {state.systemMessageBanner.enabled && (
              <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-border/60">
                <div className="space-y-2">
                  <Label htmlFor="systemMessageBg" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    {t.banners.systemMessageBg}
                  </Label>
                  <Textarea
                    id="systemMessageBg"
                    value={state.systemMessageBanner.message_bg}
                    onChange={e => handleSystemMessageChange('message_bg', e.target.value)}
                    rows={3}
                    className="rounded-xl bg-background/80"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="systemMessageEn" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    {t.banners.systemMessageEn}
                  </Label>
                  <Textarea
                    id="systemMessageEn"
                    value={state.systemMessageBanner.message_en}
                    onChange={e => handleSystemMessageChange('message_en', e.target.value)}
                    rows={3}
                    className="rounded-xl bg-background/80"
                  />
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Social Links */}
      <Card className="rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xs shadow-xs overflow-hidden">
        <CardHeader className="border-b border-border/60 bg-muted/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-primary/10 text-primary">
                <Share2 className="h-5 w-5" />
              </div>
              <div>
                <CardTitle className="text-lg font-bold">{t.socials.title}</CardTitle>
                <CardDescription className="text-xs">{t.socials.description}</CardDescription>
              </div>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleAddSocialLink}
              className="rounded-xl gap-1.5"
            >
              <PlusCircle className="h-4 w-4" />
              <span>{t.socials.add}</span>
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          {state.socialLinks.length === 0 ? (
            <p className="text-xs text-muted-foreground text-center py-4">
              {language === 'BG' ? 'Няма добавени социални мрежи. Натиснете бутона горе за добавяне.' : 'No social links configured yet. Click above to add one.'}
            </p>
          ) : (
            state.socialLinks.map((link, index) => (
              <div key={link.id} className="flex flex-col sm:flex-row items-start sm:items-end gap-3 p-4 rounded-xl border border-border/60 bg-muted/20">
                <div className="w-full sm:w-44 space-y-1.5">
                  <Label htmlFor={`social-platform-${index}`} className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    {t.socials.platform}
                  </Label>
                  <Select
                    onValueChange={(value) => handleSocialLinkChange(link.id, 'platform', value)}
                    defaultValue={link.platform}
                  >
                    <SelectTrigger id={`social-platform-${index}`} className="rounded-xl bg-background/80">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      <SelectItem value="Facebook">Facebook</SelectItem>
                      <SelectItem value="Instagram">Instagram</SelectItem>
                      <SelectItem value="TikTok">TikTok</SelectItem>
                      <SelectItem value="X">X (Twitter)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="w-full flex-1 space-y-1.5">
                  <Label htmlFor={`social-url-${index}`} className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    {t.socials.url}
                  </Label>
                  <Input
                    id={`social-url-${index}`}
                    value={link.url}
                    onChange={e => handleSocialLinkChange(link.id, 'url', e.target.value)}
                    placeholder="https://facebook.com/..."
                    className="rounded-xl bg-background/80"
                  />
                </div>

                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => handleRemoveSocialLink(link.id)}
                  className="rounded-xl text-destructive hover:text-destructive hover:bg-destructive/10 shrink-0"
                >
                  <Trash2 className="h-4 w-4" />
                  <span className="sr-only">{t.socials.delete}</span>
                </Button>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Floating Save Action Bar */}
      <div className="sticky bottom-6 p-4 rounded-2xl border border-border/70 bg-card/90 backdrop-blur-md shadow-lg flex items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground hidden sm:block">
          {language === 'BG'
            ? 'Конфигурацията се записва сигурно в облачната база данни на BobbyPlast.'
            : 'Configuration is saved securely in the BobbyPlast cloud database.'}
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
