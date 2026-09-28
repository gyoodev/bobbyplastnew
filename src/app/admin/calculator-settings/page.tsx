"use client";

import { useEffect, useState, useReducer } from "react";
import { useAdmin } from "@/context/admin-context";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { firestore } from "@/lib/firebase/client";
import { doc, getDoc, setDoc } from "firebase/firestore";
import type { CalculatorSettings } from "@/lib/types";
import { Calculator, Layers, Maximize2, Shield, PlusCircle, Save, Loader2, DollarSign } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const initialSettingsState: CalculatorSettings = {
  id: 'config',
  basePricePerSqMeter: 100,
  frameType: { pvc: 20, aluminum: 50 },
  windowTypeMultiplier: { single: 1, double: 1.8, triple: 2.5, door: 2.2 },
  profileSystem: { '5-chamber': 1, '6-chamber': 1.1, sliding: 1.3 },
  glazingType: { single: 1, double: 1.2, triple: 1.4 },
  colorMultiplier: { white: 1, colored: 1.15 },
  extras: { insectScreen: 30, blinds: 80, windowsill: 25, installation: 50 },
};

function settingsReducer(state: CalculatorSettings, action: { type: string, payload: any }): CalculatorSettings {
  switch (action.type) {
    case 'SET_SETTINGS':
      return {
        ...state,
        ...action.payload,
        frameType: { ...state.frameType, ...action.payload.frameType },
        windowTypeMultiplier: { ...state.windowTypeMultiplier, ...action.payload.windowTypeMultiplier },
        profileSystem: { ...state.profileSystem, ...action.payload.profileSystem },
        glazingType: { ...state.glazingType, ...action.payload.glazingType },
        colorMultiplier: { ...state.colorMultiplier, ...action.payload.colorMultiplier },
        extras: { ...state.extras, ...action.payload.extras },
      };
    case 'UPDATE_FIELD':
      return { ...state, [action.payload.field]: action.payload.value };
    case 'UPDATE_NESTED_FIELD':
      const { category, field, value } = action.payload;
      return {
        ...state,
        [category]: {
          ...state[category as keyof Omit<CalculatorSettings, 'id' | 'basePricePerSqMeter'>],
          [field]: value
        }
      };
    default:
      return state;
  }
}

