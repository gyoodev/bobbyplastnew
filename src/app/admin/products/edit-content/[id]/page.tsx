
"use client";

import { useAdmin } from "@/context/admin-context";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { useEffect, useState } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { firestore } from "@/lib/firebase/client";
import { Skeleton } from "@/components/ui/skeleton";
import type { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useRouter, useParams } from "next/navigation";
import { translateText } from "@/ai/flows/translate-text";

export default function EditProductContentPage() {
    const { setPageTitle } = useAdmin();
    const { language } = useLanguage();
    const t = translations[language].adminProducts.dialog;
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [contentBG, setContentBG] = useState("");
    const { toast } = useToast();
    const router = useRouter();
    const params = useParams();

    useEffect(() => {
        setPageTitle(t.editContentTitle);
    }, [language, setPageTitle, t.editContentTitle]);

    useEffect(() => {
        const fetchProduct = async () => {
            const productId = params.id as string;
            if (!productId) {
                setLoading(false);
                return;
            };

            try {
                const docRef = doc(firestore, "products", productId);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    const data = docSnap.data() as Product;
                    setProduct(data);
                    setContentBG(data.content_bg || "");
                }
            } catch (error) {
                console.error("Failed to fetch product:", error);
                toast({ variant: "destructive", title: "Error", description: "Failed to fetch product data." });
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [params, toast]);
    
    const handleSave = async () => {
        const productId = params.id as string;
        if (!product || !productId) return;
        setIsSaving(true);
        try {
            let contentEN = product.content_en || "";
             if (!contentEN && contentBG) {
                const { translatedText } = await translateText({ text: contentBG, targetLang: 'EN' });
                contentEN = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
            }
            
            const docRef = doc(firestore, "products", productId);
            await setDoc(docRef, { content_bg: contentBG, content_en: contentEN }, { merge: true });

            toast({ title: t.toasts.saveSuccess });
            router.push("/admin/products");

        } catch (error: any) {
             toast({ variant: 'destructive', title: t.toasts.saveError, description: error.message });
        } finally {
            setIsSaving(false);
        }
    }


    if (loading) {
        return (
            <div className="p-4 sm:p-6 md:p-8 max-w-2xl mx-auto space-y-6">
                <Skeleton className="h-64 w-full" />
                <div className="flex justify-end">
                    <Skeleton className="h-12 w-24" />
                </div>
            </div>
        );
    }

    if (!product) {
        return <div className="p-8 text-center">Product not found.</div>;
    }

    return (
        <div className="p-4 sm:p-6 md:p-8">
            <div className="max-w-2xl mx-auto">
                 <Card>
                    <CardHeader>
                        <CardTitle>{t.editContentTitle}</CardTitle>
                        <CardDescription>Editing content for: <span className="font-semibold">{product.title_bg}</span></CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="content_bg">{t.labels.contentBg}</Label>
                            <Textarea 
                                id="content_bg" 
                                value={contentBG} 
                                onChange={(e) => setContentBG(e.target.value)}
                                rows={10} 
                            />
                        </div>
                         <div className="flex justify-end">
                            <Button onClick={handleSave} disabled={isSaving}>
                                {isSaving ? t.saving : t.save}
                            </Button>
                        </div>
                    </CardContent>
                 </Card>
            </div>
        </div>
    );
}
