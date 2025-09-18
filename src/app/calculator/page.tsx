
"use client";

import { useState } from 'react';
import Header from '@/components/bobbyplast/Header';
import Footer from '@/components/bobbyplast/Footer';
import { LanguageProvider, useLanguage } from '@/context/language-context';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from '@/components/ui/button';

const CalculatorContent = () => {
    const { language } = useLanguage();
    const isBG = language === 'BG';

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
    }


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
                                <div className="text-center pt-6 border-t">
                                    <p className="text-muted-foreground">{t.approxPrice}</p>
                                    <p className="text-4xl font-bold text-primary">{price.toFixed(2)} {t.priceSuffix}</p>
                                    <p className="text-xs text-muted-foreground mt-2">{t.disclaimer}</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </main>
            <Footer socialLinks={[]} />
        </div>
    );
}


export default function CalculatorPage() {
    return (
        <LanguageProvider>
            <CalculatorContent />
        </LanguageProvider>
    )
}

    