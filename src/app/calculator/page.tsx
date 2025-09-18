
"use client";

import { useState } from 'react';
import Header from '@/components/bobbyplast/Header';
import Footer from '@/components/bobbyplast/Footer';
import { LanguageProvider, useLanguage } from '@/context/language-context';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';

const CalculatorContent = () => {
    const { language } = useLanguage();
    const isBG = language === 'BG';

    const [width, setWidth] = useState(100);
    const [height, setHeight] = useState(100);
    const [profile, setProfile] = useState('pvc');
    const [price, setPrice] = useState(0);

    const calculatePrice = () => {
        let basePrice = 50;
        if (profile === 'aluminum') {
            basePrice = 75;
        }
        const area = (width / 100) * (height / 100);
        const calculatedPrice = basePrice + area * 120;
        setPrice(calculatedPrice);
    };

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow container mx-auto px-4 py-12 md:py-16">
                <div className="max-w-2xl mx-auto">
                     <Card>
                        <CardHeader>
                            <CardTitle>{isBG ? 'Калкулатор за дограма' : 'Window Calculator'}</CardTitle>
                            <CardDescription>{isBG ? 'Изчислете приблизителната цена на вашите прозорци.' : 'Calculate the approximate price of your windows.'}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="width">{isBG ? 'Ширина (см)' : 'Width (cm)'}</Label>
                                    <Input id="width" type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="height">{isBG ? 'Височина (см)' : 'Height (cm)'}</Label>
                                    <Input id="height" type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="profile">{isBG ? 'Профил' : 'Profile'}</Label>
                                <Select value={profile} onValueChange={setProfile}>
                                    <SelectTrigger id="profile">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="pvc">{isBG ? 'PVC' : 'PVC'}</SelectItem>
                                        <SelectItem value="aluminum">{isBG ? 'Алуминий' : 'Aluminum'}</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <Button onClick={calculatePrice} className="w-full">{isBG ? 'Изчисли цена' : 'Calculate Price'}</Button>

                            {price > 0 && (
                                <div className="text-center pt-6">
                                    <p className="text-muted-foreground">{isBG ? 'Приблизителна цена:' : 'Approximate Price:'}</p>
                                    <p className="text-3xl font-bold text-primary">{price.toFixed(2)} {isBG ? 'лв.' : 'BGN'}</p>
                                    <p className="text-xs text-muted-foreground mt-2">{isBG ? 'Цената е само за ориентир.' : 'The price is for reference only.'}</p>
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

    