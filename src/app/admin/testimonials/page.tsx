"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, PlusCircle, Trash2, Edit, MessageSquareQuote, Search, Star, Building } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs, doc, deleteDoc, orderBy, query } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import type { Testimonial } from "@/lib/types";
import { useAdmin } from "@/context/admin-context";

export default function TestimonialsPage() {
  const { language } = useLanguage();
  const t = translations[language].adminTestimonials;
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();
  const { setPageTitle } = useAdmin();

  useEffect(() => {
    setPageTitle(t.title);
  }, [language, setPageTitle, t.title]);

  const fetchTestimonials = useCallback(async () => {
    setLoading(true);
    try {
      let querySnapshot;
      try {
        const q = query(collection(firestore, "testimonials"), orderBy("createdAt", "desc"));
        querySnapshot = await getDocs(q);
      } catch {
        querySnapshot = await getDocs(collection(firestore, "testimonials"));
      }

      if (querySnapshot.empty) {
        const fallbackSnapshot = await getDocs(collection(firestore, "testimonials"));
        if (!fallbackSnapshot.empty) {
          querySnapshot = fallbackSnapshot;
        }
      }

      const testimonialsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Testimonial[];
      testimonialsData.sort((a, b) => {
        const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return timeB - timeA;
      });
      setTestimonials(testimonialsData);
    } catch (error: any) {
      toast({ variant: 'destructive', title: t.toasts.fetchError, description: error.message });
    } finally {
      setLoading(false);
    }
  }, [toast, t]);

  useEffect(() => {
    fetchTestimonials();
  }, [fetchTestimonials]);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this testimonial?")) return;
    try {
      await deleteDoc(doc(firestore, "testimonials", id));
      toast({ title: t.toasts.deleteSuccess });
      fetchTestimonials();
    } catch (error: any) {
      toast({ variant: 'destructive', title: t.toasts.deleteError, description: error.message });
    }
  };

  const filteredTestimonials = useMemo(() => {
    if (!searchQuery.trim()) return testimonials;
    const query = searchQuery.toLowerCase();
    return testimonials.filter(item =>
      (item.name && item.name.toLowerCase().includes(query)) ||
      (item.company && item.company.toLowerCase().includes(query)) ||
      (item.quote_bg && item.quote_bg.toLowerCase().includes(query)) ||
      (item.quote_en && item.quote_en.toLowerCase().includes(query))
    );
  }, [testimonials, searchQuery]);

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
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-3 w-1/2" />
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
            <MessageSquareQuote className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl font-bold tracking-tight text-foreground">{t.title}</h1>
              <Badge variant="secondary" className="font-semibold text-xs px-2.5 py-0.5 rounded-full">
                {testimonials.length}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mt-0.5">
              {language === 'BG' ? 'Управление на публикуваните клиентски отзиви и оценки' : 'Manage published client reviews, ratings and testimonials'}
            </p>
          </div>
        </div>

        <Button asChild className="rounded-xl shadow-sm hover:shadow transition-all">
          <Link href="/admin/testimonials/new">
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
              placeholder={language === 'BG' ? "Търсене на отзиви..." : "Search testimonials..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-background/80 rounded-xl border-border/60 focus-visible:ring-1"
            />
          </div>
          {searchQuery && (
            <p className="text-xs text-muted-foreground">
              {language === 'BG' ? `Намерени: ${filteredTestimonials.length}` : `Matches: ${filteredTestimonials.length}`}
            </p>
          )}
        </div>

        <CardContent className="p-0">
          {filteredTestimonials.length === 0 ? (
            <div className="text-center py-16 px-4">
              <div className="mx-auto w-12 h-12 rounded-2xl bg-muted/80 flex items-center justify-center text-muted-foreground mb-3">
                <MessageSquareQuote className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-base text-foreground mb-1">
                {searchQuery ? (language === 'BG' ? 'Няма намерени отзиви' : 'No matching reviews') : t.noData}
              </h3>
              <p className="text-xs text-muted-foreground max-w-sm mx-auto mb-4">
                {searchQuery
                  ? (language === 'BG' ? 'Опитайте с друго име или изчистете филтъра.' : 'Try adjusting your search terms or clear the filter.')
                  : (language === 'BG' ? 'Добавете вашия първи клиентски отзив.' : 'Get started by creating your first client review.')}
              </p>
              {!searchQuery && (
                <Button asChild size="sm" variant="outline" className="rounded-xl">
                  <Link href="/admin/testimonials/new">
                    <PlusCircle className="mr-2 h-4 w-4" /> {t.add}
                  </Link>
                </Button>
              )}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40 hover:bg-muted/40 border-b border-border/60">
                  <TableHead className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80">
                    {t.table.name}
                  </TableHead>
                  <TableHead className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80">
                    {language === 'BG' ? 'Оценка' : 'Rating'}
                  </TableHead>
                  <TableHead className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80 hidden md:table-cell">
                    {language === 'BG' ? 'Цитат' : 'Quote'}
                  </TableHead>
                  <TableHead className="w-[100px] text-right text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80">
                    {t.table.actions}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTestimonials.map((testimonial) => (
                  <TableRow key={testimonial.id} className="hover:bg-muted/30 transition-colors border-b border-border/40">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm shrink-0 ring-1 ring-primary/20">
                          {testimonial.name ? testimonial.name.charAt(0).toUpperCase() : "U"}
                        </div>
                        <div>
                          <div className="font-semibold text-foreground text-sm">{testimonial.name}</div>
                          {testimonial.company && (
                            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                              <Building className="h-3 w-3" />
                              <span>{testimonial.company}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3.5 w-3.5 ${
                              i < (testimonial.rating || 5)
                                ? "text-amber-500 fill-amber-500"
                                : "text-muted/40"
                            }`}
                          />
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell max-w-md">
                      <p className="text-xs text-muted-foreground italic line-clamp-2">
                        &ldquo;{testimonial.quote_bg || testimonial.quote_en}&rdquo;
                      </p>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0 rounded-lg hover:bg-muted">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40 rounded-xl">
                          <DropdownMenuItem asChild className="cursor-pointer">
                            <Link href={`/admin/testimonials/edit/${testimonial.id}`}>
                              <Edit className="mr-2 h-4 w-4 text-muted-foreground" /> {t.actions.edit}
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDelete(testimonial.id)}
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
