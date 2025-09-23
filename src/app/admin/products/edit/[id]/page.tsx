
"use client";

import { useAdmin } from "@/context/admin-context";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { useEffect, useState } from "react";
import { ProductForm } from "@/components/bobbyplast/ProductForm";
import { doc, getDoc } from "firebase/firestore";
import { firestore } from "@/lib/firebase/client";
import { Skeleton } from "@/components/ui/skeleton";
import type { Product } from "@/lib/types";
import { useParams } from "next/navigation";

export default function EditProductPage() {
    const { setPageTitle } = useAdmin();
    const { language } = useLanguage();
    const t = translations[language].adminProducts;
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const params = useParams();

    useEffect(() => {
        setPageTitle(t.dialog.editTitle);
    }, [language, setPageTitle, t.dialog.editTitle]);

    useEffect(() => {
        const fetchProduct = async () => {
            const productId = params.id as string;
            if (!productId) {
                setLoading(false);
                return;
            }
            try {
                const docRef = doc(firestore, "products", productId);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setProduct({ id: docSnap.id, ...docSnap.data() } as Product);
                } else {
                    console.error("No such product!");
                }
            } catch (error) {
                console.error("Failed to fetch product:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [params]);

    if (loading) {
        return (
            <div className="p-4 sm:p-6 md:p-8 max-w-lg mx-auto space-y-6">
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
            <div className="max-w-lg mx-auto">
                <ProductForm product={product} />
            </div>
        </div>
    );
}
