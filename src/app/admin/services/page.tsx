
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
import { Textarea } from "@/components/ui/textarea";
import { MoreHorizontal, PlusCircle, Trash, Edit } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { supabase } from "@/lib/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import type { Service } from "@/lib/types";
import { useAdmin } from "@/context/admin-context";

export default function ServicesPage() {
  const { language } = useLanguage();
  const t = translations[language].adminServices;
  const [services, setServices] = useState<Service[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentService, setCurrentService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { toast } = useToast();
  const { setPageTitle } = useAdmin();

  useEffect(() => {
    setPageTitle(t.title);
  }, [language, setPageTitle, t.title]);

  const fetchServices = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('title_en', { ascending: true });

    if (error) {
      toast({ variant: 'destructive', title: t.toasts.fetchError, description: error.message });
      setLoading(false);
      return;
    }
    
    setServices(data as Service[]);
    setLoading(false);
  }, [toast, t]);

  useEffect(() => {
    const checkUser = async () => {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
            router.push("/admin/login");
        } else {
            fetchServices();
        }
    };
    checkUser();
  }, [router, fetchServices]);


  const handleDelete = async (id: string) => {
    const { error } = await supabase.from('services').delete().eq('id', id);
    if (error) {
      toast({ variant: 'destructive', title: t.toasts.deleteError, description: error.message });
    } else {
      toast({ title: t.toasts.deleteSuccess });
      fetchServices();
    }
  };
  
  const handleSave = async (serviceData: Omit<Service, 'id'>, id?: string) => {
    const { error } = id
      ? await supabase.from('services').update(serviceData).eq('id', id)
      : await supabase.from('services').insert(serviceData);

    if (error) {
      toast({ variant: 'destructive', title: t.toasts.saveError, description: error.message });
    } else {
      toast({ title: t.toasts.saveSuccess });
      fetchServices();
      setIsDialogOpen(false);
      setCurrentService(null);
    }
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
                                <TableHead><Skeleton className="h-5 w-1/2" /></TableHead>
                                <TableHead><Skeleton className="h-5 w-1/2" /></TableHead>
                                <TableHead className="w-[50px]"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[...Array(3)].map((_, i) => (
                                <TableRow key={i}>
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
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {services.map((service) => (
                <TableRow key={service.id}>
                  <TableCell className="font-medium">{service.title_en}</TableCell>
                  <TableCell>{service.title_bg}</TableCell>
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

const ServiceDialog = ({ isOpen, setIsOpen, onSave, service }: { isOpen: boolean, setIsOpen: (open: boolean) => void, onSave: (data: any, id?:string) => void, service: Service | null }) => {
    const { language } = useLanguage();
    const t = translations[language].adminServices.dialog;

    const [formData, setFormData] = useState({
        title_en: "", title_bg: "", subtitle_en: "", subtitle_bg: "", image_id: "", image_hint: ""
    });

    useEffect(() => {
        if(service) {
            setFormData({
                title_en: service.title_en,
                title_bg: service.title_bg,
                subtitle_en: service.subtitle_en || "",
                subtitle_bg: service.subtitle_bg || "",
                image_id: service.image_id || "",
                image_hint: service.image_hint || "",
            });
        } else {
            setFormData({
                title_en: "", title_bg: "", subtitle_en: "", subtitle_bg: "", image_id: "", image_hint: ""
            });
        }
    }, [service, isOpen]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({...prev, [id]: value }));
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData, service?.id);
    }
    
    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent className="sm:max-w-[525px]">
                <DialogHeader>
                <DialogTitle>{service ? t.editTitle : t.addTitle}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="grid gap-4 py-4 max-h-[70vh] overflow-y-auto pr-6">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="title_en" className="text-right">{t.labels.titleEn}</Label>
                        <Input id="title_en" value={formData.title_en} onChange={handleChange} className="col-span-3" required />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="title_bg" className="text-right">{t.labels.titleBg}</Label>
                        <Input id="title_bg" value={formData.title_bg} onChange={handleChange} className="col-span-3" required />
                    </div>
                    <div className="grid grid-cols-4 items-start gap-4">
                        <Label htmlFor="subtitle_en" className="text-right pt-2">{t.labels.subtitleEn}</Label>
                        <Textarea id="subtitle_en" value={formData.subtitle_en} onChange={handleChange} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-start gap-4">
                        <Label htmlFor="subtitle_bg" className="text-right pt-2">{t.labels.subtitleBg}</Label>
                        <Textarea id="subtitle_bg" value={formData.subtitle_bg} onChange={handleChange} className="col-span-3" />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="image_id" className="text-right">{t.labels.imageId}</Label>
                        <Input id="image_id" value={formData.image_id} onChange={handleChange} placeholder={t.placeholders.imageId} className="col-span-3" />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="image_hint" className="text-right">{t.labels.hint}</Label>
                        <Input id="image_hint" value={formData.image_hint} onChange={handleChange} placeholder={t.placeholders.hint} className="col-span-3" />
                    </div>
                    <div className="flex justify-end pt-4 sticky bottom-0 bg-background/95 pb-2 -mb-2">
                        <Button type="submit">{t.save}</Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}
