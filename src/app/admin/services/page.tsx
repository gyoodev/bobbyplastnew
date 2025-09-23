
"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, PlusCircle, Trash, Edit, FileText } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs, doc, deleteDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import type { Service } from "@/lib/types";
import { useAdmin } from "@/context/admin-context";

export default function ServicesPage() {
  const { language } = useLanguage();
  const t = translations[language].adminServices;
  const [services, setServices] = useState<Service[]>([]);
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
    if(!window.confirm("Are you sure you want to delete this service?")) return;
    try {
        await deleteDoc(doc(firestore, "services", id));
        toast({ title: t.toasts.deleteSuccess });
        fetchServices();
    } catch (error: any) {
      toast({ variant: 'destructive', title: t.toasts.deleteError, description: error.message });
    }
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
        <Button asChild>
            <Link href="/admin/services/new">
                <PlusCircle className="mr-2 h-4 w-4" /> {t.add}
            </Link>
        </Button>
      </div>
      <Card>
        <CardContent className="p-0">
          {services.length === 0 ? (
                <div className="text-center p-8 text-muted-foreground">{t.noData}</div>
            ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t.table.titleBg}</TableHead>
                <TableHead className="w-[100px] text-right">{t.table.actions}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {services.map((service) => (
                <TableRow key={service.id}>
                  <TableCell className="font-medium">{service.title_bg}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/admin/services/edit/${service.id}`}>
                            <Edit className="mr-2 h-4 w-4" /> {t.actions.edit}
                          </Link>
                        </DropdownMenuItem>
                         <DropdownMenuItem asChild>
                           <Link href={`/admin/services/edit-content/${service.id}`}>
                                <FileText className="mr-2 h-4 w-4" /> {t.actions.editPage}
                           </Link>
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
            )}
        </CardContent>
      </Card>
    </div>
  );
}
