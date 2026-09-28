"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, Trash2, Eye, FileSpreadsheet, Search, Mail, Phone, Calendar, Globe, ExternalLink } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs, doc, deleteDoc, orderBy, query, Timestamp } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import type { OfferSubmission } from "@/lib/types";
import { useAdmin } from "@/context/admin-context";
import { format } from "date-fns";
import { enUS, bg } from 'date-fns/locale';

export default function OffersPage() {
  const { language } = useLanguage();
  const t = translations[language].adminOffers;
  const [submissions, setSubmissions] = useState<OfferSubmission[]>([]);
  const [services, setServices] = useState<Map<string, string>>(new Map());
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentSubmission, setCurrentSubmission] = useState<OfferSubmission | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();
  const { setPageTitle } = useAdmin();

  useEffect(() => {
    setPageTitle(t.title);
  }, [language, setPageTitle, t.title]);

  const fetchSubmissions = useCallback(async () => {
    setLoading(true);
    try {
      const servicesSnapshot = await getDocs(collection(firestore, "services"));
      const servicesMap = new Map(servicesSnapshot.docs.map(doc => [doc.id, doc.data().title_bg]));
      setServices(servicesMap);

      const q = query(collection(firestore, "offer_submissions"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const submissionsData = querySnapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          createdAt: (data.createdAt as Timestamp)?.toDate().toISOString() || new Date().toISOString(),
        } as OfferSubmission;
      });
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

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this offer request?")) return;
    try {
      await deleteDoc(doc(firestore, "offer_submissions", id));
      toast({ title: t.toasts.deleteSuccess });
      fetchSubmissions();
    } catch (error: any) {
      toast({ variant: 'destructive', title: t.toasts.deleteError, description: error.message });
    }
  };

  const openDialog = (submission: OfferSubmission) => {
    setCurrentSubmission(submission);
    setIsDialogOpen(true);
  };

  const filteredSubmissions = useMemo(() => {
    if (!searchQuery.trim()) return submissions;
    const query = searchQuery.toLowerCase();
    return submissions.filter(item => {
      const serviceName = (services.get(item.service) || item.service || "").toLowerCase();
      return (
        (item.name && item.name.toLowerCase().includes(query)) ||
        (item.email && item.email.toLowerCase().includes(query)) ||
        (item.phone && item.phone.toLowerCase().includes(query)) ||
        (item.message && item.message.toLowerCase().includes(query)) ||
        serviceName.includes(query)
      );
    });
  }, [submissions, searchQuery, services]);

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
                    <Skeleton className="h-3 w-1/3" />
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
          <div className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20 shadow-xs">
            <FileSpreadsheet className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl font-bold tracking-tight text-foreground">{t.title}</h1>
              <Badge variant="secondary" className="font-semibold text-xs px-2.5 py-0.5 rounded-full">
                {submissions.length}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mt-0.5">
              {language === 'BG' ? 'Заявки за оферти от онлайн формуляра на клиенти' : 'Quote inquiries and custom requests submitted by visitors'}
            </p>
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
              placeholder={language === 'BG' ? "Търсене по клиент, телефон, услуга..." : "Search by client, phone, service..."}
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
                <FileSpreadsheet className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-base text-foreground mb-1">
                {searchQuery ? (language === 'BG' ? 'Няма намерени оферти' : 'No matching offer requests') : t.noSubmissions}
              </h3>
              <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                {searchQuery
                  ? (language === 'BG' ? 'Опитайте с друг критерий за търсене.' : 'Try adjusting your search criteria.')
                  : (language === 'BG' ? 'Новите запитвания за цени ще се появяват тук.' : 'New price quote submissions from visitors will appear here.')}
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
                    {t.table.service}
                  </TableHead>
                  <TableHead className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80 hidden md:table-cell">
                    {language === 'BG' ? 'Контакти' : 'Contact'}
                  </TableHead>
                  <TableHead className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80 hidden lg:table-cell">
                    {t.table.date}
                  </TableHead>
                  <TableHead className="w-[100px] text-right text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80">
                    {language === 'BG' ? 'Действия' : 'Actions'}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSubmissions.map((submission) => (
                  <TableRow key={submission.id} className="hover:bg-muted/30 transition-colors border-b border-border/40">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm shrink-0 ring-1 ring-primary/20">
                          {submission.name ? submission.name.charAt(0).toUpperCase() : "C"}
                        </div>
                        <div>
                          <button
                            onClick={() => openDialog(submission)}
                            className="font-semibold text-foreground text-sm hover:text-primary transition-colors text-left"
                          >
                            {submission.name}
                          </button>
                          <div className="text-xs text-muted-foreground md:hidden mt-0.5">
                            {submission.phone || submission.email}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="font-normal text-xs py-0.5 px-2 bg-muted/60">
                        {services.get(submission.service) || submission.service}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <div className="space-y-1">
                        {submission.email && (
                          <a
                            href={`mailto:${submission.email}`}
                            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
                          >
                            <Mail className="h-3 w-3 shrink-0" />
                            <span className="truncate max-w-[180px]">{submission.email}</span>
                          </a>
                        )}
                        {submission.phone && (
                          <a
                            href={`tel:${submission.phone}`}
                            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
                          >
                            <Phone className="h-3 w-3 shrink-0" />
                            <span>{submission.phone}</span>
                          </a>
                        )}
                      </div>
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
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0 rounded-lg hover:bg-muted">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40 rounded-xl">
                          <DropdownMenuItem onClick={() => openDialog(submission)} className="cursor-pointer">
                            <Eye className="mr-2 h-4 w-4 text-muted-foreground" /> {t.actions.view}
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDelete(submission.id)}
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

      {/* Detail Dialog */}
      {currentSubmission && (
        <SubmissionDialog
          isOpen={isDialogOpen}
          setIsOpen={setIsDialogOpen}
          submission={currentSubmission}
          serviceName={services.get(currentSubmission.service) || currentSubmission.service}
        />
      )}
    </div>
  );
}

