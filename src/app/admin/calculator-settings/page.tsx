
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
            // Deep merge to handle nested objects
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
        }
        fetchSettings();
    }, [toast, t.toasts.fetchError]);

    const handleFieldChange = (field: string, value: number) => {
        dispatch({ type: 'UPDATE_FIELD', payload: { field, value: Number(value) || 0 } });
    }

    const handleNestedFieldChange = (category: keyof CalculatorSettings, field: string, value: number) => {
        dispatch({ type: 'UPDATE_NESTED_FIELD', payload: { category, field, value: Number(value) || 0 } });
    }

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
    }

    if (loading) {
        return (
            <div className="p-4 sm:p-6 md:p-8 max-w-4xl mx-auto space-y-6">
                 {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-60 w-full" />)}
            </div>
        );
    }
    
    return (
        <div className="p-4 sm:p-6 md:p-8">
            <div className="max-w-4xl mx-auto space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>{t.base.title}</CardTitle>
                        <CardDescription>{t.base.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            <Label htmlFor="basePricePerSqMeter">{t.base.pricePerSqMeter}</Label>
                            <Input id="basePricePerSqMeter" type="number" value={state.basePricePerSqMeter} onChange={e => handleFieldChange('basePricePerSqMeter', Number(e.target.value))} />
                        </div>
                    </CardContent>
                </Card>

                <div className="grid md:grid-cols-2 gap-8">
                    <Card>
                        <CardHeader><CardTitle>{t.frame.title}</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="frame_pvc">{t.frame.pvc}</Label>
                                <Input id="frame_pvc" type="number" value={state.frameType.pvc} onChange={e => handleNestedFieldChange('frameType', 'pvc', Number(e.target.value))} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="frame_aluminum">{t.frame.aluminum}</Label>
                                <Input id="frame_aluminum" type="number" value={state.frameType.aluminum} onChange={e => handleNestedFieldChange('frameType', 'aluminum', Number(e.target.value))} />
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader><CardTitle>{t.window.title}</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                             <div className="space-y-2">
                                <Label htmlFor="window_single">{t.window.single}</Label>
                                <Input id="window_single" type="number" value={state.windowTypeMultiplier.single} onChange={e => handleNestedFieldChange('windowTypeMultiplier', 'single', Number(e.target.value))} />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="window_double">{t.window.double}</Label>
                                <Input id="window_double" type="number" value={state.windowTypeMultiplier.double} onChange={e => handleNestedFieldChange('windowTypeMultiplier', 'double', Number(e.target.value))} />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="window_triple">{t.window.triple}</Label>
                                <Input id="window_triple" type="number" value={state.windowTypeMultiplier.triple} onChange={e => handleNestedFieldChange('windowTypeMultiplier', 'triple', Number(e.target.value))} />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="window_door">{t.window.door}</Label>
                                <Input id="window_door" type="number" value={state.windowTypeMultiplier.door} onChange={e => handleNestedFieldChange('windowTypeMultiplier', 'door', Number(e.target.value))} />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                 <Card>
                    <CardHeader><CardTitle>{t.profile.title}</CardTitle></CardHeader>
                    <CardContent className="grid md:grid-cols-3 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="profile_5_chamber">{t.profile.chamber5}</Label>
                            <Input id="profile_5_chamber" type="number" value={state.profileSystem['5-chamber']} onChange={e => handleNestedFieldChange('profileSystem', '5-chamber', Number(e.target.value))} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="profile_6_chamber">{t.profile.chamber6}</Label>
                            <Input id="profile_6_chamber" type="number" value={state.profileSystem['6-chamber']} onChange={e => handleNestedFieldChange('profileSystem', '6-chamber', Number(e.target.value))} />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="profile_sliding">{t.profile.sliding}</Label>
                            <Input id="profile_sliding" type="number" value={state.profileSystem['sliding']} onChange={e => handleNestedFieldChange('profileSystem', 'sliding', Number(e.target.value))} />
                        </div>
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader><CardTitle>{t.extras.title}</CardTitle></CardHeader>
                    <CardContent className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="extra_insectScreen">{t.extras.insectScreen}</Label>
                            <Input id="extra_insectScreen" type="number" value={state.extras.insectScreen} onChange={e => handleNestedFieldChange('extras', 'insectScreen', Number(e.target.value))} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="extra_blinds">{t.extras.blinds}</Label>
                            <Input id="extra_blinds" type="number" value={state.extras.blinds} onChange={e => handleNestedFieldChange('extras', 'blinds', Number(e.target.value))} />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="extra_windowsill">{t.extras.windowsill}</Label>
                            <Input id="extra_windowsill" type="number" value={state.extras.windowsill} onChange={e => handleNestedFieldChange('extras', 'windowsill', Number(e.target.value))} />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="extra_installation">{t.extras.installation}</Label>
                            <Input id="extra_installation" type="number" value={state.extras.installation} onChange={e => handleNestedFieldChange('extras', 'installation', Number(e.target.value))} />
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
    )
}
