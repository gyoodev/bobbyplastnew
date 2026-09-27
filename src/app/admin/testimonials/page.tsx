
"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, PlusCircle, Trash, Edit } from "lucide-react";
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
    if(!window.confirm("Are you sure you want to delete this testimonial?")) return;
    try {
        await deleteDoc(doc(firestore, "testimonials", id));
        toast({ title: t.toasts.deleteSuccess });
        fetchTestimonials();
    } catch (error: any) {
      toast({ variant: 'destructive', title: t.toasts.deleteError, description: error.message });
    }
  };

  if (loading) {
    return (
        <div className="p-4 sm:p-6 md:p-8">
            <div className="flex items-center justify-end mb-6">
                <Skeleton className="h-10 w-44" />
            </div>
            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead><Skeleton className="h-5 w-1/3" /></TableHead>
                                <TableHead><Skeleton className="h-5 w-1/3" /></TableHead>
                                <TableHead className="w-[100px]"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[...Array(4)].map((_, i) => (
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
        <Button asChild>
          <Link href="/admin/testimonials/new">
            <PlusCircle className="mr-2 h-4 w-4" /> {t.add}
          </Link>
        </Button>
      </div>
      <Card>
        <CardContent className="p-0">
           {testimonials.length === 0 ? (
                 <div className="text-center p-8 text-muted-foreground">{t.noData}</div>
            ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t.table.name}</TableHead>
                <TableHead>{t.table.company}</TableHead>
                <TableHead className="w-[100px] text-right">{t.table.actions}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {testimonials.map((testimonial) => (
                <TableRow key={testimonial.id}>
                  <TableCell className="font-medium">{testimonial.name}</TableCell>
                  <TableCell>{testimonial.company}</TableCell>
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
                          <Link href={`/admin/testimonials/edit/${testimonial.id}`}>
                            <Edit className="mr-2 h-4 w-4" /> {t.actions.edit}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDelete(testimonial.id)} className="text-destructive">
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
