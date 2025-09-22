
"use client";

import { useEffect } from "react";
import { useAdmin } from "@/context/admin-context";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Rocket, ShieldCheck, Footprints, Search } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

const analysisCategories = [
    { id: "performance", icon: Rocket, rating: "8/10" },
    { id: "security", icon: ShieldCheck, rating: "9/10" },
    { id: "accessibility", icon: Footprints, rating: "7/10" },
    { id: "seo", icon: Search, rating: "7/10" },
];

export default function AnalysisPage() {
    const { setPageTitle } = useAdmin();
    const { language } = useLanguage();
    const t = translations[language].adminAnalysis;

    useEffect(() => {
        setPageTitle(t.title);
    }, [setPageTitle, language, t.title]);
    
    return (
        <div className="p-4 sm:p-6 md:p-8 space-y-8">
            <Card className="border-none bg-secondary">
                <CardHeader>
                    <CardTitle>{t.title}</CardTitle>
                    <CardDescription>{t.description}</CardDescription>
                </CardHeader>
            </Card>

            <div className="grid md:grid-cols-2 gap-8">
                {analysisCategories.map(categoryInfo => {
                    const category = t[categoryInfo.id as keyof typeof t] as any;
                    const Icon = categoryInfo.icon;
                    return (
                        <Card key={categoryInfo.id}>
                            <CardHeader className="flex-row items-center justify-between gap-4 space-y-0">
                               <div className="flex items-center gap-4">
                                 <div className="p-3 bg-primary/10 text-primary rounded-lg">
                                    <Icon className="h-6 w-6" />
                                </div>
                                <div>
                                    <CardTitle>{category.title}</CardTitle>
                                    <CardDescription>{category.description}</CardDescription>
                                </div>
                               </div>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-4">
                                    {Object.keys(category.points).map(pointKey => {
                                        const point = category.points[pointKey];
                                        return (
                                            <div key={pointKey}>
                                                <h4 className="font-semibold text-card-foreground">{point.title}</h4>
                                                <p className="text-sm text-muted-foreground">{point.desc}</p>
                                            </div>
                                        )
                                    })}
                                </div>
                                <div className="flex justify-end">
                                    <Badge variant="outline" className="text-base font-bold text-primary border-primary">
                                        {categoryInfo.rating}
                                    </Badge>
                                </div>
                                <Separator />
                                <div className="space-y-3">
                                     <h4 className="font-semibold text-card-foreground">{category.recommendations.title}</h4>
                                     <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                                         {Object.keys(category.recommendations).filter(key => key.startsWith('r')).map(recKey => (
                                             <li key={recKey}>{category.recommendations[recKey]}</li>
                                         ))}
                                     </ul>
                                </div>
                            </CardContent>
                        </Card>
                    )
                })}
            </div>
        </div>
    );
}
