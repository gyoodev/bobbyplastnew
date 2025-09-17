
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
import { Badge } from "@/components/ui/badge";
import { TechIcon } from "@/components/bobbyplast/TechIcon";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { supabase } from "@/lib/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdmin } from "@/context/admin-context";

type Project = {
    id: string;
    title_en: string;
    title_bg: string;
    description_en: string;
    description_bg: string;
    image_id: string;
    gallery: string[];
    hint: string;
    technologies: { name: string }[];
};


export default function ProjectsPage() {
  const { language } = useLanguage();
  const t = translations[language].adminProjects;
  const techT = translations[language].technologies;
  const [projects, setProjects] = useState<Project[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { toast } = useToast();
  const { setPageTitle } = useAdmin();

  useEffect(() => {
    setPageTitle(t.title);
  }, [language, setPageTitle, t.title]);


  const fetchProjects = useCallback(async () => {
    setLoading(true);
    const { data: projectsData, error } = await supabase
      .from('projects')
      .select(`
        *,
        project_technologies (
            technologies ( name )
        )
      `)
      .order('title_en', { ascending: true });

    if (error) {
      toast({ variant: 'destructive', title: 'Error fetching projects', description: error.message });
      setLoading(false);
      return;
    }
    
    // Annoying data transformation because of the junction table
    const transformedData = projectsData.map(p => ({
        ...p,
        technologies: p.project_technologies.map((pt: any) => pt.technologies)
    }));

    setProjects(transformedData);
    setLoading(false);
  }, [toast]);

  useEffect(() => {
    const checkUser = async () => {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
            router.push("/admin/login");
        } else {
            fetchProjects();
        }
    };
    checkUser();
  }, [router, fetchProjects]);


  const handleDelete = async (id: string) => {
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (error) {
      toast({ variant: 'destructive', title: 'Error deleting project', description: error.message });
    } else {
      toast({ title: 'Project deleted successfully' });
      fetchProjects();
    }
  };
  
  const handleSave = async (projectData: any) => {
    // This is complex due to the many-to-many relationship
    // For simplicity, we'll handle this with a serverless function later or direct upsert
    // This is a placeholder for the logic
    console.log("Saving project data:", projectData);
    
    // For now just close the dialog and refetch
    fetchProjects();
    setIsDialogOpen(false);
    setCurrentProject(null);
  };


  const openDialog = (project?: Project) => {
    setCurrentProject(project || null);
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
                                <TableHead><Skeleton className="h-5 w-24" /></TableHead>
                                <TableHead><Skeleton className="h-5 w-24" /></TableHead>
                                <TableHead><Skeleton className="h-5 w-32" /></TableHead>
                                <TableHead className="w-[50px]"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[...Array(5)].map((_, i) => (
                                <TableRow key={i}>
                                    <TableCell><Skeleton className="h-5 w-40" /></TableCell>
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
                <TableHead>{t.table.technologies}</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects.map((project) => (
                <TableRow key={project.id}>
                  <TableCell className="font-medium">{project.title_en}</TableCell>
                  <TableCell>{project.title_bg}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-2">
                        {project.technologies.map(tech => (
                            <Badge key={tech.name} variant="secondary" className="flex items-center gap-1.5">
                                <TechIcon tech={tech.name} className="h-4 w-4" />
                                <span>{techT[tech.name as keyof typeof techT] || tech.name}</span>
                            </Badge>
                        ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => openDialog(project)}>
                          <Edit className="mr-2 h-4 w-4" /> {t.actions.edit}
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
        </CardContent>
      </Card>
      
      <ProjectDialog 
        isOpen={isDialogOpen}
        setIsOpen={setIsDialogOpen}
        onSave={handleSave}
        project={currentProject}
      />
    </div>
  );
}

const ProjectDialog = ({ isOpen, setIsOpen, onSave, project }: { isOpen: boolean, setIsOpen: (open: boolean) => void, onSave: (data: any) => void, project: Project | null }) => {
    const { language } = useLanguage();
    const t = translations[language].adminProjects.dialog;

    const [titleEN, setTitleEN] = useState("");
    const [titleBG, setTitleBG] = useState("");
    const [descriptionEN, setDescriptionEN] = useState("");
    const [descriptionBG, setDescriptionBG] = useState("");
    const [imageId, setImageId] = useState("");
    const [gallery, setGallery] = useState("");
    const [hint, setHint] = useState("");
    const [technologies, setTechnologies] = useState("");

    useEffect(() => {
        if(project) {
            setTitleEN(project.title_en);
            setTitleBG(project.title_bg);
            setDescriptionEN(project.description_en);
            setDescriptionBG(project.description_bg);
            setImageId(project.image_id);
            setGallery(project.gallery.join(", "));
            setHint(project.hint);
            setTechnologies(project.technologies.map(t => t.name).join(", "));
        } else {
            setTitleEN("");
            setTitleBG("");
            setDescriptionEN("");
            setDescriptionBG("");
            setImageId("");
            setGallery("");
            setHint("");
            setTechnologies("");
        }
    }, [project, isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        const projectData = {
            title_en: titleEN,
            title_bg: titleBG,
            description_en: descriptionEN,
            description_bg: descriptionBG,
            image_id: imageId,
            gallery: gallery.split(",").map(id => id.trim()).filter(Boolean),
            hint,
        };

        const techList = technologies.split(",").map(t => t.trim()).filter(Boolean);

        // This is a simplified save logic. A real implementation might use a Supabase function
        // to handle the transaction of upserting technologies and linking them.
        let savedProject;
        if (project) {
            const { data, error } = await supabase.from('projects').update(projectData).eq('id', project.id).select().single();
            if (error) { console.error("Error updating project", error); return; }
            savedProject = data;
        } else {
             const { data, error } = await supabase.from('projects').insert(projectData).select().single();
             if (error) { console.error("Error creating project", error); return; }
             savedProject = data;
        }

        // We're not handling the technology linking here for simplicity's sake.
        // That would require more complex logic to check for existing technologies,
        // create new ones, and manage the junction table.

        onSave(savedProject);
        setIsOpen(false);
    }
    
    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent className="sm:max-w-[525px]">
                <DialogHeader>
                <DialogTitle>{project ? t.editTitle : t.addTitle}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="grid gap-4 py-4 max-h-[70vh] overflow-y-auto pr-6">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="title-en" className="text-right">{t.labels.titleEn}</Label>
                        <Input id="title-en" value={titleEN} onChange={e => setTitleEN(e.target.value)} className="col-span-3" required />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="title-bg" className="text-right">{t.labels.titleBg}</Label>
                        <Input id="title-bg" value={titleBG} onChange={e => setTitleBG(e.target.value)} className="col-span-3" required />
                    </div>
                    <div className="grid grid-cols-4 items-start gap-4">
                        <Label htmlFor="desc-en" className="text-right pt-2">{t.labels.descEn}</Label>
                        <Textarea id="desc-en" value={descriptionEN} onChange={e => setDescriptionEN(e.target.value)} className="col-span-3" required />
                    </div>
                    <div className="grid grid-cols-4 items-start gap-4">
                        <Label htmlFor="desc-bg" className="text-right pt-2">{t.labels.descBg}</Label>
                        <Textarea id="desc-bg" value={descriptionBG} onChange={e => setDescriptionBG(e.target.value)} className="col-span-3" required />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="image-id" className="text-right">{t.labels.mainImage}</Label>
                        <Input id="image-id" value={imageId} onChange={e => setImageId(e.target.value)} placeholder={t.placeholders.mainImage} className="col-span-3" required />
                    </div>
                     <div className="grid grid-cols-4 items-start gap-4">
                        <Label htmlFor="gallery" className="text-right pt-2">{t.labels.gallery}</Label>
                        <Textarea id="gallery" value={gallery} onChange={e => setGallery(e.target.value)} placeholder={t.placeholders.gallery} className="col-span-3" required />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="hint" className="text-right">{t.labels.hint}</Label>
                        <Input id="hint" value={hint} onChange={e => setHint(e.target.value)} placeholder={t.placeholders.hint} className="col-span-3" required />
                    </div>
                    <div className="grid grid-cols-4 items-start gap-4">
                        <Label htmlFor="technologies" className="text-right pt-2">{t.labels.technologies}</Label>
                        <Textarea id="technologies" value={technologies} onChange={e => setTechnologies(e.target.value)} placeholder={t.placeholders.technologies} className="col-span-3" required />
                    </div>
                    <div className="flex justify-end pt-4 sticky bottom-0 bg-background/95 pb-2 -mb-2">
                        <Button type="submit">{t.save}</Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}