export default function CalculatorSettingsPage() {
  const { setPageTitle } = useAdmin();
  const { language } = useLanguage();
  const t = translations[language].adminCalculatorSettings;
  const [state, dispatch] = useReducer(settingsReducer, initialSettingsState);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setPageTitle(t.title);
  }, [language, setPageTitle, t.title]);

  useEffect(() => {
    const fetchSettings = async () => {
      setLoading(true);
      try {
        const docRef = doc(firestore, "calculator_settings", "config");
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          dispatch({ type: 'SET_SETTINGS', payload: docSnap.data() });
        }
      } catch (error: any) {
        toast({ variant: "destructive", title: t.toasts.fetchError, description: error.message });
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, [toast, t.toasts.fetchError]);

  const handleFieldChange = (field: string, value: number) => {
    dispatch({ type: 'UPDATE_FIELD', payload: { field, value: Number(value) || 0 } });
  };

  const handleNestedFieldChange = (category: keyof CalculatorSettings, field: string, value: number) => {
    dispatch({ type: 'UPDATE_NESTED_FIELD', payload: { category, field, value: Number(value) || 0 } });
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const settingsRef = doc(firestore, "calculator_settings", "config");
      await setDoc(settingsRef, state, { merge: true });
      toast({ title: t.toasts.saveSuccess });
    } catch (error: any) {
      toast({ variant: "destructive", title: t.toasts.saveError, description: error.message });
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-4 sm:p-6 md:p-8 max-w-5xl mx-auto space-y-6">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-44 w-full rounded-2xl" />
        <div className="grid md:grid-cols-2 gap-6">
          <Skeleton className="h-64 w-full rounded-2xl" />
          <Skeleton className="h-64 w-full rounded-2xl" />
        </div>
        <Skeleton className="h-48 w-full rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20 shadow-xs">
            <Calculator className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">{t.title}</h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              {language === 'BG' ? 'Конфигурирайте базови цени, коефициенти и добавки за онлайн калкулатора' : 'Configure base rates, multipliers and extra service prices for the quote calculator'}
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

      {/* Base Rate Card */}
      <Card className="rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xs shadow-xs overflow-hidden">
        <CardHeader className="border-b border-border/60 bg-muted/20">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-primary/10 text-primary">
              <DollarSign className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-lg font-bold">{t.base.title}</CardTitle>
              <CardDescription className="text-xs">{t.base.description}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="max-w-xs space-y-2">
            <Label htmlFor="basePricePerSqMeter" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t.base.pricePerSqMeter} (EUR / m²)
            </Label>
            <div className="relative">
              <Input
                id="basePricePerSqMeter"
                type="number"
                value={state.basePricePerSqMeter}
                onChange={e => handleFieldChange('basePricePerSqMeter', Number(e.target.value))}
                className="rounded-xl text-lg font-bold bg-background/80 pr-12"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground">EUR</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Frame Types & Window Multipliers */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Frame Types */}
        <Card className="rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xs shadow-xs overflow-hidden">
          <CardHeader className="border-b border-border/60 bg-muted/20">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-primary/10 text-primary">
                <Layers className="h-5 w-5" />
              </div>
              <CardTitle className="text-lg font-bold">{t.frame.title}</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="frame_pvc" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {t.frame.pvc} (+ EUR/m²)
              </Label>
              <Input
                id="frame_pvc"
                type="number"
                value={state.frameType.pvc}
                onChange={e => handleNestedFieldChange('frameType', 'pvc', Number(e.target.value))}
                className="rounded-xl bg-background/80 font-semibold"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="frame_aluminum" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {t.frame.aluminum} (+ EUR/m²)
              </Label>
              <Input
                id="frame_aluminum"
                type="number"
                value={state.frameType.aluminum}
                onChange={e => handleNestedFieldChange('frameType', 'aluminum', Number(e.target.value))}
                className="rounded-xl bg-background/80 font-semibold"
              />
            </div>
          </CardContent>
        </Card>

        {/* Window Multipliers */}
        <Card className="rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xs shadow-xs overflow-hidden">
          <CardHeader className="border-b border-border/60 bg-muted/20">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-primary/10 text-primary">
                <Maximize2 className="h-5 w-5" />
              </div>
              <div>
                <CardTitle className="text-lg font-bold">{t.window.title}</CardTitle>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6 grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="window_single" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {t.window.single} (×)
              </Label>
              <Input
                id="window_single"
                type="number"
                step="0.1"
                value={state.windowTypeMultiplier.single}
                onChange={e => handleNestedFieldChange('windowTypeMultiplier', 'single', Number(e.target.value))}
                className="rounded-xl bg-background/80 font-semibold"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="window_double" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {t.window.double} (×)
              </Label>
              <Input
                id="window_double"
                type="number"
                step="0.1"
                value={state.windowTypeMultiplier.double}
                onChange={e => handleNestedFieldChange('windowTypeMultiplier', 'double', Number(e.target.value))}
                className="rounded-xl bg-background/80 font-semibold"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="window_triple" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {t.window.triple} (×)
              </Label>
              <Input
                id="window_triple"
                type="number"
                step="0.1"
                value={state.windowTypeMultiplier.triple}
                onChange={e => handleNestedFieldChange('windowTypeMultiplier', 'triple', Number(e.target.value))}
                className="rounded-xl bg-background/80 font-semibold"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="window_door" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {t.window.door} (×)
              </Label>
              <Input
                id="window_door"
                type="number"
                step="0.1"
                value={state.windowTypeMultiplier.door}
                onChange={e => handleNestedFieldChange('windowTypeMultiplier', 'door', Number(e.target.value))}
                className="rounded-xl bg-background/80 font-semibold"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Profile System */}
      <Card className="rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xs shadow-xs overflow-hidden">
        <CardHeader className="border-b border-border/60 bg-muted/20">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-primary/10 text-primary">
              <Shield className="h-5 w-5" />
            </div>
            <CardTitle className="text-lg font-bold">{t.profile.title}</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-6 grid sm:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="profile_5_chamber" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t.profile.chamber5} (×)
            </Label>
            <Input
              id="profile_5_chamber"
              type="number"
              step="0.05"
              value={state.profileSystem['5-chamber']}
              onChange={e => handleNestedFieldChange('profileSystem', '5-chamber', Number(e.target.value))}
              className="rounded-xl bg-background/80 font-semibold"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="profile_6_chamber" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t.profile.chamber6} (×)
            </Label>
            <Input
              id="profile_6_chamber"
              type="number"
              step="0.05"
              value={state.profileSystem['6-chamber']}
              onChange={e => handleNestedFieldChange('profileSystem', '6-chamber', Number(e.target.value))}
              className="rounded-xl bg-background/80 font-semibold"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="profile_sliding" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t.profile.sliding} (×)
            </Label>
            <Input
              id="profile_sliding"
              type="number"
              step="0.05"
              value={state.profileSystem['sliding']}
              onChange={e => handleNestedFieldChange('profileSystem', 'sliding', Number(e.target.value))}
              className="rounded-xl bg-background/80 font-semibold"
            />
          </div>
        </CardContent>
      </Card>

      {/* Extras & Accessories */}
      <Card className="rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xs shadow-xs overflow-hidden">
        <CardHeader className="border-b border-border/60 bg-muted/20">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-primary/10 text-primary">
              <PlusCircle className="h-5 w-5" />
            </div>
            <CardTitle className="text-lg font-bold">{t.extras.title}</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-2">
            <Label htmlFor="extra_insectScreen" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t.extras.insectScreen} (EUR)
            </Label>
            <Input
              id="extra_insectScreen"
              type="number"
              value={state.extras.insectScreen}
              onChange={e => handleNestedFieldChange('extras', 'insectScreen', Number(e.target.value))}
              className="rounded-xl bg-background/80 font-semibold"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="extra_blinds" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t.extras.blinds} (EUR)
            </Label>
            <Input
              id="extra_blinds"
              type="number"
              value={state.extras.blinds}
              onChange={e => handleNestedFieldChange('extras', 'blinds', Number(e.target.value))}
              className="rounded-xl bg-background/80 font-semibold"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="extra_windowsill" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t.extras.windowsill} (EUR)
            </Label>
            <Input
              id="extra_windowsill"
              type="number"
              value={state.extras.windowsill}
              onChange={e => handleNestedFieldChange('extras', 'windowsill', Number(e.target.value))}
              className="rounded-xl bg-background/80 font-semibold"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="extra_installation" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t.extras.installation} (EUR)
            </Label>
            <Input
              id="extra_installation"
              type="number"
              value={state.extras.installation}
              onChange={e => handleNestedFieldChange('extras', 'installation', Number(e.target.value))}
              className="rounded-xl bg-background/80 font-semibold"
            />
          </div>
        </CardContent>
      </Card>

      {/* Floating Save Action Bar */}
      <div className="sticky bottom-6 p-4 rounded-2xl border border-border/70 bg-card/90 backdrop-blur-md shadow-lg flex items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground hidden sm:block">
          {language === 'BG'
            ? 'Промените в калкулатора се отразяват незабавно в клиентската част на сайта.'
            : 'Pricing adjustments apply instantly to the visitor estimate tool.'}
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
