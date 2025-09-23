
"use client";

import { useState, useEffect, ChangeEvent, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { X } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { firestore } from "@/lib/firebase/client";
import { doc, setDoc, addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { generateBlogPreviews } from "@/ai/flows/generate-blog-previews";
import { translateText } from "@/ai/flows/translate-text";
import type { BlogPost } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { slugify } from "@/lib/utils";

type BlogPostFormProps = {
  post?: BlogPost | null;
};

export const BlogPostForm = ({ post = null }: BlogPostFormProps) => {
    const router = useRouter();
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
            const initialData = {
                title_bg: post.title_bg,
                content_bg: post.content_bg,
                image_hint: post.image_hint || ""
            };
            setFormData(initialData);
        }
    }, [post]);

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
            // Determine if title has changed to regenerate slug and title_en
            const titleChanged = !post || formData.title_bg !== post.title_bg;
            let titleEN = post?.title_en || "";
            let slug = post?.slug || "";

            if (titleChanged && formData.title_bg) {
                const { translatedText } = await translateText({ text: formData.title_bg, targetLang: 'EN-GB' });
                titleEN = translatedText.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
                slug = slugify(titleEN);
            } else if (!slug && titleEN) {
                slug = slugify(titleEN);
            }

            if (!slug) {
                throw new Error("Could not generate a slug for the blog post. Ensure the title is not empty.");
            }

            // Determine if content has changed to regenerate previews and content_en
            const contentChanged = !post || formData.content_bg !== post.content_bg;
            let contentEN = post?.content_en || "";
            let previewBG = post?.preview_bg || "";
            let previewEN = post?.preview_en || "";

            if (contentChanged && formData.content_bg) {
                // Generate BG preview from BG content
                const { previewText: newPreviewBG } = await generateBlogPreviews({ title: formData.title_bg, content: formData.content_bg });
                previewBG = newPreviewBG;

                // Translate BG content and new BG preview to EN
                const [{ translatedText: newContentEN }, { translatedText: newPreviewEN }] = await Promise.all([
                    translateText({ text: formData.content_bg, targetLang: 'EN-GB' }),
                    translateText({ text: previewBG, targetLang: 'EN-GB' })
                ]);
                contentEN = newContentEN.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
                previewEN = newPreviewEN.replace(/\[EN-GB\] /g, '').replace(/\[EN\] /g, '');
            }

            // Handle image upload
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
                slug: slug,
                title_en: titleEN,
                title_bg: formData.title_bg,
                content_en: contentEN,
                content_bg: formData.content_bg,
                preview_en: previewEN,
                preview_bg: previewBG,
                image_url: imageUrl,
                image_hint: formData.image_hint,
                published_at: post ? new Date(post.published_at) : serverTimestamp(),
                view_count: post?.view_count || 0,
                like_count: post?.like_count || 0,
            };

            if (post) {
                await setDoc(doc(firestore, "blog_posts", post.id), dataToSave, { merge: true });
            } else {
                await addDoc(collection(firestore, "blog_posts"), dataToSave);
            }
            
            toast({ title: t.toasts.saveSuccess });
            router.push("/admin/blog");
            router.refresh();
        } catch (error: any) {
             toast({ variant: 'destructive', title: t.toasts.saveError, description: error.message });
        } finally {
            setIsSaving(false);
        }
    }
    
    return (
        <form onSubmit={handleSubmit} className="grid gap-6">
            <Card>
                 <CardHeader>
                    <CardTitle>{post ? t.editTitle : t.addTitle}</CardTitle>
                </CardHeader>
                 <CardContent className="grid gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="title_bg">{t.labels.titleBg}</Label>
                        <Input id="title_bg" value={formData.title_bg} onChange={handleChange} required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="content_bg">{t.labels.contentBg}</Label>
                        <Textarea id="content_bg" value={formData.content_bg} onChange={handleChange} rows={8} required />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="image_hint">{t.labels.hint}</Label>
                        <Input id="image_hint" value={formData.image_hint} onChange={handleChange} placeholder={t.placeholders.hint} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="image">{t.labels.image}</Label>
                        <Input id="image" type="file" onChange={handleImageChange} accept="image/*" ref={fileInputRef} />
                        <div className="flex flex-wrap gap-2 mt-2">
                           {imagePreview ? (
                               <div className="relative w-24 h-24">
                                 <Image src={imagePreview} alt="New Preview" width={96} height={96} className="rounded-md object-cover"/>
                                 <Button type="button" variant="destructive" size="icon" className="absolute -top-2 -right-2 h-6 w-6 rounded-full" onClick={removeImagePreview}>
                                     <X className="h-4 w-4"/>
                                 </Button>
                               </div>
                           ) : post?.image_url && (
                               <div className="relative w-24 h-24">
                                 <p className="text-xs text-muted-foreground absolute -top-4 left-0">{t.labels.currentImage}</p>
                                 <Image src={post.image_url} alt="Current" width={96} height={96} className="rounded-md object-cover"/>
                               </div>
                           )}
                        </div>
                    </div>
                 </CardContent>
            </Card>

            <div className="flex justify-end">
                <Button type="submit" size="lg" disabled={isSaving}>{isSaving ? t.saving : t.save}</Button>
            </div>
        </form>
    )
}
