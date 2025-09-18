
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

const offerFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  phone: z.string().min(10, "Phone number seems invalid."),
  email: z.string().email("Invalid email address."),
});


const CalculatorContent = () => {
    const { language } = useLanguage();
    const isBG = language === 'BG';
    const { toast } = useToast();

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

    const t = isBG ? {
        title: 'Калкулатор за дограма',
        description: 'Изчислете приблизителната цена на вашите прозорци.',
        frameType: '1. Тип дограма',
        pvc: 'PVC',
        aluminum: 'Алуминий',
        windowType: '2. Тип прозорец/врата',
        singleLeaf: 'Еднокрил',
        doubleLeaf: 'Двукрил',
        tripleLeaf: 'Трикрил',
        door: 'Врата (входна/терасна)',
        dimensions: '3. Размери',
        width: 'Ширина (см)',
        height: 'Височина (см)',
        profileSystem: '4. Профилна система',
        chamber5: '5-камерна',
        chamber6: '6-камерна',
        sliding: 'Плъзгаща система',
        glazing: '5. Вид стъклопакет',
        singleGlazing: 'Еднокамерен',
        doubleGlazing: 'Двукамерен',
        tripleGlazing: 'Троен стъклопакет',
        specialOptions: 'Специални опции',
        fourSeasons: '4 сезона',
        kGlass: 'К-стъкло',
        lowE: 'Нискоемисийно',
        color: '6. Цвят',
        white: 'Бял',
        colored: 'Цветен/Фолио',
        extras: '7. Допълнителни екстри',
        insectScreen: 'Комарник',
        blinds: 'Щора/Ролетна система',
        windowsill: 'Подпрозоречен перваз',
        installation: 'Монтаж',
        quantity: '8. Количество',
        calculate: 'Изчисли цена',
        approxPrice: 'Приблизителна цена:',
        priceSuffix: 'лв.',
        disclaimer: 'Цената е само за ориентир и не е окончателна оферта.',
        requestOffer: 'Изпрати запитване за оферта',
        dialog: {
            title: 'Изпращане на запитване',
            description: 'Моля, попълнете данните си за контакт, за да финализираме запитването.',
            name: 'Име',
            phone: 'Телефон',
            email: 'Имейл',
            submit: 'Изпрати',
            submitting: 'Изпращане...',
            cancel: 'Отказ',
            successTitle: 'Запитването е изпратено!',
            successDescription: 'Благодарим ви! Ще се свържем с вас скоро.',
            errorTitle: 'Грешка',
            errorDescription: 'Възникна проблем. Моля, опитайте отново.',
        }
    } : {
        title: 'Window Calculator',
        description: 'Calculate the approximate price of your windows.',
        frameType: '1. Frame Material',
        pvc: 'PVC',
        aluminum: 'Aluminum',
        windowType: '2. Window/Door Type',
        singleLeaf: 'Single-leaf',
        doubleLeaf: 'Double-leaf',
        tripleLeaf: 'Triple-leaf',
        door: 'Door (Entrance/Balcony)',
        dimensions: '3. Dimensions',
        width: 'Width (cm)',
        height: 'Height (cm)',
        profileSystem: '4. Profile System',
        chamber5: '5-chamber',
        chamber6: '6-chamber',
        sliding: 'Sliding system',
        glazing: '5. Glazing Type',
        singleGlazing: 'Single-chamber',
        doubleGlazing: 'Double-chamber',
        tripleGlazing: 'Triple-glazing',
        specialOptions: 'Special Options',
        fourSeasons: '4-seasons',
        kGlass: 'K-glass',
        lowE: 'Low-emissivity',
        color: '6. Color',
        white: 'White',
        colored: 'Colored/Foil',
        extras: '7. Additional Extras',
        insectScreen: 'Insect screen',
        blinds: 'Blinds/Roller system',
        windowsill: 'Windowsill',
        installation: 'Installation',
        quantity: '8. Quantity',
        calculate: 'Calculate Price',
        approxPrice: 'Approximate Price:',
        priceSuffix: 'BGN',
        disclaimer: 'The price is for reference only and is not a final offer.',
        requestOffer: 'Send Offer Request',
         dialog: {
            title: 'Send Offer Request',
            description: 'Please fill in your contact details to finalize the request.',
            name: 'Name',
            phone: 'Phone',
            email: 'Email',
            submit: 'Submit',
            submitting: 'Submitting...',
            cancel: 'Cancel',
            successTitle: 'Request Sent!',
            successDescription: 'Thank you! We will get back to you shortly.',
            errorTitle: 'Error',
            errorDescription: 'There was a problem. Please try again.',
        }
    }


    const form = useForm<z.infer<typeof offerFormSchema>>({
        resolver: zodResolver(offerFormSchema),
        defaultValues: {
            name: "",
            phone: "",
            email: "",
        },
    });

    const handleOfferSubmit = async (values: z.infer<typeof offerFormSchema>) => {
         const selectedExtras = Object.entries(extras)
            .filter(([, value]) => value)
            .map(([key]) => t[key as keyof typeof t.extras])
            .join(', ');

        const message = `
        Запитване от калкулатора:
        ---------------------------------
        Тип дограма: ${frameType === 'pvc' ? t.pvc : t.aluminum}
        Тип прозорец: ${windowType}
        Размери (ШxВ): ${width}cm x ${height}cm
        Профилна система: ${profileSystem}
        Стъклопакет: ${glazingType}
        Цвят: ${color === 'white' ? t.white : t.colored}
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
                                <Label className="text-lg font-semibold">{t.frameType}</Label>
                                <RadioGroup value={frameType} onValueChange={setFrameType} className="flex gap-4">
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="pvc" id="pvc" />
                                        <Label htmlFor="pvc">{t.pvc}</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="aluminum" id="aluminum" />
                                        <Label htmlFor="aluminum">{t.aluminum}</Label>
                                    </div>
                                </RadioGroup>
                            </div>

                             {/* 2. Window Type */}
                            <div className="space-y-4">
                               <Label className="text-lg font-semibold" htmlFor="window-type-select">{t.windowType}</Label>
                               <Select value={windowType} onValueChange={setWindowType}>
                                   <SelectTrigger id="window-type-select">
                                       <SelectValue />
                                   </SelectTrigger>
                                   <SelectContent>
                                       <SelectItem value="single">{t.singleLeaf}</SelectItem>
                                       <SelectItem value="double">{t.doubleLeaf}</SelectItem>
                                       <SelectItem value="triple">{t.tripleLeaf}</SelectItem>
                                       <SelectItem value="door">{t.door}</SelectItem>
                                   </SelectContent>
                               </Select>
                           </div>

                            {/* 3. Dimensions */}
                            <div className="space-y-4">
                                <Label className="text-lg font-semibold">{t.dimensions}</Label>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="width">{t.width}</Label>
                                        <Input id="width" type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="height">{t.height}</Label>
                                        <Input id="height" type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} />
                                    </div>
                                </div>
                            </div>
                            
                            {/* 4. Profile System */}
                             <div className="space-y-4">
                               <Label className="text-lg font-semibold" htmlFor="profile-system-select">{t.profileSystem}</Label>
                               <Select value={profileSystem} onValueChange={setProfileSystem}>
                                   <SelectTrigger id="profile-system-select">
                                       <SelectValue />
                                   </SelectTrigger>
                                   <SelectContent>
                                       <SelectItem value="5-chamber">{t.chamber5}</SelectItem>
                                       <SelectItem value="6-chamber">{t.chamber6}</SelectItem>
                                       <SelectItem value="sliding">{t.sliding}</SelectItem>
                                   </SelectContent>
                               </Select>
                           </div>
                           
                            {/* 5. Glazing */}
                            <div className="space-y-4">
                                <Label className="text-lg font-semibold">{t.glazing}</Label>
                                <Select value={glazingType} onValueChange={setGlazingType}>
                                   <SelectTrigger>
                                       <SelectValue />
                                   </SelectTrigger>
                                   <SelectContent>
                                       <SelectItem value="single">{t.singleGlazing}</SelectItem>
                                       <SelectItem value="double">{t.doubleGlazing}</SelectItem>
                                       <SelectItem value="triple">{t.tripleGlazing}</SelectItem>
                                   </SelectContent>
                                </Select>
                            </div>

                            {/* 6. Color */}
                            <div className="space-y-4">
                                <Label className="text-lg font-semibold">{t.color}</Label>
                                <RadioGroup value={color} onValueChange={setColor} className="flex gap-4">
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="white" id="white" />
                                        <Label htmlFor="white">{t.white}</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="colored" id="colored" />
                                        <Label htmlFor="colored">{t.colored}</Label>
                                    </div>
                                </RadioGroup>
                            </div>
                            
                            {/* 7. Extras */}
                            <div className="space-y-4">
                                <Label className="text-lg font-semibold">{t.extras}</Label>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="flex items-center space-x-2">
                                        <Checkbox id="insectScreen" checked={extras.insectScreen} onCheckedChange={() => handleExtraChange('insectScreen')} />
                                        <Label htmlFor="insectScreen">{t.insectScreen}</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Checkbox id="blinds" checked={extras.blinds} onCheckedChange={() => handleExtraChange('blinds')} />
                                        <Label htmlFor="blinds">{t.blinds}</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Checkbox id="windowsill" checked={extras.windowsill} onCheckedChange={() => handleExtraChange('windowsill')} />
                                        <Label htmlFor="windowsill">{t.windowsill}</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Checkbox id="installation" checked={extras.installation} onCheckedChange={() => handleExtraChange('installation')} />
                                        <Label htmlFor="installation">{t.installation}</Label>
                                    </div>
                                </div>
                            </div>
                            
                            {/* 8. Quantity */}
                             <div className="space-y-2">
                                <Label className="text-lg font-semibold" htmlFor="quantity">{t.quantity}</Label>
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

    