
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
import { Textarea } from "@/components/ui/textarea";
import { MoreHorizontal, PlusCircle, Trash, Edit, X } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs, doc, deleteDoc, setDoc, addDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import type { Service } from "@/lib/types";
import { useAdmin } from "@/context/admin-context";
import { translateText } from "@/ai/flows/translate-text";

export default function ServicesPage() {
  const { language } = useLanguage();
  const t = translations[language].adminServices;
  const [services, setServices] = useState<Service[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentService, setCurrentService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const { setPageTitle } = useAdmin();

  useEffect(() => {
    setPageTitle(t.title);
  }, [language, setPageTitle, t.title]);

  const fetchServices = useCallback(async () => {
    setLoading(true);
    try {
        const querySnapshot = await getDocs(collection(firestore, "services"));
        const servicesData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Service[];
        servicesData.sort((a,b) => a.title_bg.localeCompare(b.title_bg));
        setServices(servicesData);
    } catch (error: any) {
        toast({ variant: 'destructive', title: t.toasts.fetchError, description: error.message });
    } finally {
        setLoading(false);
    }
  }, [toast, t]);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);


  const handleDelete = async (id: string) => {
    try {
        await deleteDoc(doc(firestore, "services", id));
        toast({ title: t.toasts.deleteSuccess });
        fetchServices();
    } catch (error: any) {
      toast({ variant: 'destructive', title: t.toasts.deleteError, description: error.message });
    }
  };
  
  const handleSave = () => {
    toast({ title: t.toasts.saveSuccess });
    fetchServices();
    setIsDialogOpen(false);
    setCurrentService(null);
  };


  const openDialog = (service?: Service) => {
    setCurrentService(service || null);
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
                                <TableHead><Skeleton className="h-5 w-full" /></TableHead>
                                <TableHead className="w-[50px]"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[...Array(3)].map((_, i) => (
                                <TableRow key={i}>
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
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {services.map((service) => (
                <TableRow key={service.id}>
                  <TableCell className="font-medium">{service.title_bg}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => openDialog(service)}>
                          <Edit className="mr-2 h-4 w-4" /> {t.actions.edit}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDelete(service.id)} className="text-destructive">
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
      
      <ServiceDialog 
        isOpen={isDialogOpen}
        setIsOpen={setIsDialogOpen}
        onSave={handleSave}
        service={currentService}
      />
    </div>
  );
}

const ServiceDialog = ({ isOpen, setIsOpen, onSave, service }: { isOpen: boolean, setIsOpen: (open: boolean) => void, onSave: () => void, service: Service | null }) => {
    const { language } = useLanguage();
    const t = translations[language].adminServices.dialog;
    const { toast } = useToast();
    const [isSaving, setIsSaving] = useState(false);

    const [formData, setFormData] = useState({ title_bg: "", subtitle_bg: "", image_hint: "" });
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);


    useEffect(() => {
        if(service) {
            setFormData({
                title_bg: service.title_bg,
                subtitle_bg: service.subtitle_bg || "",
                image_hint: service.image_hint || "",
            });
        } else {
            setFormData({ title_bg: "", subtitle_bg: "", image_hint: "" });
        }
        setImageFile(null);
        setImagePreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }, [service, isOpen]);

    useEffect(() => {
        return () => {
          if (imagePreview) {
            URL.revokeObjectURL(imagePreview);
          }
        };
      }, [imagePreview]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({...prev, [id]: value }));
    }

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
        setIsSaving(true);
        try {
            const { translatedText: titleEN } = await translateText({ text: formData.title_bg, targetLang: 'EN' });
            const { translatedText: subtitleEN } = await translateText({ text: formData.subtitle_bg, targetLang: 'EN' });

            let imageUrl = service?.image_url || '';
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

            const dataToSave = {
                title_en: titleEN.replace('[EN] ', ''),
                title_bg: formData.title_bg,
                subtitle_en: subtitleEN.replace('[EN] ', ''),
                subtitle_bg: formData.subtitle_bg,
                image_url: imageUrl,
                image_hint: formData.image_hint,
            };

            if (service) {
                await setDoc(doc(firestore, "services", service.id), dataToSave);
            } else {
                await addDoc(collection(firestore, "services"), dataToSave);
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
                <DialogTitle>{service ? t.editTitle : t.addTitle}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="grid gap-4 py-4 max-h-[70vh] overflow-y-auto pr-6">
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="title_bg" className="text-right">{t.labels.titleBg}</Label>
                        <Input id="title_bg" value={formData.title_bg} onChange={handleChange} className="col-span-3" required />
                    </div>
                    <div className="grid grid-cols-4 items-start gap-4">
                        <Label htmlFor="subtitle_bg" className="text-right pt-2">{t.labels.subtitleBg}</Label>
                        <Textarea id="subtitle_bg" value={formData.subtitle_bg} onChange={handleChange} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-start gap-4">
                        <Label htmlFor="image" className="text-right pt-2">{t.labels.image}</Label>
                        <div className="col-span-3">
                          <Input id="image" type="file" onChange={handleImageChange} accept="image/*" className="col-span-3" ref={fileInputRef}/>
                           {imagePreview ? (
                               <div className="mt-2 relative w-20 h-20">
                                 <Image src={imagePreview} alt="New Preview" width={80} height={80} className="rounded-md object-cover"/>
                                 <Button type="button" variant="destructive" size="icon" className="absolute -top-2 -right-2 h-6 w-6 rounded-full" onClick={removeImagePreview}>
                                     <X className="h-4 w-4"/>
                                 </Button>
                               </div>
                           ) : service?.image_url && (
                               <div className="mt-2">
                                 <p className="text-sm text-muted-foreground mb-2">{t.labels.currentImage}</p>
                                 <Image src={service.image_url} alt="Current" width={80} height={80} className="rounded-md object-cover"/>
                               </div>
                           )}
                        </div>
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="image_hint" className="text-right">{t.labels.hint}</Label>
                        <Input id="image_hint" value={formData.image_hint} onChange={handleChange} placeholder={t.placeholders.hint} className="col-span-3" />
                    </div>
                    <div className="flex justify-end pt-4 sticky bottom-0 bg-background/95 pb-2 -mb-2">
                        <Button type="submit" disabled={isSaving}>{isSaving ? t.saving : t.save}</Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}

    