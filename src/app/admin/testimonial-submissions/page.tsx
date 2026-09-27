
"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { MoreHorizontal, Trash, Eye, Star, Check } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs, doc, deleteDoc, addDoc, orderBy, query, Timestamp } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import type { TestimonialSubmission } from "@/lib/types";
import { useAdmin } from "@/context/admin-context";
import { format } from "date-fns";
import { enUS, bg } from 'date-fns/locale';
import { translateText } from "@/ai/flows/translate-text";

export default function TestimonialSubmissionsPage() {
  const { language } = useLanguage();
  const t = translations[language].adminTestimonialSubmissions;
  const [submissions, setSubmissions] = useState<TestimonialSubmission[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentSubmission, setCurrentSubmission] = useState<TestimonialSubmission | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const { setPageTitle } = useAdmin();

  useEffect(() => {
    setPageTitle(t.title);
  }, [language, setPageTitle, t.title]);

  const fetchSubmissions = useCallback(async () => {
    setLoading(true);
    try {
        let querySnapshot;
        try {
            const q = query(collection(firestore, "testimonial_submissions"), orderBy("createdAt", "desc"));
            querySnapshot = await getDocs(q);
        } catch {
            querySnapshot = await getDocs(collection(firestore, "testimonial_submissions"));
        }

        if (querySnapshot.empty) {
            const fallbackSnapshot = await getDocs(collection(firestore, "testimonial_submissions"));
            if (!fallbackSnapshot.empty) {
                querySnapshot = fallbackSnapshot;
            }
        }

        const submissionsData = querySnapshot.docs.map(doc => {
            const data = doc.data();
            let dateStr = new Date().toISOString();
            if (data.createdAt?.toDate) {
                dateStr = data.createdAt.toDate().toISOString();
            } else if (typeof data.createdAt === 'string') {
                dateStr = data.createdAt;
            }
            return {
                id: doc.id,
                ...data,
                createdAt: dateStr,
            } as TestimonialSubmission;
        });
        submissionsData.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setSubmissions(submissionsData);
    } catch (error: any) {
        toast({ variant: 'destructive', title: t.toasts.fetchError, description: error.message });
    } finally {
        setLoading(false);
    }
  }, [toast, t]);

  useEffect(() => {
    fetchSubmissions();
  }, [fetchSubmissions]);

  const handleApprove = async (submission: TestimonialSubmission) => {
    if(!window.confirm(t.approveConfirm)) return;
    try {
        // 1. Translate the quote to English
        const { translatedText: quoteEN_raw } = await translateText({ text: submission.message, targetLang: 'EN' });
        const quoteEN = quoteEN_raw.replace('[EN] ', '');

        // 2. Create a new testimonial in the 'testimonials' collection
        await addDoc(collection(firestore, "testimonials"), {
            name: submission.name,
            company: "", // Or you can add a company field to submission form
            quote_bg: submission.message,
            quote_en: quoteEN,
            rating: submission.rating, // Pass rating
            createdAt: serverTimestamp(),
        });
        
        // 3. Delete the submission from 'testimonial_submissions'
        await deleteDoc(doc(firestore, "testimonial_submissions", submission.id));

        toast({ title: t.toasts.approveSuccess });
        fetchSubmissions(); // Refresh the list
    } catch (error: any) {
        toast({ variant: 'destructive', title: t.toasts.approveError, description: error.message });
    }
  };

  const handleDelete = async (id: string) => {
    if(!window.confirm(t.deleteConfirm)) return;
    try {
        await deleteDoc(doc(firestore, "testimonial_submissions", id));
        toast({ title: t.toasts.deleteSuccess });
        fetchSubmissions();
    } catch (error: any) {
        toast({ variant: 'destructive', title: t.toasts.deleteError, description: error.message });
    }
  };

  const openDialog = (submission: TestimonialSubmission) => {
    setCurrentSubmission(submission);
    setIsDialogOpen(true);
  };

  if (loading) {
    return (
        <div className="p-4 sm:p-6 md:p-8">
            <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-1/2" />
                    <Skeleton className="h-4 w-3/4" />
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead><Skeleton className="h-5 w-32" /></TableHead>
                                <TableHead><Skeleton className="h-5 w-48" /></TableHead>
                                <TableHead><Skeleton className="h-5 w-24" /></TableHead>
                                <TableHead><Skeleton className="h-5 w-40" /></TableHead>
                                <TableHead className="w-[50px]"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[...Array(5)].map((_, i) => (
                                <TableRow key={i}>
                                    <TableCell><Skeleton className="h-5 w-full" /></TableCell>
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
      <Card>
        <CardHeader>
            <CardTitle>{t.title}</CardTitle>
            <CardDescription>{t.description}</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {submissions.length === 0 ? (
             <div className="text-center p-8 text-muted-foreground">{t.noSubmissions}</div>
          ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t.table.name}</TableHead>
                <TableHead>{t.table.email}</TableHead>
                <TableHead>{t.table.rating}</TableHead>
                <TableHead>{t.table.date}</TableHead>
                <TableHead className="text-right">{t.table.actions}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {submissions.map((submission) => (
                <TableRow key={submission.id}>
                  <TableCell className="font-medium">{submission.name}</TableCell>
                  <TableCell>{submission.email}</TableCell>
                   <TableCell>
                        <div className="flex items-center gap-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <Star key={i} className={`h-4 w-4 ${i < submission.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                            ))}
                        </div>
                   </TableCell>
                  <TableCell>{format(new Date(submission.createdAt), "PPP p", { locale: language === 'BG' ? bg : enUS })}</TableCell>
                  <TableCell className="text-right space-x-2">
                     <Button variant="ghost" size="icon" onClick={() => openDialog(submission)}>
                        <Eye className="h-4 w-4" />
                     </Button>
                      <Button variant="ghost" size="icon" className="text-green-600 hover:text-green-700" onClick={() => handleApprove(submission)}>
                        <Check className="h-4 w-4" />
                     </Button>
                      <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive/80" onClick={() => handleDelete(submission.id)}>
                        <Trash className="h-4 w-4" />
                     </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          )}
        </CardContent>
      </Card>
      
      {currentSubmission && (
        <SubmissionDialog 
          isOpen={isDialogOpen}
          setIsOpen={setIsDialogOpen}
          submission={currentSubmission}
        />
      )}
    </div>
  );
}

type SubmissionDialogProps = {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    submission: TestimonialSubmission;
}

const SubmissionDialog = ({ isOpen, setIsOpen, submission }: SubmissionDialogProps) => {
    const { language } = useLanguage();
    const t = translations[language].adminTestimonialSubmissions.dialog;
    
    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent className="sm:max-w-[525px]">
                <DialogHeader>
                    <DialogTitle>{t.title}</DialogTitle>
                    <DialogDescription>
                        {t.from} <span className="font-semibold">{submission.name}</span> ({submission.email}) {t.at} {format(new Date(submission.createdAt), "PPP p", { locale: language === 'BG' ? bg : enUS })}
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4 space-y-4">
                     <div>
                        <h4 className="font-semibold text-sm mb-1">{t.rating}</h4>
                        <div className="flex items-center gap-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <Star key={i} className={`h-5 w-5 ${i < submission.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                            ))}
                        </div>
                    </div>
                    <div>
                        <h4 className="font-semibold text-sm mb-1">{t.message}</h4>
                        <p className="p-4 bg-muted rounded-md text-sm whitespace-pre-wrap">{submission.message}</p>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}

    