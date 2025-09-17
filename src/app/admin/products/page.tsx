
"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MoreHorizontal, PlusCircle, Trash, Edit } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { supabase } from "@/lib/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import type { Product } from "@/lib/types";
import { useAdmin } from "@/context/admin-context";

export default function ProductsPage() {
  const { language } = useLanguage();
  const t = translations[language].adminProducts;
  const [products, setProducts] = useState<Product[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { toast } = useToast();
  const { setPageTitle } = useAdmin();

  useEffect(() => {
    setPageTitle(t.title);
  }, [language, setPageTitle, t.title]);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('title_en', { ascending: true });

    if (error) {
      toast({ variant: 'destructive', title: t.toasts.fetchError, description: error.message });
      setLoading(false);
      return;
    }
    
    setProducts(data as Product[]);
    setLoading(false);
  }, [toast, t]);

  useEffect(() => {
    const checkUser = async () => {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
            router.push("/admin/login");
        } else {
            fetchProducts();
        }
    };
    checkUser();
  }, [router, fetchProducts]);

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) {
      toast({ variant: 'destructive', title: t.toasts.deleteError, description: error.message });
    } else {
      toast({ title: t.toasts.deleteSuccess });
      fetchProducts();
    }
  };
  
  const handleSave = async (productData: Omit<Product, 'id'>, id?: string) => {
    const { error } = id
      ? await supabase.from('products').update(productData).eq('id', id).select().single()
      : await supabase.from('products').insert(productData).select().single();

    if (error) {
      toast({ variant: 'destructive', title: t.toasts.saveError, description: error.message });
    } else {
      toast({ title: t.toasts.saveSuccess });
      fetchProducts();
      setIsDialogOpen(false);
      setCurrentProduct(null);
    }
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
                <TableHead>{t.table.titleEn}</TableHead>
                <TableHead>{t.table.titleBg}</TableHead>
                <TableHead>{t.table.imageId}</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.title_en}</TableCell>
                  <TableCell>{product.title_bg}</TableCell>
                  <TableCell>{product.image_id}</TableCell>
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

const ProductDialog = ({ isOpen, setIsOpen, onSave, product }: { isOpen: boolean, setIsOpen: (open: boolean) => void, onSave: (data: Omit<Product, 'id'>, id?:string) => void, product: Product | null }) => {
    const { language } = useLanguage();
    const t = translations[language].adminProducts.dialog;

    const [titleEN, setTitleEN] = useState("");
    const [titleBG, setTitleBG] = useState("");
    const [imageId, setImageId] = useState("");
    const [hint, setHint] = useState("");

    useEffect(() => {
        if(product) {
            setTitleEN(product.title_en);
            setTitleBG(product.title_bg);
            setImageId(product.image_id);
            setHint(product.image_hint || "");
        } else {
            setTitleEN("");
            setTitleBG("");
            setImageId("");
            setHint("");
        }
    }, [product, isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        const productData = {
            title_en: titleEN,
            title_bg: titleBG,
            image_id: imageId,
            image_hint: hint,
        };

        onSave(productData, product?.id);
    }
    
    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent className="sm:max-w-[525px]">
                <DialogHeader>
                <DialogTitle>{product ? t.editTitle : t.addTitle}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="title-en" className="text-right">{t.labels.titleEn}</Label>
                        <Input id="title-en" value={titleEN} onChange={e => setTitleEN(e.target.value)} className="col-span-3" required />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="title-bg" className="text-right">{t.labels.titleBg}</Label>
                        <Input id="title-bg" value={titleBG} onChange={e => setTitleBG(e.target.value)} className="col-span-3" required />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="image-id" className="text-right">{t.labels.imageId}</Label>
                        <Input id="image-id" value={imageId} onChange={e => setImageId(e.target.value)} placeholder={t.placeholders.imageId} className="col-span-3" required />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="hint" className="text-right">{t.labels.hint}</Label>
                        <Input id="hint" value={hint} onChange={e => setHint(e.target.value)} placeholder={t.placeholders.hint} className="col-span-3" />
                    </div>
                    <div className="flex justify-end pt-4">
                        <Button type="submit">{t.save}</Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}
