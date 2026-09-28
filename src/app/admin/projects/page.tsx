"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { MoreHorizontal, PlusCircle, Trash2, Edit, Building2, Search, ImageIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TechIcon } from "@/components/bobbyplast/TechIcon";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs, doc, deleteDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdmin } from "@/context/admin-context";
import type { Project } from "@/lib/types";

export default function ProjectsPage() {
  const { language } = useLanguage();
  const t = translations[language].adminProjects;
  const techT = translations[language].technologies;
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();
  const { setPageTitle } = useAdmin();

  useEffect(() => {
    setPageTitle(t.title);
  }, [language, setPageTitle, t.title]);

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(firestore, "projects"));
      const projectsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
      projectsData.sort((a, b) => (a.title_bg || "").localeCompare(b.title_bg || ""));
      setProjects(projectsData);
    } catch (error: any) {
      toast({ variant: 'destructive', title: t.toasts.fetchError, description: error.message });
    } finally {
      setLoading(false);
    }
  }, [toast, t.toasts.fetchError]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    try {
      await deleteDoc(doc(firestore, "projects", id));
      toast({ title: t.toasts.deleteSuccess });
      fetchProjects();
    } catch (error: any) {
      toast({ variant: 'destructive', title: t.toasts.deleteError, description: error.message });
    }
  };

  const filteredProjects = useMemo(() => {
    if (!searchQuery.trim()) return projects;
    const query = searchQuery.toLowerCase();
    return projects.filter(project =>
      (project.title_bg && project.title_bg.toLowerCase().includes(query)) ||
      (project.title_en && project.title_en.toLowerCase().includes(query)) ||
      project.technologies?.some(tech => tech.toLowerCase().includes(query))
    );
  }, [projects, searchQuery]);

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
              {[...Array(5)].map((_, i) => (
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
            <Building2 className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl font-bold tracking-tight text-foreground">{t.title}</h1>
              <Badge variant="secondary" className="font-semibold text-xs px-2.5 py-0.5 rounded-full">
                {projects.length}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mt-0.5">
              {language === 'BG' ? 'Управление на реализирани проекти и портфолио' : 'Manage your completed projects and portfolio showcase'}
            </p>
          </div>
        </div>

        <Button asChild className="rounded-xl shadow-sm hover:shadow transition-all">
          <Link href="/admin/projects/new">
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
              placeholder={language === 'BG' ? "Търсене на проекти..." : "Search projects..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-background/80 rounded-xl border-border/60 focus-visible:ring-1"
            />
          </div>
          {searchQuery && (
            <p className="text-xs text-muted-foreground">
              {language === 'BG' ? `Намерени: ${filteredProjects.length}` : `Matches: ${filteredProjects.length}`}
            </p>
          )}
        </div>

        <CardContent className="p-0">
          {filteredProjects.length === 0 ? (
            <div className="text-center py-16 px-4">
              <div className="mx-auto w-12 h-12 rounded-2xl bg-muted/80 flex items-center justify-center text-muted-foreground mb-3">
                <Building2 className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-base text-foreground mb-1">
                {searchQuery ? (language === 'BG' ? 'Няма намерени проекти' : 'No matching projects') : t.noData}
              </h3>
              <p className="text-xs text-muted-foreground max-w-sm mx-auto mb-4">
                {searchQuery
                  ? (language === 'BG' ? 'Опитайте с друго търсене или изчистете филтъра.' : 'Try adjusting your search terms or clear the filter.')
                  : (language === 'BG' ? 'Добавете вашия първи завършен проект за показване на сайта.' : 'Get started by creating your first showcase project.')}
              </p>
              {!searchQuery && (
                <Button asChild size="sm" variant="outline" className="rounded-xl">
                  <Link href="/admin/projects/new">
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
                  <TableHead className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80">
                    {t.table.technologies}
                  </TableHead>
                  <TableHead className="w-[100px] text-right text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80">
                    {t.table.actions}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProjects.map((project) => (
                  <TableRow key={project.id} className="hover:bg-muted/30 transition-colors border-b border-border/40">
                    <TableCell>
                      {project.image_url ? (
                        <div className="relative w-12 h-12 rounded-lg overflow-hidden ring-1 ring-border/50 bg-muted">
                          <Image
                            src={project.image_url}
                            alt={project.title_bg || "Project preview"}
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
                      <div className="font-semibold text-foreground text-sm">{project.title_bg}</div>
                      {project.title_en && (
                        <div className="text-xs text-muted-foreground mt-0.5">{project.title_en}</div>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies && project.technologies.length > 0 ? (
                          project.technologies.map((tech) => (
                            <Badge
                              key={tech}
                              variant="secondary"
                              className="text-[11px] font-medium flex items-center gap-1 py-0.5 px-2 bg-muted/60 hover:bg-muted"
                            >
                              <TechIcon tech={tech} className="h-3 w-3" />
                              <span>{techT[tech as keyof typeof techT] || tech}</span>
                            </Badge>
                          ))
                        ) : (
                          <span className="text-xs text-muted-foreground/60">—</span>
                        )}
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
                          <DropdownMenuItem asChild className="cursor-pointer">
                            <Link href={`/admin/projects/edit/${project.id}`}>
                              <Edit className="mr-2 h-4 w-4 text-muted-foreground" /> {t.actions.edit}
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDelete(project.id)}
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
