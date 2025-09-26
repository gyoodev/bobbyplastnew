
"use client";

import { useState, useEffect, useRef, ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { firestore } from "@/lib/firebase/client";
import { collection, doc, setDoc, addDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { translateText } from "@/ai/flows/translate-text";
import type { Product } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { slugify } from "@/lib/utils";

type ProductFormProps = {
  product?: Product | null;
};

export const ProductForm = ({ product = null }: ProductFormProps) => {
    const router = useRouter();
    const { language } = useLanguage();
    const t = translations[language].adminProducts.dialog;
    const { toast } = useToast();
    const [isSaving, setIsSaving] = useState(false);

    const [titleBG, setTitleBG] = useState("");
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [hint, setHint] = useState("");
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (product) {
            setTitleBG(product.title_bg);
            setHint(product.image_hint || "");
        }
    }, [product]);

    useEffect(() => {
        return () => {
            if (imagePreview) {
                URL.revokeObjectURL(imagePreview);
            }
        };
    }, [imagePreview]);

    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (imagePreview) {
            URL.revokeObjectURL(imagePreview);
        }
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        } else {
            setImageFile(null);
            setImagePreview(null);
        }
    };

    const removeImagePreview = () => {
        if (imagePreview) URL.revokeObjectURL(imagePreview);
        setImagePreview(null);
        setImageFile(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!titleBG) {
            toast({ variant: 'destructive', title: "Validation Error", description: "Title is required." });
            return;
        }
        setIsSaving(true);

        try {
            let titleEN = product?.title_en || "";
            const isNew = !product;
            const titleChanged = !isNew && product.title_bg !== titleBG;

            if ((isNew || titleChanged) && titleBG) {
                 const { translatedText } = await translateText({ text: titleBG, targetLang: 'EN-GB' });
                 titleEN = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
            }
            
            let imageUrl = product?.image_url || '';
            if (imageFile) {
                const uploadFormData = new FormData();
                uploadFormData.append('image', imageFile);
                const response = await fetch('/api/upload', {
                    method: 'POST',
                    body: uploadFormData,
                });
                const result = await response.json();
                if (!response.ok) {
                    throw new Error(result.message || 'Image upload failed');
                }
                imageUrl = result.imageUrl;
            }
            
            const productData: Omit<Product, 'id' | 'content_en' | 'content_bg'> & { id?: string } = {
                title_en: titleEN,
                title_bg: titleBG,
                image_url: imageUrl,
                image_hint: hint,
            };

            if (product) {
              await setDoc(doc(firestore, "products", product.id), productData, { merge: true });
            } else {
              const newDocRef = doc(collection(firestore, "products"));
              productData.id = newDocRef.id;
              await setDoc(newDocRef, productData);
            }
            
            toast({ title: t.toasts.saveSuccess });
            router.push("/admin/products");
            router.refresh();

        } catch (error: any) {
            toast({ variant: 'destructive', title: t.toasts.saveError, description: error.message });
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="grid gap-6">
             <Card>
                <CardHeader>
                    <CardTitle>{product ? t.editTitle : t.addTitle}</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="title-bg">{t.labels.titleBg}</Label>
                        <Input id="title-bg" value={titleBG} onChange={e => setTitleBG(e.target.value)} required />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="hint">{t.labels.hint}</Label>
                        <Input id="hint" value={hint} onChange={e => setHint(e.target.value)} placeholder={t.placeholders.hint} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="image">{t.labels.image}</Label>
                        <Input id="image" type="file" onChange={handleImageChange} accept="image/*" ref={fileInputRef} />
                        <div className="flex flex-wrap gap-2 mt-2">
                           {imagePreview ? (
                              <div className="relative w-24 h-24">
                                <Image src={imagePreview} alt="New Preview" width={96} height={96} className="rounded-md object-cover"/>
                                <Button type="button" variant="destructive" size="icon" className="absolute -top-2 -right-2 h-6 w-6 rounded-full" onClick={removeImagePreview}>
                                    <X className="h-4 w-4"/>
                                </Button>
                              </div>
                           ) : product?.image_url && (
                              <div className="relative w-24 h-24">
                                <p className="text-xs text-muted-foreground absolute -top-4 left-0">{t.labels.currentImage}</p>
                                <Image src={product.image_url} alt="Current" width={96} height={96} className="rounded-md object-cover"/>
                              </div>
                           )}
                        </div>
                    </div>
                </CardContent>
             </Card>
            <div className="flex justify-end">
                <Button type="submit" size="lg" disabled={isSaving}>{isSaving ? t.saving : t.save}</Button>
            </div>
        </form>
    );
};
