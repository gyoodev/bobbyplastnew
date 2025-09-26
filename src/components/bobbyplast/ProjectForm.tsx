
"use client";

import { useState, useEffect, useCallback, ChangeEvent, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { X, Check, ChevronsUpDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { firestore } from "@/lib/firebase/client";
import { doc, setDoc, addDoc, collection } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { translateText } from "@/ai/flows/translate-text";
import type { Project } from "@/lib/types";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { cn, slugify } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

type ProjectFormProps = {
  project?: Project | null;
};

export const ProjectForm = ({ project = null }: ProjectFormProps) => {
    const router = useRouter();
    const { language } = useLanguage();
    const t = translations[language].adminProjects;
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

    const allTechnologies = Object.entries(techT).map(([key, value]) => ({ value: key, label: value as string }));
    
    useEffect(() => {
        if(project) {
            setTitleBG(project.title_bg);
            setDescriptionBG(project.description_bg);
            setExistingGallery(project.gallery || []);
            setHint(project.image_hint || "");
            setSelectedTechnologies(project.technologies || []);
        }
    }, [project]);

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
        } else {
            setImageFile(null);
            setImagePreview(null);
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
        setGalleryFiles([]);
        setGalleryPreviews([]);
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
            const isNew = !project;
            const titleChanged = !isNew && project.title_bg !== titleBG;
            const descriptionChanged = !isNew && project.description_bg !== descriptionBG;

            let titleEN = project?.title_en || "";
            let descriptionEN = project?.description_en || "";
            let slug = project?.slug || "";

            if ((isNew || titleChanged) && titleBG) {
                const { translatedText } = await translateText({ text: titleBG, targetLang: 'EN-GB' });
                titleEN = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
                slug = slugify(titleEN);
            }
            
            if ((isNew || descriptionChanged) && descriptionBG) {
                const { translatedText } = await translateText({ text: descriptionBG, targetLang: 'EN-GB' });
                descriptionEN = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
            }
            
            if (!slug && titleEN) { 
                slug = slugify(titleEN);
            }
            if (!slug) {
                throw new Error("Could not generate a slug for the project. Ensure the title is not empty.");
            }
            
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
                slug: slug,
                image_url: imageUrl,
                gallery: newGalleryUrls,
                image_hint: hint,
                technologies: selectedTechnologies
            };

            if (project) {
                await setDoc(doc(firestore, "projects", project.id), projectData, { merge: true });
            } else {
                await addDoc(collection(firestore, "projects"), projectData);
            }
            
            toast({ title: t.toasts.saveSuccess });
            router.push("/admin/projects");
            router.refresh();
        } catch(error: any) {
            console.error("Error saving project", error);
            toast({ variant: 'destructive', title: t.toasts.saveError, description: error.message });
        } finally {
            setIsSaving(false);
        }
    }
    
    return (
        <form onSubmit={handleSubmit} className="grid gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>{project ? t.dialog.editTitle : t.dialog.addTitle}</CardTitle>
                    <CardDescription>{project ? "Edit the details of the project." : "Fill in the details of the new project."}</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="title-bg">{t.dialog.labels.titleBg}</Label>
                            <Input id="title-bg" value={titleBG} onChange={e => setTitleBG(e.target.value)} required />
                        </div>
                        <div className="space-y-2">
                             <Label htmlFor="hint">{t.dialog.labels.hint}</Label>
                             <Input id="hint" value={hint} onChange={e => setHint(e.target.value)} placeholder={t.dialog.placeholders.hint} />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="desc-bg">{t.dialog.labels.descBg}</Label>
                        <Textarea id="desc-bg" value={descriptionBG} onChange={e => setDescriptionBG(e.target.value)} required />
                    </div>
                    <div className="space-y-2">
                        <Label>{t.dialog.labels.technologies}</Label>
                        <MultiSelect technologies={allTechnologies} selected={selectedTechnologies} onChange={setSelectedTechnologies} />
                    </div>
                </CardContent>
            </Card>

            <Card>
                 <CardHeader>
                    <CardTitle>Project Images</CardTitle>
                    <CardDescription>Upload a main image and gallery images for the project.</CardDescription>
                </CardHeader>
                 <CardContent className="grid gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="image">{t.dialog.labels.mainImage}</Label>
                        <Input id="image" type="file" onChange={handleImageChange} accept="image/*" ref={mainImageInputRef} />
                        <div className="flex flex-wrap gap-2 mt-2">
                            {imagePreview ? (
                                <div className="relative w-32 h-32">
                                    <Image src={imagePreview} alt="New main preview" layout="fill" className="rounded-md object-cover"/>
                                    <Button type="button" variant="destructive" size="icon" className="absolute -top-2 -right-2 h-6 w-6 rounded-full" onClick={removeImagePreview}>
                                        <X className="h-4 w-4"/>
                                    </Button>
                                </div>
                           ) : project?.image_url && (
                               <div className="relative w-32 h-32">
                                    <p className="text-xs text-muted-foreground absolute -top-4 left-0">{t.dialog.labels.currentImage}</p>
                                    <Image src={project.image_url} alt="Current main" layout="fill" className="rounded-md object-cover"/>
                               </div>
                           )}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="gallery">{t.dialog.labels.gallery}</Label>
                        <Input id="gallery" type="file" onChange={handleGalleryChange} accept="image/*" multiple ref={galleryInputRef} />
                         
                        <div className="flex flex-wrap gap-2 mt-2">
                           {(existingGallery.length > 0 || galleryPreviews.length > 0) && (
                                <div className="mt-2 space-y-4 w-full">
                                   {existingGallery.length > 0 && (
                                       <div>
                                           <p className="text-sm text-muted-foreground mb-2">{t.dialog.labels.currentGallery}</p>
                                           <div className="flex flex-wrap gap-2">
                                               {existingGallery.map(url => (
                                                   <div key={url} className="relative w-24 h-24">
                                                       <Image src={url} alt="Gallery image" width={96} height={96} className="rounded-md object-cover"/>
                                                       <Button type="button" variant="destructive" size="icon" className="absolute -top-2 -right-2 h-6 w-6 rounded-full" onClick={() => handleRemoveExistingImage(url)}>
                                                           <X className="h-4 w-4"/>
                                                       </Button>
                                                   </div>
                                               ))}
                                           </div>
                                       </div>
                                   )}
                                   {galleryPreviews.length > 0 && (
                                       <div>
                                           <p className="text-sm text-muted-foreground mb-2">{t.dialog.labels.newGallery}</p>
                                           <div className="flex flex-wrap gap-2">
                                               {galleryPreviews.map((url, i) => (
                                                   <div key={i} className="relative w-24 h-24">
                                                       <Image src={url} alt={`Preview ${i}`} width={96} height={96} className="rounded-md object-cover"/>
                                                   </div>
                                               ))}
                                           </div>
                                       </div>
                                   )}
                               </div>
                           )}
                        </div>
                    </div>
                 </CardContent>
            </Card>
            
            <div className="flex justify-end">
                <Button type="submit" size="lg" disabled={isSaving}>{isSaving ? t.dialog.saving : t.dialog.save}</Button>
            </div>
        </form>
    );
};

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

    