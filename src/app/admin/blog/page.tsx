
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
import { MoreHorizontal, PlusCircle, Trash, Edit, X } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs, doc, deleteDoc, setDoc, addDoc, serverTimestamp, orderBy, query, Timestamp } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import type { BlogPost } from "@/lib/types";
import { format } from "date-fns";
import { useAdmin } from "@/context/admin-context";
import { translateText } from "@/ai/flows/translate-text";
import { generateBlogPreviews } from "@/ai/flows/generate-blog-previews";

export default function BlogPage() {
  const { language } = useLanguage();
  const t = translations[language].adminBlog;
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentPost, setCurrentPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const { setPageTitle } = useAdmin();

  useEffect(() => {
    setPageTitle(t.title);
  }, [language, setPageTitle, t.title]);

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    try {
        const q = query(collection(firestore, "blog_posts"), orderBy("published_at", "desc"));
        const querySnapshot = await getDocs(q);
        const postsData = querySnapshot.docs.map(doc => {
            const data = doc.data();
            return {
                id: doc.id,
                ...data,
                published_at: (data.published_at as Timestamp).toDate().toISOString(),
            } as BlogPost;
        });
        setPosts(postsData);
    } catch (error: any) {
      toast({ variant: 'destructive', title: t.toasts.fetchError, description: error.message });
    } finally {
        setLoading(false);
    }
  }, [toast, t]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handleDelete = async (id: string) => {
    try {
        await deleteDoc(doc(firestore, "blog_posts", id));
        toast({ title: t.toasts.deleteSuccess });
        fetchPosts();
    } catch (error: any) {
        toast({ variant: 'destructive', title: t.toasts.deleteError, description: error.message });
    }
  };
  
  const handleSave = () => {
    toast({ title: t.toasts.saveSuccess });
    fetchPosts();
    setIsDialogOpen(false);
    setCurrentPost(null);
  };

  const openDialog = (post?: BlogPost) => {
    setCurrentPost(post || null);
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
                                <TableHead><Skeleton className="h-5 w-2/3" /></TableHead>
                                <TableHead><Skeleton className="h-5 w-1/4" /></TableHead>
                                <TableHead className="w-[50px]"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[...Array(5)].map((_, i) => (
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
                <TableHead>{t.table.published}</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {posts.map((post) => (
                <TableRow key={post.id}>
                  <TableCell className="font-medium">{post.title_bg}</TableCell>
                  <TableCell>{format(new Date(post.published_at), "PPP")}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => openDialog(post)}>
                          <Edit className="mr-2 h-4 w-4" /> {t.actions.edit}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDelete(post.id)} className="text-destructive">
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
      
      <PostDialog 
        isOpen={isDialogOpen}
        setIsOpen={setIsDialogOpen}
        onSave={handleSave}
        post={currentPost}
      />
    </div>
  );
}

type PostDialogProps = {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    onSave: () => void;
    post: BlogPost | null;
}

const PostDialog = ({ isOpen, setIsOpen, onSave, post }: PostDialogProps) => {
    const { language } = useLanguage();
    const t = translations[language].adminBlog.dialog;
    const { toast } = useToast();
    const [isSaving, setIsSaving] = useState(false);

    const [formData, setFormData] = useState({
        title_bg: "", content_bg: "", image_hint: ""
    });
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if(post) {
            setFormData({
                title_bg: post.title_bg,
                content_bg: post.content_bg,
                image_hint: post.image_hint || ""
            });
        } else {
            setFormData({
                title_bg: "", content_bg: "", image_hint: ""
            });
        }
        setImageFile(null);
        setImagePreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }, [post, isOpen]);

    useEffect(() => {
      return () => {
        if (imagePreview) {
          URL.revokeObjectURL(imagePreview);
        }
      };
    }, [imagePreview]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({...prev, [id]: value }));
    }

    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (imagePreview) {
            URL.revokeObjectURL(imagePreview);
        }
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
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            // Translations
            const { translatedText: titleEN_raw } = await translateText({ text: formData.title_bg, targetLang: 'EN' });
            const titleEN = titleEN_raw.replace('[EN] ', '');
            const { translatedText: contentEN_raw } = await translateText({ text: formData.content_bg, targetLang: 'EN' });
            const contentEN = contentEN_raw.replace('[EN] ', '');

            // Previews
            const { previewText: previewBG } = await generateBlogPreviews({ title: formData.title_bg, content: formData.content_bg });
            const { previewText: previewEN } = await generateBlogPreviews({ title: titleEN, content: contentEN });

            let imageUrl = post?.image_url || '';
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

            const dataToSave = {
                title_en: titleEN,
                title_bg: formData.title_bg,
                content_en: contentEN,
                content_bg: formData.content_bg,
                preview_en: previewEN,
                preview_bg: previewBG,
                image_url: imageUrl,
                image_hint: formData.image_hint,
                published_at: post ? new Date(post.published_at) : serverTimestamp(),
            }

            if (post) {
                await setDoc(doc(firestore, "blog_posts", post.id), dataToSave);
            } else {
                await addDoc(collection(firestore, "blog_posts"), dataToSave);
            }
            
            onSave();
        } catch (error: any) {
             toast({ variant: 'destructive', title: t.toasts.saveError, description: error.message });
        } finally {
            setIsSaving(false);
        }
    }
    
    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent className="sm:max-w-[625px]">
                <DialogHeader>
                    <DialogTitle>{post ? t.editTitle : t.addTitle}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="grid gap-4 py-4 max-h-[70vh] overflow-y-auto pr-6">
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="title_bg" className="text-right">{t.labels.titleBg}</Label>
                        <Input id="title_bg" value={formData.title_bg} onChange={handleChange} className="col-span-3" required />
                    </div>
                    <div className="grid grid-cols-4 items-start gap-4">
                        <Label htmlFor="content_bg" className="text-right pt-2">{t.labels.contentBg}</Label>
                        <Textarea id="content_bg" value={formData.content_bg} onChange={handleChange} className="col-span-3" rows={8} required />
                    </div>
                    <div className="grid grid-cols-4 items-start gap-4">
                        <Label htmlFor="image" className="text-right pt-2">{t.labels.image}</Label>
                        <div className="col-span-3">
                          <Input id="image" type="file" onChange={handleImageChange} accept="image/*" className="col-span-3" ref={fileInputRef} />
                           {imagePreview ? (
                               <div className="mt-2 relative w-20 h-20">
                                 <Image src={imagePreview} alt="New Preview" width={80} height={80} className="rounded-md object-cover"/>
                                 <Button type="button" variant="destructive" size="icon" className="absolute -top-2 -right-2 h-6 w-6 rounded-full" onClick={removeImagePreview}>
                                     <X className="h-4 w-4"/>
                                 </Button>
                               </div>
                           ) : post?.image_url && (
                               <div className="mt-2">
                                 <p className="text-sm text-muted-foreground mb-2">{t.labels.currentImage}</p>
                                 <Image src={post.image_url} alt="Current" width={80} height={80} className="rounded-md object-cover"/>
                               </div>
                           )}
                        </div>
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="image_hint" className="text-right">{t.labels.hint}</Label>
                        <Input id="image_hint" value={formData.image_hint} onChange={handleChange} placeholder={t.placeholders.hint} className="col-span-3" />
                    </div>
                    <div className="flex justify-end pt-4 sticky bottom-0 bg-background/95 pb-2 -mb-2">
                        <Button type="submit" disabled={isSaving}>{isSaving ? t.saving : t.save}</Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}

    