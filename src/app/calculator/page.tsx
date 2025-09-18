
"use client";

import { useState } from 'react';
import Header from '@/components/bobbyplast/Header';
import Footer from '@/components/bobbyplast/Footer';
import { useLanguage } from '@/context/language-context';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from '@/hooks/use-toast';
import { translations } from '@/lib/data/translations';

const offerFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  phone: z.string().min(10, "Phone number seems invalid."),
  email: z.string().email("Invalid email address."),
});


const CalculatorContent = () => {
    const { language } = useLanguage();
    const isBG = language === 'BG';
    const { toast } = useToast();
    const t = translations[language].calculator;

    // Form state
    const [frameType, setFrameType] = useState('pvc');
    const [windowType, setWindowType] = useState('single');
    const [width, setWidth] = useState(100);
    const [height, setHeight] = useState(100);
    const [profileSystem, setProfileSystem] = useState('5-chamber');
    const [glazingType, setGlazingType] = useState('double');
    const [glazingOptions, setGlazingOptions] = useState<string[]>([]);
    const [color, setColor] = useState('white');
    const [extras, setExtras] = useState({
        insectScreen: false,
        blinds: false,
        windowsill: false,
        installation: true,
    });
    const [quantity, setQuantity] = useState(1);

    // Result state
    const [price, setPrice] = useState(0);

    // Offer dialog state
    const [isOfferDialogOpen, setIsOfferDialogOpen] = useState(false);

    const handleExtraChange = (id: keyof typeof extras) => {
        setExtras(prev => ({ ...prev, [id]: !prev[id] }));
    }

    const calculatePrice = () => {
        // This is a placeholder calculation.
        // We will replace this with the real logic later.
        let basePrice = 100;
        if (frameType === 'aluminum') basePrice += 50;
        
        const area = (width / 100) * (height / 100);
        basePrice += area * 80;

        if (windowType === 'double') basePrice *= 1.8;
        if (windowType === 'triple') basePrice *= 2.5;
        if (windowType === 'door') basePrice *= 2.2;

        if (profileSystem === '6-chamber') basePrice *= 1.1;

        if (glazingType === 'triple') basePrice *= 1.2;

        if (color === 'colored') basePrice *= 1.15;

        if (extras.insectScreen) basePrice += 30;
        if (extras.blinds) basePrice += 80;
        if (extras.windowsill) basePrice += 25;
        if (extras.installation) basePrice += 50;
        
        const total = basePrice * quantity;
        setPrice(total);
    };

    const form = useForm<z.infer<typeof offerFormSchema>>({
        resolver: zodResolver(offerFormSchema),
        defaultValues: {
            name: "",
            phone: "",
            email: "",
        },
    });

    const handleOfferSubmit = async (values: z.infer<typeof offerFormSchema>) => {
         const selectedExtras = Object.keys(extras)
            .filter((key) => extras[key as keyof typeof extras])
            .map((key) => t.extras[key as keyof Omit<typeof t.extras, 'title'>])
            .join(', ');

        const message = `
        Запитване от калкулатора:
        ---------------------------------
        Тип дограма: ${frameType === 'pvc' ? t.frame.pvc : t.frame.aluminum}
        Тип прозорец: ${windowType}
        Размери (ШxВ): ${width}cm x ${height}cm
        Профилна система: ${profileSystem}
        Стъклопакет: ${glazingType}
        Цвят: ${color === 'white' ? t.color.white : t.color.colored}
        Количество: ${quantity}
        Екстри: ${selectedExtras || 'Няма'}
        ---------------------------------
        Приблизителна изчислена цена: ${price.toFixed(2)} ${t.priceSuffix}
        `;

        const dataToSend = {
            ...values,
            service: 'Запитване от калкулатор',
            message: message.trim(),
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
            toast({ title: t.dialog.successTitle, description: t.dialog.successDescription });
            setIsOfferDialogOpen(false);
            form.reset();
        } catch (error) {
            toast({ variant: "destructive", title: t.dialog.errorTitle, description: t.dialog.errorDescription });
        }
    };


    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow container mx-auto px-4 py-12 md:py-16">
                <div className="max-w-3xl mx-auto">
                     <Card>
                        <CardHeader>
                            <CardTitle>{t.title}</CardTitle>
                            <CardDescription>{t.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-8">
                            {/* 1. Frame Type */}
                            <div className="space-y-4">
                                <Label className="text-lg font-semibold">{t.frame.title}</Label>
                                <RadioGroup value={frameType} onValueChange={setFrameType} className="flex gap-4">
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="pvc" id="pvc" />
                                        <Label htmlFor="pvc">{t.frame.pvc}</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="aluminum" id="aluminum" />
                                        <Label htmlFor="aluminum">{t.frame.aluminum}</Label>
                                    </div>
                                </RadioGroup>
                            </div>

                             {/* 2. Window Type */}
                            <div className="space-y-4">
                               <Label className="text-lg font-semibold" htmlFor="window-type-select">{t.window.title}</Label>
                               <Select value={windowType} onValueChange={setWindowType}>
                                   <SelectTrigger id="window-type-select">
                                       <SelectValue />
                                   </SelectTrigger>
                                   <SelectContent>
                                       <SelectItem value="single">{t.window.single}</SelectItem>
                                       <SelectItem value="double">{t.window.double}</SelectItem>
                                       <SelectItem value="triple">{t.window.triple}</SelectItem>
                                       <SelectItem value="door">{t.window.door}</SelectItem>
                                   </SelectContent>
                               </Select>
                           </div>

                            {/* 3. Dimensions */}
                            <div className="space-y-4">
                                <Label className="text-lg font-semibold">{t.dimensions.title}</Label>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="width">{t.dimensions.width}</Label>
                                        <Input id="width" type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="height">{t.dimensions.height}</Label>
                                        <Input id="height" type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} />
                                    </div>
                                </div>
                            </div>
                            
                            {/* 4. Profile System */}
                             <div className="space-y-4">
                               <Label className="text-lg font-semibold" htmlFor="profile-system-select">{t.profile.title}</Label>
                               <Select value={profileSystem} onValueChange={setProfileSystem}>
                                   <SelectTrigger id="profile-system-select">
                                       <SelectValue />
                                   </SelectTrigger>
                                   <SelectContent>
                                       <SelectItem value="5-chamber">{t.profile.chamber5}</SelectItem>
                                       <SelectItem value="6-chamber">{t.profile.chamber6}</SelectItem>
                                       <SelectItem value="sliding">{t.profile.sliding}</SelectItem>
                                   </SelectContent>
                               </Select>
                           </div>
                           
                            {/* 5. Glazing */}
                            <div className="space-y-4">
                                <Label className="text-lg font-semibold">{t.glazing.title}</Label>
                                <Select value={glazingType} onValueChange={setGlazingType}>
                                   <SelectTrigger>
                                       <SelectValue />
                                   </SelectTrigger>
                                   <SelectContent>
                                       <SelectItem value="single">{t.glazing.single}</SelectItem>
                                       <SelectItem value="double">{t.glazing.double}</SelectItem>
                                       <SelectItem value="triple">{t.glazing.triple}</SelectItem>
                                   </SelectContent>
                                </Select>
                            </div>

                            {/* 6. Color */}
                            <div className="space-y-4">
                                <Label className="text-lg font-semibold">{t.color.title}</Label>
                                <RadioGroup value={color} onValueChange={setColor} className="flex gap-4">
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="white" id="white" />
                                        <Label htmlFor="white">{t.color.white}</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="colored" id="colored" />
                                        <Label htmlFor="colored">{t.color.colored}</Label>
                                    </div>
                                </RadioGroup>
                            </div>
                            
                            {/* 7. Extras */}
                            <div className="space-y-4">
                                <Label className="text-lg font-semibold">{t.extras.title}</Label>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="flex items-center space-x-2">
                                        <Checkbox id="insectScreen" checked={extras.insectScreen} onCheckedChange={() => handleExtraChange('insectScreen')} />
                                        <Label htmlFor="insectScreen">{t.extras.insectScreen}</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Checkbox id="blinds" checked={extras.blinds} onCheckedChange={() => handleExtraChange('blinds')} />
                                        <Label htmlFor="blinds">{t.extras.blinds}</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Checkbox id="windowsill" checked={extras.windowsill} onCheckedChange={() => handleExtraChange('windowsill')} />
                                        <Label htmlFor="windowsill">{t.extras.windowsill}</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Checkbox id="installation" checked={extras.installation} onCheckedChange={() => handleExtraChange('installation')} />
                                        <Label htmlFor="installation">{t.extras.installation}</Label>
                                    </div>
                                </div>
                            </div>
                            
                            {/* 8. Quantity */}
                             <div className="space-y-2">
                                <Label className="text-lg font-semibold" htmlFor="quantity">{t.quantity.title}</Label>
                                <Input id="quantity" type="number" value={quantity} onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))} min="1" />
                            </div>

                            <Button onClick={calculatePrice} size="lg" className="w-full">{t.calculate}</Button>

                            {price > 0 && (
                                <div className="text-center pt-6 border-t space-y-4">
                                    <div>
                                        <p className="text-muted-foreground">{t.approxPrice}</p>
                                        <p className="text-4xl font-bold text-primary">{price.toFixed(2)} {t.priceSuffix}</p>
                                        <p className="text-xs text-muted-foreground mt-2">{t.disclaimer}</p>
                                    </div>
                                    <Button onClick={() => setIsOfferDialogOpen(true)} variant="secondary" className="w-full">{t.requestOffer}</Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
                 <Dialog open={isOfferDialogOpen} onOpenChange={setIsOfferDialogOpen}>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>{t.dialog.title}</DialogTitle>
                            <DialogDescription>{t.dialog.description}</DialogDescription>
                        </DialogHeader>
                         <Form {...form}>
                            <form onSubmit={form.handleSubmit(handleOfferSubmit)} className="space-y-4">
                                <FormField
                                    control={form.control}
                                    name="name"
                                    render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>{t.dialog.name}</FormLabel>
                                        <FormControl>
                                        <Input {...field} />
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
                                        <FormLabel>{t.dialog.phone}</FormLabel>
                                        <FormControl>
                                        <Input {...field} />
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
                                        <FormLabel>{t.dialog.email}</FormLabel>
                                        <FormControl>
                                        <Input {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                    )}
                                />
                                <DialogFooter>
                                    <Button type="button" variant="outline" onClick={() => setIsOfferDialogOpen(false)}>{t.dialog.cancel}</Button>
                                    <Button type="submit" disabled={form.formState.isSubmitting}>
                                         {form.formState.isSubmitting ? t.dialog.submitting : t.dialog.submit}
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


export default function CalculatorPage() {
    return (
        <CalculatorContent />
    )
}
