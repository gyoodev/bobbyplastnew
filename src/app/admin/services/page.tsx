"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, PlusCircle, Trash2, Edit, FileText, Wrench, Search, ImageIcon } from "lucide-react";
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
  const [searchQuery, setSearchQuery] = useState("");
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
      servicesData.sort((a, b) => (a.title_bg || "").localeCompare(b.title_bg || ""));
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
    if (!window.confirm("Are you sure you want to delete this service?")) return;
    try {
      await deleteDoc(doc(firestore, "services", id));
      toast({ title: t.toasts.deleteSuccess });
      fetchServices();
    } catch (error: any) {
      toast({ variant: 'destructive', title: t.toasts.deleteError, description: error.message });
    }
  };

  const filteredServices = useMemo(() => {
    if (!searchQuery.trim()) return services;
    const query = searchQuery.toLowerCase();
    return services.filter(service =>
      (service.title_bg && service.title_bg.toLowerCase().includes(query)) ||
      (service.title_en && service.title_en.toLowerCase().includes(query)) ||
      (service.slug && service.slug.toLowerCase().includes(query))
    );
  }, [services, searchQuery]);

  if (loading) {
    return (
      <div className="p-4 sm:p-6 md:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-2">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-64" />
          </div>
          <Skeleton className="h-10 w-36" />
        </div>
        <Card className="rounded-2xl border border-border/70 overflow-hidden">
          <CardContent className="p-0">
            <div className="p-4 border-b">
              <Skeleton className="h-10 w-full sm:w-72" />
            </div>
            <div className="p-4 space-y-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex items-center gap-4">
                  <Skeleton className="h-12 w-12 rounded-lg" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-3 w-1/4" />
                  </div>
                  <Skeleton className="h-8 w-8 rounded-md" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20 shadow-xs">
            <Wrench className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl font-bold tracking-tight text-foreground">{t.title}</h1>
              <Badge variant="secondary" className="font-semibold text-xs px-2.5 py-0.5 rounded-full">
                {services.length}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mt-0.5">
              {language === 'BG' ? 'Управление на предлаганите монтажни и производствени услуги' : 'Manage your installation, manufacturing and consulting services'}
            </p>
          </div>
        </div>

        <Button asChild className="rounded-xl shadow-sm hover:shadow transition-all">
          <Link href="/admin/services/new">
            <PlusCircle className="mr-2 h-4 w-4" /> {t.add}
          </Link>
        </Button>
      </div>

      {/* Main Table Card */}
      <Card className="rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xs shadow-xs overflow-hidden">
        {/* Search Toolbar */}
        <div className="p-4 border-b border-border/60 bg-muted/20 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={language === 'BG' ? "Търсене на услуги..." : "Search services..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-background/80 rounded-xl border-border/60 focus-visible:ring-1"
            />
          </div>
          {searchQuery && (
            <p className="text-xs text-muted-foreground">
              {language === 'BG' ? `Намерени: ${filteredServices.length}` : `Matches: ${filteredServices.length}`}
            </p>
          )}
        </div>

        <CardContent className="p-0">
          {filteredServices.length === 0 ? (
            <div className="text-center py-16 px-4">
              <div className="mx-auto w-12 h-12 rounded-2xl bg-muted/80 flex items-center justify-center text-muted-foreground mb-3">
                <Wrench className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-base text-foreground mb-1">
                {searchQuery ? (language === 'BG' ? 'Няма намерени услуги' : 'No matching services') : t.noData}
              </h3>
              <p className="text-xs text-muted-foreground max-w-sm mx-auto mb-4">
                {searchQuery
                  ? (language === 'BG' ? 'Опитайте с друго търсене или изчистете филтъра.' : 'Try adjusting your search terms or clear the filter.')
                  : (language === 'BG' ? 'Добавете първата услуга, която фирмата предлага.' : 'Get started by creating your first service offering.')}
              </p>
              {!searchQuery && (
                <Button asChild size="sm" variant="outline" className="rounded-xl">
                  <Link href="/admin/services/new">
                    <PlusCircle className="mr-2 h-4 w-4" /> {t.add}
                  </Link>
                </Button>
              )}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40 hover:bg-muted/40 border-b border-border/60">
                  <TableHead className="w-[80px] text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80">
                    {language === 'BG' ? 'Снимка' : 'Preview'}
                  </TableHead>
                  <TableHead className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80">
                    {t.table.titleBg}
                  </TableHead>
                  <TableHead className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80 hidden sm:table-cell">
                    {language === 'BG' ? 'Страница' : 'Page'}
                  </TableHead>
                  <TableHead className="w-[100px] text-right text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80">
                    {t.table.actions}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredServices.map((service) => (
                  <TableRow key={service.id} className="hover:bg-muted/30 transition-colors border-b border-border/40">
                    <TableCell>
                      {service.image_url ? (
                        <div className="relative w-12 h-12 rounded-lg overflow-hidden ring-1 ring-border/50 bg-muted">
                          <Image
                            src={service.image_url}
                            alt={service.title_bg || "Service preview"}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center text-muted-foreground ring-1 ring-border/50">
                          <ImageIcon className="h-5 w-5" />
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="font-semibold text-foreground text-sm">{service.title_bg}</div>
                      <div className="flex items-center gap-2 mt-0.5">
                        {service.title_en && (
                          <span className="text-xs text-muted-foreground">{service.title_en}</span>
                        )}
                        {service.slug && (
                          <Badge variant="outline" className="text-[10px] py-0 px-1.5 font-mono text-muted-foreground">
                            /{service.slug}
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <Button asChild variant="outline" size="sm" className="h-7 text-xs rounded-lg gap-1.5">
                        <Link href={`/admin/services/edit-content/${service.id}`}>
                          <FileText className="h-3.5 w-3.5 text-muted-foreground" />
                          <span>{t.actions.editPage}</span>
                        </Link>
                      </Button>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0 rounded-lg hover:bg-muted">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-44 rounded-xl">
                          <DropdownMenuItem asChild className="cursor-pointer">
                            <Link href={`/admin/services/edit/${service.id}`}>
                              <Edit className="mr-2 h-4 w-4 text-muted-foreground" /> {t.actions.edit}
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild className="cursor-pointer">
                            <Link href={`/admin/services/edit-content/${service.id}`}>
                              <FileText className="mr-2 h-4 w-4 text-muted-foreground" /> {t.actions.editPage}
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDelete(service.id)}
                            className="text-destructive focus:text-destructive cursor-pointer"
                          >
                            <Trash2 className="mr-2 h-4 w-4" /> {t.actions.delete}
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
