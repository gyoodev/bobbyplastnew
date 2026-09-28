"use client";

import { useState, useMemo } from 'react';
import Footer from '@/components/bobbyplast/Footer';
import { useLanguage } from '@/context/language-context';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from '@/hooks/use-toast';
import { 
  Sparkles, 
  ShieldCheck, 
  Ruler, 
  Check, 
  ArrowRight, 
  Building2, 
  PhoneCall, 
  BadgeCheck, 
  Info
} from 'lucide-react';

const offerFormSchema = z.object({
  name: z.string().min(2, "Моля въведете име"),
  phone: z.string().min(8, "Моля въведете валиден телефонен номер"),
  email: z.string().email("Моля въведете валиден имейл адрес"),
});

// Color definitions for visual preview
const COLOR_OPTIONS = [
  { id: 'white', name: 'Бял RAL 9016', hex: '#f8fafc', borderHex: '#cbd5e1' },
  { id: 'anthracite', name: 'Антрацит RAL 7016', hex: '#334155', borderHex: '#1e293b' },
  { id: 'golden_oak', name: 'Златен дъб', hex: '#9a3412', borderHex: '#7c2d12' },
  { id: 'walnut', name: 'Тъмен орех', hex: '#451a03', borderHex: '#290e03' },
];

export default function CalculatorPage() {
    const { language, t } = useLanguage();
    const { toast } = useToast();

    // Configurator state
    const [frameType, setFrameType] = useState<'pvc' | 'aluminum'>('pvc');
    const [windowType, setWindowType] = useState<'single' | 'double' | 'triple' | 'door'>('double');
    const [width, setWidth] = useState(140);
    const [height, setHeight] = useState(140);
    const [profileSystem, setProfileSystem] = useState<'5-chamber' | '6-chamber' | 'sliding'>('6-chamber');
    const [glazingType, setGlazingType] = useState<'single' | 'double' | 'triple'>('double');
    const [selectedColor, setSelectedColor] = useState(COLOR_OPTIONS[0]);
    const [extras, setExtras] = useState({
        insectScreen: true,
        blinds: false,
        windowsill: true,
        installation: true,
    });
    const [quantity, setQuantity] = useState(1);

    // Offer dialog state
    const [isOfferDialogOpen, setIsOfferDialogOpen] = useState(false);

    const handleExtraToggle = (id: keyof typeof extras) => {
        setExtras(prev => ({ ...prev, [id]: !prev[id] }));
    };

    // Calculate estimated price (EUR only)
    const calculatedPrice = useMemo(() => {
        let basePrice = 120;
        if (frameType === 'aluminum') basePrice += 75;
        
        const area = (width / 100) * (height / 100);
        basePrice += area * 85;

        if (windowType === 'double') basePrice *= 1.75;
        if (windowType === 'triple') basePrice *= 2.45;
        if (windowType === 'door') basePrice *= 2.15;

        if (profileSystem === '6-chamber') basePrice *= 1.15;
        if (profileSystem === 'sliding') basePrice *= 1.35;

        if (glazingType === 'double') basePrice *= 1.12;
        if (glazingType === 'triple') basePrice *= 1.28;

        if (selectedColor.id !== 'white') basePrice *= 1.18;

        if (extras.insectScreen) basePrice += 35;
        if (extras.blinds) basePrice += 95;
        if (extras.windowsill) basePrice += 30;
        if (extras.installation) basePrice += 60;
        
        return Math.round(basePrice * quantity);
    }, [frameType, windowType, width, height, profileSystem, glazingType, selectedColor, extras, quantity]);

    const form = useForm<z.infer<typeof offerFormSchema>>({
        resolver: zodResolver(offerFormSchema),
        defaultValues: {
            name: "",
            phone: "",
            email: "",
        },
    });

    const handleOfferSubmit = async (values: z.infer<typeof offerFormSchema>) => {
        const extrasLabels: Record<string, string> = {
            insectScreen: t("Комарник"),
            blinds: t("Външни щори"),
            windowsill: t("Подпрозоречен перваз"),
            installation: t("Демонтаж и монтаж"),
        };
        const selectedExtras = Object.entries(extras)
            .filter(([_, active]) => active)
            .map(([key]) => extrasLabels[key])
            .join(', ');

        const message = `
Запитване от интерактивен калкулатор:
---------------------------------
Тип профил: ${frameType === 'pvc' ? 'PVC Профилна система' : 'Алуминиева система'}
Тип прозорец: ${windowType}
Размери (Ш x В): ${width} cm x ${height} cm
Профилна система: ${profileSystem}
Стъклопакет: ${glazingType}
Цвят / Декор: ${t(selectedColor.name)}
Количество: ${quantity} бр.
Избрани екстри: ${selectedExtras || 'Няма'}
---------------------------------
Изчислена ориентировъчна стойност: ${calculatedPrice} EUR
        `.trim();

        const dataToSend = {
            ...values,
            service: 'Калкулатор за Дограма',
            message: message,
            language: language,
        };

        try {
            const response = await fetch('/api/offers', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(dataToSend),
            });

            if (!response.ok) {
                throw new Error('Server responded with an error');
            }
            toast({ 
                title: t("Запитването е изпратено успешно!"), 
                description: t("Наш специалист ще се свърже с вас в рамките на 24 часа с точна оферта.") 
            });
            setIsOfferDialogOpen(false);
            form.reset();
        } catch (error) {
            toast({ 
                variant: "destructive", 
                title: t("Грешка при изпращане"), 
                description: t("Възникна проблем при изпращането. Моля, опитайте отново или се свържете директно с нас.") 
            });
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <main className="flex-grow pt-24 md:pt-32 pb-20">
                {/* Hero Header */}
                <div className="container mx-auto px-4 max-w-6xl mb-10 text-center">
                    <div 
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs md:text-sm font-semibold mb-4"
                    >
                        <Sparkles className="w-4 h-4 text-accent" />
                        <span>{t("Интелигентен Калкулатор в Реално Време")}</span>
                    </div>

                    <h1 
                        className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4"
                    >
                        {t("Конфигурирайте и")}{" "}
                        <span className="gradient-text">{t("Изчислете Цена")}</span>
                    </h1>

                    <p 
                        className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto"
                    >
                        {t("Изчислете бързо и лесно ориентировъчната цена за вашата нова PVC или алуминиева дограма спрямо точните ви размери и изисквания.")}
                    </p>

                    {/* Trust Badges Bar */}
                    <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 mt-6 pt-6 border-t border-border/40 text-xs md:text-sm text-muted-foreground">
                        <div className="flex items-center gap-1.5 font-medium">
                            <ShieldCheck className="w-4 h-4 text-accent" />
                            <span>{t("10 Години Пълна Гаранция")}</span>
                        </div>
                        <div className="flex items-center gap-1.5 font-medium">
                            <Building2 className="w-4 h-4 text-accent" />
                            <span>{t("Директни Заводски Цени")}</span>
                        </div>
                        <div className="flex items-center gap-1.5 font-medium">
                            <BadgeCheck className="w-4 h-4 text-accent" />
                            <span>{t("Безплатен Оглед на Място")}</span>
                        </div>
                    </div>
                </div>

                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="grid lg:grid-cols-12 gap-8 items-start">
                        {/* Configurator Controls - 7 Cols */}
                        <div className="lg:col-span-7 space-y-6">
                            
                            {/* Step 1: Material */}
                            <div className="glass-panel-elevated p-6 rounded-2xl border border-border/50">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">1</div>
                                    <h3 className="font-bold text-lg text-foreground">{t("Тип профилна система")}</h3>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <button
                                        type="button"
                                        onClick={() => setFrameType('pvc')}
                                        className={`relative p-4 rounded-xl border text-left transition-all duration-300 ${
                                            frameType === 'pvc'
                                                ? 'border-primary bg-primary/5 shadow-md shadow-primary/5 ring-2 ring-primary/20'
                                                : 'border-border/60 hover:border-primary/50 bg-background/50'
                                        }`}
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="font-bold text-foreground text-base">{t("PVC Дограма")}</span>
                                            {frameType === 'pvc' && <Check className="w-5 h-5 text-primary" />}
                                        </div>
                                        <p className="text-xs text-muted-foreground">
                                            {t("Немско качество, максимална топлоизолация и достъпност")}
                                        </p>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setFrameType('aluminum')}
                                        className={`relative p-4 rounded-xl border text-left transition-all duration-300 ${
                                            frameType === 'aluminum'
                                                ? 'border-primary bg-primary/5 shadow-md shadow-primary/5 ring-2 ring-primary/20'
                                                : 'border-border/60 hover:border-primary/50 bg-background/50'
                                        }`}
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="font-bold text-foreground text-base">{t("Алуминий")}</span>
                                            {frameType === 'aluminum' && <Check className="w-5 h-5 text-primary" />}
                                        </div>
                                        <p className="text-xs text-muted-foreground">
                                            {t("Тънки елегантни профили, огромни стъклопакети, вечен живот")}
                                        </p>
                                    </button>
                                </div>
                            </div>

                            {/* Step 2: Window Type */}
                            <div className="glass-panel-elevated p-6 rounded-2xl border border-border/50">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">2</div>
                                    <h3 className="font-bold text-lg text-foreground">{t("Тип и конфигурация на крилата")}</h3>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                    {[
                                        { id: 'single', label: t("Еднокрил"), icon: "▯" },
                                        { id: 'double', label: t("Двукрил"), icon: "▯▯" },
                                        { id: 'triple', label: t("Трикрил"), icon: "▯▯▯" },
                                        { id: 'door', label: t("Балконска врата"), icon: "🚪" },
                                    ].map(item => (
                                        <button
                                            key={item.id}
                                            type="button"
                                            onClick={() => setWindowType(item.id as any)}
                                            className={`p-3.5 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all duration-200 ${
                                                windowType === item.id
                                                    ? 'border-primary bg-primary/10 text-primary font-bold shadow-sm'
                                                    : 'border-border/60 hover:border-primary/40 text-muted-foreground hover:text-foreground bg-background/50'
                                            }`}
                                        >
                                            <span className="text-xl tracking-tighter opacity-80">{item.icon}</span>
                                            <span className="text-xs text-center">{item.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Step 3: Dimensions */}
                            <div className="glass-panel-elevated p-6 rounded-2xl border border-border/50">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">3</div>
                                        <h3 className="font-bold text-lg text-foreground">{t("Размери на конструкцията")}</h3>
                                    </div>
                                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                                        <Ruler className="w-3.5 h-3.5" />
                                        {width} x {height} cm
                                    </span>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center text-sm">
                                            <Label htmlFor="width" className="font-semibold text-foreground">{t("Ширина (см)")}</Label>
                                            <span className="font-mono text-primary font-bold">{width} cm</span>
                                        </div>
                                        <input
                                            type="range"
                                            id="width-range"
                                            min={50}
                                            max={300}
                                            step={5}
                                            value={width}
                                            onChange={(e) => setWidth(Number(e.target.value))}
                                            className="w-full accent-primary h-2 bg-muted rounded-lg cursor-pointer"
                                        />
                                        <Input 
                                            id="width" 
                                            type="number" 
                                            value={width} 
                                            onChange={(e) => setWidth(Math.max(40, Number(e.target.value)))} 
                                            className="h-10 rounded-xl"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center text-sm">
                                            <Label htmlFor="height" className="font-semibold text-foreground">{t("Височина (см)")}</Label>
                                            <span className="font-mono text-primary font-bold">{height} cm</span>
                                        </div>
                                        <input
                                            type="range"
                                            id="height-range"
                                            min={50}
                                            max={260}
                                            step={5}
                                            value={height}
                                            onChange={(e) => setHeight(Number(e.target.value))}
                                            className="w-full accent-primary h-2 bg-muted rounded-lg cursor-pointer"
                                        />
                                        <Input 
                                            id="height" 
                                            type="number" 
                                            value={height} 
                                            onChange={(e) => setHeight(Math.max(40, Number(e.target.value)))} 
                                            className="h-10 rounded-xl"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Step 4: Profile System & Glazing */}
                            <div className="glass-panel-elevated p-6 rounded-2xl border border-border/50">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">4</div>
                                    <h3 className="font-bold text-lg text-foreground">{t("Профилна система")} & {t("Стъклопакет")}</h3>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <Label className="text-xs font-semibold text-muted-foreground mb-2 block">{t("Профилна система")}</Label>
                                        <div className="space-y-2">
                                            {[
                                                { id: '5-chamber', label: t("5-камерна система"), sub: 'Uw ~ 1.3 W/m²K' },
                                                { id: '6-chamber', label: t("6-камерна премиум"), sub: t("Uw ~ 1.0 W/m²K (Препоръчано)") },
                                                { id: 'sliding', label: t("Плъзгаща система"), sub: t("Панорамно плъзгане") },
                                            ].map(item => (
                                                <button
                                                    key={item.id}
                                                    type="button"
                                                    onClick={() => setProfileSystem(item.id as any)}
                                                    className={`w-full p-2.5 rounded-xl border text-left text-xs transition-all ${
                                                        profileSystem === item.id
                                                            ? 'border-primary bg-primary/10 font-bold text-foreground'
                                                            : 'border-border/60 hover:border-primary/40 bg-background/50 text-muted-foreground'
                                                    }`}
                                                >
                                                    <div className="flex justify-between items-center">
                                                        <span>{item.label}</span>
                                                        <span className="text-[10px] text-accent font-medium">{item.sub}</span>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <Label className="text-xs font-semibold text-muted-foreground mb-2 block">{t("Стъклопакет")}</Label>
                                        <div className="space-y-2">
                                            {[
                                                { id: 'single', label: t("Единично стъкло"), sub: t("Стандартно 4mm") },
                                                { id: 'double', label: t("Двоен стъклопакет"), sub: t("24mm 4-сезона + Аргон") },
                                                { id: 'triple', label: t("Троен стъклопакет"), sub: t("36-44mm Високоенергиен") },
                                            ].map(item => (
                                                <button
                                                    key={item.id}
                                                    type="button"
                                                    onClick={() => setGlazingType(item.id as any)}
                                                    className={`w-full p-2.5 rounded-xl border text-left text-xs transition-all ${
                                                        glazingType === item.id
                                                            ? 'border-primary bg-primary/10 font-bold text-foreground'
                                                            : 'border-border/60 hover:border-primary/40 bg-background/50 text-muted-foreground'
                                                    }`}
                                                >
                                                    <div className="flex justify-between items-center">
                                                        <span>{item.label}</span>
                                                        <span className="text-[10px] text-accent font-medium">{item.sub}</span>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Step 5: Colors */}
                            <div className="glass-panel-elevated p-6 rounded-2xl border border-border/50">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">5</div>
                                    <h3 className="font-bold text-lg text-foreground">{t("Цвят и декор на профила")}</h3>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                    {COLOR_OPTIONS.map((c) => (
                                        <button
                                            key={c.id}
                                            type="button"
                                            onClick={() => setSelectedColor(c)}
                                            className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                                                selectedColor.id === c.id
                                                    ? 'border-primary bg-primary/10 shadow-sm ring-2 ring-primary/20'
                                                    : 'border-border/60 hover:border-primary/30 bg-background/50'
                                            }`}
                                        >
                                            <span 
                                                className="w-7 h-7 rounded-full shadow-inner border"
                                                style={{ backgroundColor: c.hex, borderColor: c.borderHex }}
                                            />
                                            <span className="text-xs font-medium text-center">
                                                {t(c.name)}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Step 6: Extras & Upgrades */}
                            <div className="glass-panel-elevated p-6 rounded-2xl border border-border/50">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">6</div>
                                    <h3 className="font-bold text-lg text-foreground">{t("Допълнителни опции и екстри")}</h3>
                                </div>
                                <div className="grid sm:grid-cols-2 gap-3">
                                    {[
                                        { id: 'insectScreen', label: t("Комарник"), priceHint: '+35 EUR' },
                                        { id: 'blinds', label: t("Външни щори"), priceHint: '+95 EUR' },
                                        { id: 'windowsill', label: t("Подпрозоречен перваз"), priceHint: '+30 EUR' },
                                        { id: 'installation', label: t("Демонтаж и монтаж"), priceHint: '+60 EUR' },
                                    ].map(item => {
                                        const isChecked = extras[item.id as keyof typeof extras];
                                        return (
                                            <button
                                                key={item.id}
                                                type="button"
                                                onClick={() => handleExtraToggle(item.id as keyof typeof extras)}
                                                className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                                                    isChecked
                                                        ? 'border-primary/80 bg-primary/5 text-foreground'
                                                        : 'border-border/60 hover:border-primary/30 text-muted-foreground bg-background/40'
                                                }`}
                                            >
                                                <div className="flex items-center gap-2.5">
                                                    <div className={`w-4 h-4 rounded border flex items-center justify-center ${
                                                        isChecked ? 'bg-primary border-primary text-primary-foreground' : 'border-border'
                                                    }`}>
                                                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                                                    </div>
                                                    <span className="text-xs font-medium">{item.label}</span>
                                                </div>
                                                <span className="text-[11px] text-muted-foreground font-mono">{item.priceHint}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Quantity */}
                            <div className="glass-panel-elevated p-6 rounded-2xl border border-border/50 flex items-center justify-between">
                                <div>
                                    <h3 className="font-bold text-base text-foreground">{t("Брой прозорци")}</h3>
                                    <p className="text-xs text-muted-foreground">{t("Брой прозорци с тези параметри")}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="icon"
                                        className="h-9 w-9 rounded-xl"
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    >
                                        -
                                    </Button>
                                    <span className="font-bold text-lg w-8 text-center">{quantity}</span>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="icon"
                                        className="h-9 w-9 rounded-xl"
                                        onClick={() => setQuantity(quantity + 1)}
                                    >
                                        +
                                    </Button>
                                </div>
                            </div>

                        </div>

                        {/* Interactive Preview & Sticky Summary - 5 Cols */}
                        <div className="lg:col-span-5 sticky top-28 space-y-6">
                            
                            {/* Window Architectural Visualizer */}
                            <div className="glass-panel-elevated p-6 rounded-3xl border border-border/60 overflow-hidden text-center">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                                        {t("Визуален Преглед")}
                                    </span>
                                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-accent/10 text-accent font-semibold">
                                        {width} x {height} cm
                                    </span>
                                </div>

                                {/* SVG Architectural Window */}
                                <div className="relative w-full h-64 bg-slate-950/20 dark:bg-slate-900/60 rounded-2xl p-4 flex items-center justify-center border border-border/40">
                                    <div 
                                        className="relative flex items-center justify-center transition-all duration-300 shadow-2xl rounded"
                                        style={{
                                            width: `${Math.min(220, Math.max(100, (width / 300) * 220))}px`,
                                            height: `${Math.min(200, Math.max(120, (height / 260) * 200))}px`,
                                            backgroundColor: selectedColor.hex,
                                            border: `8px solid ${selectedColor.borderHex}`,
                                        }}
                                    >
                                        {/* Glazing panes */}
                                        <div className="w-full h-full p-1 grid gap-1" style={{
                                            gridTemplateColumns: windowType === 'single' ? '1fr' : windowType === 'double' ? '1fr 1fr' : windowType === 'triple' ? '1fr 1fr 1fr' : '1fr',
                                            gridTemplateRows: windowType === 'door' ? '2fr 1fr' : '1fr'
                                        }}>
                                            {Array.from({ 
                                                length: windowType === 'single' ? 1 : windowType === 'double' ? 2 : windowType === 'triple' ? 3 : 2 
                                            }).map((_, i) => (
                                                <div 
                                                    key={i} 
                                                    className="w-full h-full relative rounded-sm overflow-hidden bg-gradient-to-br from-sky-400/25 via-blue-500/15 to-indigo-900/30 border border-sky-300/30 backdrop-blur-sm"
                                                >
                                                    {/* Glass reflection line */}
                                                    <div className="absolute -top-10 -left-10 w-24 h-48 bg-white/10 rotate-45 pointer-events-none transform -skew-x-12" />
                                                    <div className="absolute bottom-1 right-1 text-[8px] font-mono text-white/50 opacity-60">
                                                        BobbyPlast
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <p className="text-xs text-muted-foreground mt-3 italic">
                                    {t("* Илюстративен изглед в реални пропорции")}
                                </p>
                            </div>

                            {/* Summary & Price Card */}
                            <div className="glass-panel-elevated p-6 md:p-8 rounded-3xl border border-primary/30 shadow-xl shadow-primary/5 space-y-6 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none" />

                                <div>
                                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                                        {t("Ориентировъчна цена")}
                                    </p>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-4xl md:text-5xl font-black text-foreground tracking-tight">
                                            {calculatedPrice}
                                        </span>
                                        <span className="text-xl font-bold text-primary">
                                            EUR
                                        </span>
                                    </div>
                                    <p className="text-xs text-muted-foreground mt-1.5 flex items-center gap-1">
                                        <Info className="w-3.5 h-3.5 text-accent" />
                                        {t("Крайната стойност може да варира според спецификата на обекта и точния модел обков.")}
                                    </p>
                                </div>

                                {/* Spec Summary List */}
                                <div className="space-y-2 pt-4 border-t border-border/60 text-xs">
                                    <div className="flex justify-between py-1 text-muted-foreground">
                                        <span>{t("Тип профилна система")}:</span>
                                        <span className="font-semibold text-foreground">{frameType === 'pvc' ? t("PVC Профилна система") : t("Алуминиева система")}</span>
                                    </div>
                                    <div className="flex justify-between py-1 text-muted-foreground">
                                        <span>{t("Размери на конструкцията")}:</span>
                                        <span className="font-semibold text-foreground">{width} × {height} cm ({quantity} {t("бр.")})</span>
                                    </div>
                                    <div className="flex justify-between py-1 text-muted-foreground">
                                        <span>{t("Стъклопакет")}:</span>
                                        <span className="font-semibold text-foreground">{glazingType === 'triple' ? t("Троен стъклопакет") : glazingType === 'double' ? t("Двоен стъклопакет") : t("Единично стъкло")}</span>
                                    </div>
                                    <div className="flex justify-between py-1 text-muted-foreground">
                                        <span>{t("Цвят и декор на профила")}:</span>
                                        <span className="font-semibold text-foreground">{t(selectedColor.name)}</span>
                                    </div>
                                </div>

                                <Button 
                                    onClick={() => setIsOfferDialogOpen(true)}
                                    size="lg" 
                                    className="w-full h-12 rounded-xl text-base font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25 gap-2 group transition-all"
                                >
                                    <span>{t("Заяви безплатен оглед и оферта")}</span>
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </Button>

                                <div className="pt-2 text-center">
                                    <a 
                                        href="tel:+359897893963" 
                                        className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-primary transition-colors"
                                    >
                                        <PhoneCall className="w-3.5 h-3.5 text-accent" />
                                        <span>{t("Или позвънете за експресна консултация")}</span>
                                    </a>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {/* Offer Request Dialog Modal */}
                <Dialog open={isOfferDialogOpen} onOpenChange={setIsOfferDialogOpen}>
                    <DialogContent className="sm:max-w-lg rounded-3xl p-6 md:p-8 bg-card border-border/80 shadow-2xl">
                        <DialogHeader>
                            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-3">
                                <Sparkles className="w-6 h-6 text-accent" />
                            </div>
                            <DialogTitle className="text-2xl font-bold">{t("Изпращане на запитване за оферта")}</DialogTitle>
                            <DialogDescription className="text-sm text-muted-foreground">
                                {t("Попълнете вашите данни за контакт и наш консултант ще изготви прецизна оферта за вашата конфигурация.")}
                            </DialogDescription>
                        </DialogHeader>

                        {/* Order Snapshot in Modal */}
                        <div className="p-3.5 rounded-xl bg-muted/50 border border-border/60 text-xs space-y-1">
                            <div className="flex justify-between font-medium">
                                <span>{t("Конфигурация")}:</span>
                                <span className="text-foreground font-semibold">{frameType.toUpperCase()} • {width}x{height}cm • {quantity} {t("бр.")}</span>
                            </div>
                            <div className="flex justify-between text-muted-foreground">
                                <span>{t("Ориентировъчна сума")}:</span>
                                <span className="text-primary font-bold">{calculatedPrice} EUR</span>
                            </div>
                        </div>

                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(handleOfferSubmit)} className="space-y-4 pt-2">
                                <FormField
                                    control={form.control}
                                    name="name"
                                    render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-xs font-semibold">{t("Вашето име")}</FormLabel>
                                        <FormControl>
                                            <Input placeholder={t("Вашите две имена")} {...field} className="h-11 rounded-xl" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="phone"
                                    render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-xs font-semibold">{t("Телефон за връзка")}</FormLabel>
                                        <FormControl>
                                            <Input placeholder="+359 89 000 0000" {...field} className="h-11 rounded-xl" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-xs font-semibold">{t("Имейл адрес")}</FormLabel>
                                        <FormControl>
                                            <Input placeholder="example@email.com" {...field} className="h-11 rounded-xl" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                    )}
                                />

                                <DialogFooter className="gap-2 pt-4">
                                    <Button 
                                        type="button" 
                                        variant="outline" 
                                        onClick={() => setIsOfferDialogOpen(false)}
                                        className="rounded-xl h-11"
                                    >
                                        {t("Отказ")}
                                    </Button>
                                    <Button 
                                        type="submit" 
                                        disabled={form.formState.isSubmitting}
                                        className="rounded-xl h-11 px-6 font-bold bg-primary text-primary-foreground shadow-md"
                                    >
                                        {form.formState.isSubmitting ? t("Изпращане...") : t("Изпрати запитването")}
                                    </Button>
                                </DialogFooter>
                            </form>
                        </Form>
                    </DialogContent>
                </Dialog>
            </main>
            <Footer socialLinks={[]} />
        </div>
    );
}