type SubmissionDialogProps = {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  submission: OfferSubmission;
  serviceName: string;
};

const SubmissionDialog = ({ isOpen, setIsOpen, submission, serviceName }: SubmissionDialogProps) => {
  const { language } = useLanguage();
  const t = translations[language].adminOffers.dialog;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[550px] rounded-2xl p-6">
        <DialogHeader className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-lg ring-1 ring-primary/20">
              {submission.name ? submission.name.charAt(0).toUpperCase() : "C"}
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
          {/* Quick contact buttons */}
          <div className="grid grid-cols-2 gap-2">
            {submission.phone && (
              <Button asChild variant="outline" size="sm" className="rounded-xl gap-2 justify-start h-9">
                <a href={`tel:${submission.phone}`}>
                  <Phone className="h-3.5 w-3.5 text-primary" />
                  <span className="text-xs truncate">{submission.phone}</span>
                </a>
              </Button>
            )}
            {submission.email && (
              <Button asChild variant="outline" size="sm" className="rounded-xl gap-2 justify-start h-9">
                <a href={`mailto:${submission.email}`}>
                  <Mail className="h-3.5 w-3.5 text-primary" />
                  <span className="text-xs truncate">{submission.email}</span>
                </a>
              </Button>
            )}
          </div>

          <div className="space-y-1.5">
            <h4 className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">{t.service}</h4>
            <div className="p-3 bg-muted/50 rounded-xl text-sm font-medium border border-border/60">
              {serviceName}
            </div>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">{t.message}</h4>
            <div className="p-3.5 bg-muted/50 rounded-xl text-sm whitespace-pre-wrap border border-border/60 leading-relaxed text-foreground">
              {submission.message || (
                <span className="text-muted-foreground italic">
                  {language === 'BG' ? 'Няма допълнително съобщение' : 'No message body provided'}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border/50">
            <span className="flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 text-muted-foreground" />
              {t.lang}: <strong className="text-foreground">{submission.language}</strong>
            </span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};