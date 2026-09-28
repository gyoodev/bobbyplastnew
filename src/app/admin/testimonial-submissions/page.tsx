"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Trash2, Eye, Star, Check, Award, Search, Mail, Calendar } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs, doc, deleteDoc, addDoc, orderBy, query, Timestamp, serverTimestamp } from "firebase/firestore";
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
  const [isApproving, setIsApproving] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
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
    if (!window.confirm(t.approveConfirm)) return;
    setIsApproving(true);
    try {
      let quoteEN = submission.message;
      try {
        const { translatedText: quoteEN_raw } = await translateText({ text: submission.message, targetLang: 'EN' });
        quoteEN = quoteEN_raw.replace('[EN] ', '');
      } catch {
        // Fallback to original text if translation fails
      }

      await addDoc(collection(firestore, "testimonials"), {
        name: submission.name,
        company: "",
        quote_bg: submission.message,
        quote_en: quoteEN,
        rating: submission.rating || 5,
        createdAt: serverTimestamp(),
      });

      await deleteDoc(doc(firestore, "testimonial_submissions", submission.id));

      toast({ title: t.toasts.approveSuccess });
      setIsDialogOpen(false);
      fetchSubmissions();
    } catch (error: any) {
      toast({ variant: 'destructive', title: t.toasts.approveError, description: error.message });
    } finally {
      setIsApproving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm(t.deleteConfirm)) return;
    try {
      await deleteDoc(doc(firestore, "testimonial_submissions", id));
      toast({ title: t.toasts.deleteSuccess });
      if (currentSubmission?.id === id) {
        setIsDialogOpen(false);
      }
      fetchSubmissions();
    } catch (error: any) {
      toast({ variant: 'destructive', title: t.toasts.deleteError, description: error.message });
    }
  };

  const openDialog = (submission: TestimonialSubmission) => {
    setCurrentSubmission(submission);
    setIsDialogOpen(true);
  };

  const filteredSubmissions = useMemo(() => {
    if (!searchQuery.trim()) return submissions;
    const query = searchQuery.toLowerCase();
    return submissions.filter(item =>
      (item.name && item.name.toLowerCase().includes(query)) ||
      (item.email && item.email.toLowerCase().includes(query)) ||
      (item.message && item.message.toLowerCase().includes(query))
    );
  }, [submissions, searchQuery]);

  if (loading) {
    return (
      <div className="p-4 sm:p-6 md:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-2">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-64" />
          </div>
        </div>
        <Card className="rounded-2xl border border-border/70 overflow-hidden">
          <CardContent className="p-0">
            <div className="p-4 border-b">
              <Skeleton className="h-10 w-full sm:w-72" />
            </div>
            <div className="p-4 space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center gap-4">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-4 w-1/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                  <Skeleton className="h-8 w-20 rounded-md" />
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
          <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20 shadow-xs">
            <Award className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl font-bold tracking-tight text-foreground">{t.title}</h1>
              <Badge variant="secondary" className="font-semibold text-xs px-2.5 py-0.5 rounded-full">
                {submissions.length}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mt-0.5">{t.description}</p>
          </div>
        </div>
      </div>

      {/* Main Table Card */}
      <Card className="rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xs shadow-xs overflow-hidden">
        {/* Search Toolbar */}
        <div className="p-4 border-b border-border/60 bg-muted/20 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={language === 'BG' ? "Търсене по автор, имейл или отзив..." : "Search by author, email or review..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-background/80 rounded-xl border-border/60 focus-visible:ring-1"
            />
          </div>
          {searchQuery && (
            <p className="text-xs text-muted-foreground">
              {language === 'BG' ? `Намерени: ${filteredSubmissions.length}` : `Matches: ${filteredSubmissions.length}`}
            </p>
          )}
        </div>

        <CardContent className="p-0">
          {filteredSubmissions.length === 0 ? (
            <div className="text-center py-16 px-4">
              <div className="mx-auto w-12 h-12 rounded-2xl bg-muted/80 flex items-center justify-center text-muted-foreground mb-3">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-base text-foreground mb-1">
                {searchQuery ? (language === 'BG' ? 'Няма намерени отзиви' : 'No matching submissions') : t.noSubmissions}
              </h3>
              <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                {searchQuery
                  ? (language === 'BG' ? 'Опитайте с друг критерий за търсене.' : 'Try adjusting your search criteria.')
                  : (language === 'BG' ? 'Когато клиенти изпратят отзив, той ще се появи тук за преглед и одобрение.' : 'Submitted client testimonials will appear here for review and approval.')}
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40 hover:bg-muted/40 border-b border-border/60">
                  <TableHead className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80">
                    {t.table.name}
                  </TableHead>
                  <TableHead className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80">
                    {t.table.rating}
                  </TableHead>
                  <TableHead className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80 hidden md:table-cell">
                    {language === 'BG' ? 'Отзив' : 'Review'}
                  </TableHead>
                  <TableHead className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80 hidden lg:table-cell">
                    {t.table.date}
                  </TableHead>
                  <TableHead className="text-right text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80 w-[140px]">
                    {t.table.actions}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSubmissions.map((submission) => (
                  <TableRow key={submission.id} className="hover:bg-muted/30 transition-colors border-b border-border/40">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm shrink-0 ring-1 ring-primary/20">
                          {submission.name ? submission.name.charAt(0).toUpperCase() : "U"}
                        </div>
                        <div>
                          <button
                            onClick={() => openDialog(submission)}
                            className="font-semibold text-foreground text-sm hover:text-primary transition-colors text-left"
                          >
                            {submission.name}
                          </button>
                          {submission.email && (
                            <div className="text-xs text-muted-foreground mt-0.5 truncate max-w-[180px]">
                              {submission.email}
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
                              i < (submission.rating || 5)
                                ? "text-amber-500 fill-amber-500"
                                : "text-muted/40"
                            }`}
                          />
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell max-w-xs md:max-w-sm">
                      <p className="text-xs text-muted-foreground line-clamp-1 italic">
                        &ldquo;{submission.message}&rdquo;
                      </p>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5 text-muted-foreground/70" />
                        <span>
                          {format(new Date(submission.createdAt), "PPP p", {
                            locale: language === 'BG' ? bg : enUS,
                          })}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-foreground rounded-lg"
                          onClick={() => openDialog(submission)}
                          title={t.actions?.view || "View"}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-500/10 rounded-lg"
                          onClick={() => handleApprove(submission)}
                          disabled={isApproving}
                          title="Approve & Publish"
                        >
                          <Check className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10 rounded-lg"
                          onClick={() => handleDelete(submission.id)}
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Detail Dialog */}
      {currentSubmission && (
        <SubmissionDialog
          isOpen={isDialogOpen}
          setIsOpen={setIsDialogOpen}
          submission={currentSubmission}
          onApprove={() => handleApprove(currentSubmission)}
          onDelete={() => handleDelete(currentSubmission.id)}
          isApproving={isApproving}
        />
      )}
    </div>
  );
}

type SubmissionDialogProps = {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  submission: TestimonialSubmission;
  onApprove: () => void;
  onDelete: () => void;
  isApproving: boolean;
};

const SubmissionDialog = ({
  isOpen,
  setIsOpen,
  submission,
  onApprove,
  onDelete,
  isApproving,
}: SubmissionDialogProps) => {
  const { language } = useLanguage();
  const t = translations[language].adminTestimonialSubmissions.dialog;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[550px] rounded-2xl p-6">
        <DialogHeader className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-lg ring-1 ring-primary/20">
              {submission.name ? submission.name.charAt(0).toUpperCase() : "U"}
            </div>
            <div>
              <DialogTitle className="text-lg font-bold">{submission.name}</DialogTitle>
              <DialogDescription className="text-xs">
                {format(new Date(submission.createdAt), "PPP p", { locale: language === 'BG' ? bg : enUS })}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="py-4 space-y-4">
          {submission.email && (
            <div>
              <Button asChild variant="outline" size="sm" className="rounded-xl gap-2 justify-start h-9 w-full sm:w-auto">
                <a href={`mailto:${submission.email}`}>
                  <Mail className="h-3.5 w-3.5 text-primary" />
                  <span className="text-xs">{submission.email}</span>
                </a>
              </Button>
            </div>
          )}

          <div className="space-y-1.5">
            <h4 className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">{t.rating}</h4>
            <div className="flex items-center gap-1 p-2.5 bg-muted/40 rounded-xl w-fit border border-border/50">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${
                    i < (submission.rating || 5)
                      ? "text-amber-500 fill-amber-500"
                      : "text-muted/40"
                  }`}
                />
              ))}
              <span className="text-xs font-bold text-foreground ml-2">
                {submission.rating || 5} / 5
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">{t.message}</h4>
            <div className="p-3.5 bg-muted/50 rounded-xl text-sm whitespace-pre-wrap border border-border/60 leading-relaxed text-foreground italic">
              &ldquo;{submission.message}&rdquo;
            </div>
          </div>
        </div>

        <DialogFooter className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-border/50">
          <Button
            type="button"
            variant="destructive"
            size="sm"
            onClick={onDelete}
            className="rounded-xl"
          >
            <Trash2 className="h-4 w-4 mr-1.5" />
            {language === 'BG' ? 'Изтрий' : 'Delete'}
          </Button>
          <div className="flex-1" />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setIsOpen(false)}
            className="rounded-xl"
          >
            {language === 'BG' ? 'Затвори' : 'Close'}
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={onApprove}
            disabled={isApproving}
            className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white gap-1.5 shadow-xs"
          >
            <Check className="h-4 w-4" />
            {isApproving
              ? (language === 'BG' ? 'Одобряване...' : 'Approving...')
              : (language === 'BG' ? 'Одобри и публикувай' : 'Approve & Publish')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};