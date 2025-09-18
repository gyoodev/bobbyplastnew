
"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, PlusCircle, Trash, Edit, AlertCircle } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs, doc, deleteDoc, orderBy, query, Timestamp } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import type { BlogPost } from "@/lib/types";
import { format } from "date-fns";
import { useAdmin } from "@/context/admin-context";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function BlogPage() {
  const { language } = useLanguage();
  const t = translations[language].adminBlog;
  const [posts, setPosts] = useState<BlogPost[]>([]);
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
    if(!window.confirm("Are you sure you want to delete this post?")) return;
    try {
        await deleteDoc(doc(firestore, "blog_posts", id));
        toast({ title: t.toasts.deleteSuccess });
        fetchPosts();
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
        <Button asChild>
          <Link href="/admin/blog/new">
            <PlusCircle className="mr-2 h-4 w-4" /> {t.add}
          </Link>
        </Button>
      </div>
      <Card>
        <CardContent className="p-0">
           {posts.length === 0 ? (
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
                <TableHead>{t.table.published}</TableHead>
                <TableHead className="w-[100px] text-right">{t.table.actions}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {posts.map((post) => (
                <TableRow key={post.id}>
                  <TableCell className="font-medium">{post.title_bg}</TableCell>
                  <TableCell>{format(new Date(post.published_at), "PPP")}</TableCell>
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
                          <Link href={`/admin/blog/edit/${post.id}`}>
                            <Edit className="mr-2 h-4 w-4" /> {t.actions.edit}
                          </Link>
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
            )}
        </CardContent>
      </Card>
    </div>
  );
}
