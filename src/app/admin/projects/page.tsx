

"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MoreHorizontal, PlusCircle, Trash, Edit } from "lucide-react";
import { projects as initialProjects } from "@/lib/data/projects";
import type { Project } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { TechIcon } from "@/components/bobbyplast/TechIcon";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";

export default function ProjectsPage() {
  const { language } = useLanguage();
  const t = translations[language].adminProjects;
  const techT = translations[language].technologies;
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);

  const handleDelete = (id: string) => {
    setProjects(projects.filter((p) => p.id !== id));
  };

  const handleSave = (projectData: Project) => {
    if (currentProject) {
      setProjects(projects.map((p) => (p.id === projectData.id ? projectData : p)));
    } else {
      setProjects([...projects, { ...projectData, id: (projects.length + 1).toString() }]);
    }
    setIsDialogOpen(false);
    setCurrentProject(null);
  };

  const openDialog = (project?: Project) => {
    setCurrentProject(project || null);
    setIsDialogOpen(true);
  };

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">{t.title}</h1>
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
                  <TableCell className="font-medium">{project.title.EN}</TableCell>
                  <TableCell>{project.title.BG}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-2">
                        {project.technologies.map(tech => (
                            <Badge key={tech} variant="secondary" className="flex items-center gap-1.5">
                                <TechIcon tech={tech} className="h-4 w-4" />
                                <span>{techT[tech as keyof typeof techT] || tech}</span>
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

const ProjectDialog = ({ isOpen, setIsOpen, onSave, project }: { isOpen: boolean, setIsOpen: (open: boolean) => void, onSave: (data: Project) => void, project: Project | null }) => {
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
            setTitleEN(project.title.EN);
            setTitleBG(project.title.BG);
            setDescriptionEN(project.description.EN);
            setDescriptionBG(project.description.BG);
            setImageId(project.imageId);
            setGallery(project.gallery.join(", "));
            setHint(project.hint);
            setTechnologies(project.technologies.join(", "));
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

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({
            id: project ? project.id : Date.now().toString(),
            title: { EN: titleEN, BG: titleBG },
            description: { EN: descriptionEN, BG: descriptionBG },
            imageId,
            gallery: gallery.split(",").map(id => id.trim()).filter(Boolean),
            hint,
            technologies: technologies.split(",").map(t => t.trim()).filter(Boolean),
        });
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

    

    