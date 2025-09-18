
"use client";

import { useState, useEffect, useCallback, ChangeEvent, useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MoreHorizontal, PlusCircle, Trash, Edit, X, Check, ChevronsUpDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TechIcon } from "@/components/bobbyplast/TechIcon";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs, doc, deleteDoc, setDoc, addDoc, updateDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdmin } from "@/context/admin-context";
import { translateText } from "@/ai/flows/translate-text";
import type { Project, Technology } from "@/lib/types";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { cn } from "@/lib/utils";

export default function ProjectsPage() {
  const { language } = useLanguage();
  const t = translations[language].adminProjects;
  const techT = translations[language].technologies;
  const [projects, setProjects] = useState<Project[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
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
        toast({ variant: 'destructive', title: 'Error fetching projects', description: error.message });
    } finally {
        setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);


  const handleDelete = async (id: string) => {
    try {
        await deleteDoc(doc(firestore, "projects", id));
        toast({ title: 'Project deleted successfully' });
        fetchProjects();
    } catch (error: any) {
      toast({ variant: 'destructive', title: 'Error deleting project', description: error.message });
    }
  };
  
  const handleSave = () => {
    toast({ title: t.toasts.saveSuccess });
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
        <Button onClick={() => openDialog()}>
          <PlusCircle className="mr-2 h-4 w-4" /> {t.add}
        </Button>
      </div>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t.table.titleBg}</TableHead>
                <TableHead>{t.table.technologies}</TableHead>
                <TableHead className="w-[50px]"></TableHead>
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

const ProjectDialog = ({ isOpen, setIsOpen, onSave, project }: { isOpen: boolean, setIsOpen: (open: boolean) => void, onSave: () => void, project: Project | null }) => {
    const { language } = useLanguage();
    const t = translations[language].adminProjects.dialog;
    const techT = translations[language].technologies;
    const { toast } = useToast();
    const [isSaving, setIsSaving] = useState(false);

    const [titleBG, setTitleBG] = useState("");
    const [descriptionBG, setDescriptionBG] = useState("");
    
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const mainImageInputRef = useRef<HTMLInputElement>(null);
    
    const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
    const [galleryPreviews, setGalleryPreviews] = useState<string[]>([]);
    const galleryInputRef = useRef<HTMLInputElement>(null);

    const [existingGallery, setExistingGallery] = useState<string[]>([]);
    const [hint, setHint] = useState("");
    const [selectedTechnologies, setSelectedTechnologies] = useState<string[]>([]);

    const allTechnologies = Object.entries(techT).map(([key, value]) => ({ value: key, label: value }));
    
    useEffect(() => {
        if(project) {
            setTitleBG(project.title_bg);
            setDescriptionBG(project.description_bg);
            setExistingGallery(project.gallery || []);
            setHint(project.image_hint || "");
            setSelectedTechnologies(project.technologies || []);
        } else {
            setTitleBG("");
            setDescriptionBG("");
            setExistingGallery([]);
            setHint("");
            setSelectedTechnologies([]);
        }
        // Reset file inputs and previews
        setImageFile(null);
        setImagePreview(null);
        if (mainImageInputRef.current) mainImageInputRef.current.value = "";
        
        setGalleryFiles([]);
        setGalleryPreviews([]);
        if (galleryInputRef.current) galleryInputRef.current.value = "";

    }, [project, isOpen]);

    // Clean up object URLs
    useEffect(() => {
      return () => {
          if (imagePreview) URL.revokeObjectURL(imagePreview);
          galleryPreviews.forEach(url => URL.revokeObjectURL(url));
      }
    }, [imagePreview, galleryPreviews]);


    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (imagePreview) URL.revokeObjectURL(imagePreview);
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    }

    const removeImagePreview = () => {
        if (imagePreview) URL.revokeObjectURL(imagePreview);
        setImagePreview(null);
        setImageFile(null);
        if (mainImageInputRef.current) {
            mainImageInputRef.current.value = "";
        }
    }

    const handleGalleryChange = (e: ChangeEvent<HTMLInputElement>) => {
        galleryPreviews.forEach(url => URL.revokeObjectURL(url));
        if (e.target.files) {
            const files = Array.from(e.target.files);
            setGalleryFiles(files);
            setGalleryPreviews(files.map(file => URL.createObjectURL(file)));
        }
    }
    
    const handleRemoveExistingImage = (url: string) => {
        setExistingGallery(prev => prev.filter(imgUrl => imgUrl !== url));
    }


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        
        try {
            const { translatedText: titleEN_raw } = await translateText({ text: titleBG, targetLang: 'EN' });
            const titleEN = titleEN_raw.replace('[EN] ', '');
            const { translatedText: descriptionEN_raw } = await translateText({ text: descriptionBG, targetLang: 'EN' });
            const descriptionEN = descriptionEN_raw.replace('[EN] ', '');

            let imageUrl = project?.image_url || '';
            if (imageFile) {
                const uploadFormData = new FormData();
                uploadFormData.append('image', imageFile);
                const response = await fetch('/api/upload', {
                    method: 'POST',
                    body: uploadFormData,
                });
                const result = await response.json();
                if (!response.ok) {
                    throw new Error(result.message || 'Image upload failed');
                }
                imageUrl = result.imageUrl;
            }

            const newGalleryUrls: string[] = [...existingGallery];
            if (galleryFiles.length > 0) {
                for (const file of galleryFiles) {
                    const uploadFormData = new FormData();
                    uploadFormData.append('image', file);
                    const response = await fetch('/api/upload', {
                        method: 'POST',
                        body: uploadFormData,
                    });
                    const result = await response.json();
                    if (!response.ok) {
                        throw new Error(result.message || `Failed to upload image ${file.name}`);
                    }
                    newGalleryUrls.push(result.imageUrl);
                }
            }

            const projectData = {
                title_en: titleEN,
                title_bg: titleBG,
                description_en: descriptionEN,
                description_bg: descriptionBG,
                image_url: imageUrl,
                gallery: newGalleryUrls,
                image_hint: hint,
                technologies: selectedTechnologies
            };

            if (project) {
                await setDoc(doc(firestore, "projects", project.id), projectData);
            } else {
                await addDoc(collection(firestore, "projects"), projectData);
            }
            
            onSave();
        } catch(error: any) {
            console.error("Error saving project", error);
            toast({ variant: 'destructive', title: t.toasts.saveError, description: error.message });
        } finally {
            setIsSaving(false);
        }
    }
    
    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent className="sm:max-w-[625px]">
                <DialogHeader>
                    <DialogTitle>{project ? t.editTitle : t.addTitle}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="grid gap-4 py-4 max-h-[80vh] overflow-y-auto pr-6">
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="title-bg" className="text-right">{t.labels.titleBg}</Label>
                        <Input id="title-bg" value={titleBG} onChange={e => setTitleBG(e.target.value)} className="col-span-3" required />
                    </div>
                    <div className="grid grid-cols-4 items-start gap-4">
                        <Label htmlFor="desc-bg" className="text-right pt-2">{t.labels.descBg}</Label>
                        <Textarea id="desc-bg" value={descriptionBG} onChange={e => setDescriptionBG(e.target.value)} className="col-span-3" required />
                    </div>
                     <div className="grid grid-cols-4 items-start gap-4">
                        <Label htmlFor="image" className="text-right pt-2">{t.labels.mainImage}</Label>
                         <div className="col-span-3">
                            <Input id="image" type="file" onChange={handleImageChange} accept="image/*" className="col-span-3" ref={mainImageInputRef} />
                            {imagePreview ? (
                                <div className="mt-2 relative w-20 h-20">
                                    <Image src={imagePreview} alt="New main preview" width={80} height={80} className="rounded-md object-cover"/>
                                    <Button type="button" variant="destructive" size="icon" className="absolute -top-2 -right-2 h-6 w-6 rounded-full" onClick={removeImagePreview}>
                                        <X className="h-4 w-4"/>
                                    </Button>
                                </div>
                           ) : project?.image_url && (
                               <div className="mt-2">
                                    <p className="text-sm text-muted-foreground mb-2">{t.labels.currentImage}</p>
                                    <Image src={project.image_url} alt="Current main" width={80} height={80} className="rounded-md object-cover"/>
                               </div>
                           )}
                        </div>
                    </div>
                     <div className="grid grid-cols-4 items-start gap-4">
                        <Label htmlFor="gallery" className="text-right pt-2">{t.labels.gallery}</Label>
                        <div className="col-span-3">
                            <Input id="gallery" type="file" onChange={handleGalleryChange} accept="image/*" multiple className="col-span-3" ref={galleryInputRef} />
                            {existingGallery.length > 0 && (
                                <div className="mt-2">
                                    <p className="text-sm text-muted-foreground mb-2">{t.labels.currentGallery}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {existingGallery.map(url => (
                                            <div key={url} className="relative w-20 h-20">
                                                <Image src={url} alt="Gallery image" width={80} height={80} className="rounded-md object-cover"/>
                                                <Button type="button" variant="destructive" size="icon" className="absolute -top-2 -right-2 h-6 w-6 rounded-full" onClick={() => handleRemoveExistingImage(url)}>
                                                    <X className="h-4 w-4"/>
                                                </Button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                             {galleryPreviews.length > 0 && (
                                <div className="mt-2">
                                    <p className="text-sm text-muted-foreground mb-2">{t.labels.newGallery}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {galleryPreviews.map((url, i) => (
                                            <div key={i} className="relative w-20 h-20">
                                                <Image src={url} alt={`Preview ${i}`} width={80} height={80} className="rounded-md object-cover"/>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="hint" className="text-right">{t.labels.hint}</Label>
                        <Input id="hint" value={hint} onChange={e => setHint(e.target.value)} placeholder={t.placeholders.hint} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-start gap-4">
                        <Label className="text-right pt-2">{t.labels.technologies}</Label>
                         <div className="col-span-3">
                             <MultiSelect technologies={allTechnologies} selected={selectedTechnologies} onChange={setSelectedTechnologies} />
                        </div>
                    </div>
                    <div className="flex justify-end pt-4 sticky bottom-0 bg-background/95 pb-2 -mb-2">
                        <Button type="submit" disabled={isSaving}>{isSaving ? t.saving : t.save}</Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}

const MultiSelect = ({ technologies, selected, onChange }: { technologies: {value: string, label: string}[], selected: string[], onChange: (selected: string[]) => void }) => {
    const [open, setOpen] = useState(false)
    const { language } = useLanguage();
    const t = translations[language].adminProjects.dialog;
    
    const handleSelect = (currentValue: string) => {
        const newSelected = selected.includes(currentValue)
          ? selected.filter((item) => item !== currentValue)
          : [...selected, currentValue];
        onChange(newSelected);
    }
    
    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className="w-full justify-between h-auto min-h-10"
                >
                    <div className="flex flex-wrap gap-1">
                        {selected.length > 0
                            ? selected.map(value => (
                                <Badge variant="secondary" key={value} onClick={(e) => { e.stopPropagation(); handleSelect(value); }}>
                                    {technologies.find(t => t.value === value)?.label}
                                    <X className="ml-1 h-3 w-3" />
                                </Badge>
                            ))
                            : t.placeholders.technologies
                        }
                    </div>
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
                <Command>
                    <CommandInput placeholder={t.placeholders.technologiesSearch} />
                    <CommandList>
                        <CommandEmpty>{t.noTechFound}</CommandEmpty>
                        <CommandGroup>
                            {technologies.map((tech) => (
                                <CommandItem
                                    key={tech.value}
                                    value={tech.value}
                                    onSelect={(currentValue) => {
                                        handleSelect(currentValue);
                                        setOpen(true);
                                    }}
                                >
                                    <Check
                                        className={cn(
                                            "mr-2 h-4 w-4",
                                            selected.includes(tech.value) ? "opacity-100" : "opacity-0"
                                        )}
                                    />
                                    {tech.label}
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    )
}

    