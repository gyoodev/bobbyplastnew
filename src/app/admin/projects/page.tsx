
"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, PlusCircle, Trash, Edit, AlertCircle } from "lucide-react";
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
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function ProjectsPage() {
  const { language } = useLanguage();
  const t = translations[language].adminProjects;
  const techT = translations[language].technologies;
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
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
        projectsData.sort((a, b) => a.title_bg.localeCompare(b.title_bg));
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
    if(!window.confirm("Are you sure you want to delete this project?")) return;
    try {
        await deleteDoc(doc(firestore, "projects", id));
        toast({ title: t.toasts.deleteSuccess });
        fetchProjects();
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
                                <TableHead><Skeleton className="h-5 w-24" /></TableHead>
                                <TableHead><Skeleton className="h-5 w-32" /></TableHead>
                                <TableHead className="w-[50px]"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[...Array(5)].map((_, i) => (
                                <TableRow key={i}>
                                    <TableCell><Skeleton className="h-5 w-40" /></TableCell>
                                    <TableCell><Skeleton className="h-5 w-48" /></TableCell>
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
            <Link href="/admin/projects/new">
                <PlusCircle className="mr-2 h-4 w-4" /> {t.add}
            </Link>
        </Button>
      </div>
      <Card>
        <CardContent className="p-0">
          {projects.length === 0 ? (
                <Alert className="m-4">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                        {t.noData}
                    </AlertDescription>
                </Alert>
            ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t.table.titleBg}</TableHead>
                <TableHead>{t.table.technologies}</TableHead>
                <TableHead className="w-[100px] text-right">{t.table.actions}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects.map((project) => (
                <TableRow key={project.id}>
                  <TableCell className="font-medium">{project.title_bg}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-2">
                        {project.technologies?.map(tech => (
                            <Badge key={tech} variant="secondary" className="flex items-center gap-1.5">
                                <TechIcon tech={tech} className="h-4 w-4" />
                                <span>{techT[tech as keyof typeof techT] || tech}</span>
                            </Badge>
                        ))}
                    </div>
                  </TableCell>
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
                            <Link href={`/admin/projects/edit/${project.id}`}>
                                <Edit className="mr-2 h-4 w-4" /> {t.actions.edit}
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDelete(project.id)} className="text-destructive">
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
