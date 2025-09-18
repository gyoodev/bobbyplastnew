
"use client";

import { useState, useEffect, useCallback, ChangeEvent, useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MoreHorizontal, PlusCircle, Trash, Edit, X } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs, doc, deleteDoc, setDoc, addDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import type { Product } from "@/lib/types";
import { useAdmin } from "@/context/admin-context";
import { translateText } from "@/ai/flows/translate-text";

export default function ProductsPage() {
  const { language } = useLanguage();
  const t = translations[language].adminProducts;
  const [products, setProducts] = useState<Product[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const { setPageTitle } = useAdmin();

  useEffect(() => {
    setPageTitle(t.title);
  }, [language, setPageTitle, t.title]);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
        const querySnapshot = await getDocs(collection(firestore, "products"));
        const productsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Product[];
        productsData.sort((a, b) => a.title_bg.localeCompare(b.title_bg));
        setProducts(productsData);
    } catch (error: any) {
        toast({ variant: 'destructive', title: t.toasts.fetchError, description: error.message });
    } finally {
        setLoading(false);
    }
  }, [toast, t]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleDelete = async (id: string) => {
    try {
        await deleteDoc(doc(firestore, "products", id));
        toast({ title: t.toasts.deleteSuccess });
        fetchProducts();
    } catch (error: any) {
        toast({ variant: 'destructive', title: t.toasts.deleteError, description: error.message });
    }
  };
  
  const handleSave = () => {
      toast({ title: t.toasts.saveSuccess });
      fetchProducts();
      setIsDialogOpen(false);
      setCurrentProduct(null);
  };

  const openDialog = (product?: Product) => {
    setCurrentProduct(product || null);
    setIsDialogOpen(true);
  };

  if (loading) {
    return (
        <div className="p-4 sm:p-6 md:p-8">
            <div className="flex items-center justify-end mb-6">
                <Skeleton className="h-10 w-36" />
            </div>
            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead><Skeleton className="h-5 w-1/3" /></TableHead>
                                <TableHead><Skeleton className="h-5 w-1/3" /></TableHead>
                                <TableHead><Skeleton className="h-5 w-1/4" /></TableHead>
                                <TableHead className="w-[50px]"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[...Array(5)].map((_, i) => (
                                <TableRow key={i}>
                                    <TableCell><Skeleton className="h-5 w-full" /></TableCell>
                                    <TableCell><Skeleton className="h-5 w-full" /></TableCell>
                                    <TableCell><Skeleton className="h-5 w-full" /></TableCell>
                                    <TableCell><Skeleton className="h-8 w-8 rounded-full" /></TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
  }

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <div className="flex items-center justify-end mb-6">
        <Button onClick={() => openDialog()}>
          <PlusCircle className="mr-2 h-4 w-4" /> {t.add}
        </Button>
      </div>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t.table.titleBg}</TableHead>
                <TableHead>{t.table.imageUrl}</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.title_bg}</TableCell>
                  <TableCell>
                    {product.image_url && <Image src={product.image_url} alt={product.title_bg} width={40} height={40} className="rounded-md object-cover" />}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => openDialog(product)}>
                          <Edit className="mr-2 h-4 w-4" /> {t.actions.edit}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDelete(product.id)} className="text-destructive">
                          <Trash className="mr-2 h-4 w-4" /> {t.actions.delete}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      <ProductDialog 
        isOpen={isDialogOpen}
        setIsOpen={setIsDialogOpen}
        onSave={handleSave}
        product={currentProduct}
      />
    </div>
  );
}

const ProductDialog = ({ isOpen, setIsOpen, onSave, product }: { isOpen: boolean, setIsOpen: (open: boolean) => void, onSave: () => void, product: Product | null }) => {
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
        if(product) {
            setTitleBG(product.title_bg);
            setHint(product.image_hint || "");
        } else {
            setTitleBG("");
            setHint("");
        }
        setImageFile(null);
        setImagePreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }, [product, isOpen]);
    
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
    }

    const removeImagePreview = () => {
        if (imagePreview) URL.revokeObjectURL(imagePreview);
        setImagePreview(null);
        setImageFile(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!titleBG) {
            toast({ variant: 'destructive', title: "Validation Error", description: "Title is required." });
            return;
        }
        setIsSaving(true);

        try {
            const { translatedText: titleEN } = await translateText({ text: titleBG, targetLang: 'EN' });
            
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
            
            const productData = {
                title_en: titleEN.replace('[EN] ', ''),
                title_bg: titleBG,
                image_url: imageUrl,
                image_hint: hint,
            };

            if (product) {
              await setDoc(doc(firestore, "products", product.id), productData);
            } else {
              await addDoc(collection(firestore, "products"), productData);
            }
            
            onSave();
        } catch (error: any) {
            toast({ variant: 'destructive', title: t.toasts.saveError, description: error.message });
        } finally {
            setIsSaving(false);
        }
    }
    
    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent className="sm:max-w-[525px]">
                <DialogHeader>
                <DialogTitle>{product ? t.editTitle : t.addTitle}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="grid gap-4 py-4">
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="title-bg" className="text-right">{t.labels.titleBg}</Label>
                        <Input id="title-bg" value={titleBG} onChange={e => setTitleBG(e.target.value)} className="col-span-3" required />
                    </div>
                     <div className="grid grid-cols-4 items-start gap-4">
                        <Label htmlFor="image" className="text-right pt-2">{t.labels.image}</Label>
                        <div className="col-span-3">
                          <Input id="image" type="file" onChange={handleImageChange} accept="image/*" className="col-span-3" ref={fileInputRef} />
                           {imagePreview ? (
                              <div className="mt-2 relative w-20 h-20">
                                <Image src={imagePreview} alt="New Preview" width={80} height={80} className="rounded-md object-cover"/>
                                <Button type="button" variant="destructive" size="icon" className="absolute -top-2 -right-2 h-6 w-6 rounded-full" onClick={removeImagePreview}>
                                    <X className="h-4 w-4"/>
                                </Button>
                              </div>
                           ) : product?.image_url && (
                              <div className="mt-2">
                                <p className="text-sm text-muted-foreground mb-2">{t.labels.currentImage}</p>
                                <Image src={product.image_url} alt="Current" width={80} height={80} className="rounded-md object-cover"/>
                              </div>
                           )}
                        </div>
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="hint" className="text-right">{t.labels.hint}</Label>
                        <Input id="hint" value={hint} onChange={e => setHint(e.target.value)} placeholder={t.placeholders.hint} className="col-span-3" />
                    </div>
                    <div className="flex justify-end pt-4">
                        <Button type="submit" disabled={isSaving}>{isSaving ? t.saving : t.save}</Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}

    